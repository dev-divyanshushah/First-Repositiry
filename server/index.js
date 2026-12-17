const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const express = require('express');
const cors = require('cors');
const { rateLimit } = require('express-rate-limit');
const { generateChatReply, isConfigured } = require('./aiService');

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MAX_MESSAGES_IN_REQUEST = 20;
const MAX_MESSAGE_LENGTH = 2000;

app.disable('x-powered-by');

// Basic security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

const defaultOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  `http://localhost:${PORT}`,
  `http://127.0.0.1:${PORT}`,
];

const envOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = Array.from(new Set([...defaultOrigins, ...envOrigins]));

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / server-to-server / curl requests without Origin header
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);

app.use(express.json({ limit: '24kb' }));

// Rate limiter for chat endpoint
const chatLimiter = rateLimit({
  windowMs: Number(process.env.CHAT_RATE_LIMIT_WINDOW_MS) || 60 * 1000,
  max: Number(process.env.CHAT_RATE_LIMIT_MAX) || 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many messages sent in a short time. Please wait a moment and try again.',
    code: 'RATE_LIMITED',
  },
});

function sanitizeText(text) {
  // Remove ASCII control characters except \n, \r, \t
  // eslint-disable-next-line no-control-regex
  return text.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
}

function validateChatRequest(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const { messages, currentPath } = body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return { valid: false, error: 'Please provide at least one message.' };
  }

  if (messages.length > MAX_MESSAGES_IN_REQUEST) {
    return {
      valid: false,
      error: `Conversation payload exceeds maximum of ${MAX_MESSAGES_IN_REQUEST} messages.`,
    };
  }

  const sanitizedMessages = [];
  for (const item of messages) {
    if (!item || typeof item !== 'object') {
      return { valid: false, error: 'Each message must be an object.' };
    }
    if (item.role !== 'user' && item.role !== 'assistant') {
      return { valid: false, error: 'Message role must be "user" or "assistant".' };
    }
    if (typeof item.content !== 'string') {
      return { valid: false, error: 'Message content must be a string.' };
    }
    const clean = sanitizeText(item.content);
    if (!clean) {
      return { valid: false, error: 'Message content cannot be empty.' };
    }
    if (clean.length > MAX_MESSAGE_LENGTH) {
      return {
        valid: false,
        error: `Message exceeds the ${MAX_MESSAGE_LENGTH}-character limit.`,
      };
    }
    sanitizedMessages.push({ role: item.role, content: clean });
  }

  const last = sanitizedMessages[sanitizedMessages.length - 1];
  if (last.role !== 'user') {
    return { valid: false, error: 'The latest message must be from the user.' };
  }

  const safePath =
    typeof currentPath === 'string' && currentPath.startsWith('/')
      ? sanitizeText(currentPath).slice(0, 100)
      : '/';

  return { valid: true, messages: sanitizedMessages, currentPath: safePath };
}

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    aiConfigured: isConfigured(),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/chat', chatLimiter, async (req, res) => {
  const validation = validateChatRequest(req.body);
  if (!validation.valid) {
    return res.status(400).json({
      error: validation.error,
      code: 'INVALID_REQUEST',
    });
  }

  try {
    const result = await generateChatReply({
      messages: validation.messages,
      currentPath: validation.currentPath,
    });

    return res.json({
      reply: result.reply,
      sources: result.sources,
    });
  } catch (err) {
    const status = err.statusCode || err.status || 500;
    const errCode = err.code || err.status || 'UNKNOWN';
    const errMsg = typeof err.message === 'string' ? err.message : '';
    const isQuotaOrRateLimit =
      status === 429 ||
      errCode === 'RESOURCE_EXHAUSTED' ||
      /RESOURCE_EXHAUSTED|quota|rate limit/i.test(errMsg);
    const isQuotaExhausted =
      /quota|billing|exceeded your current quota|free_tier/i.test(errMsg) &&
      !/per minute|RPM|TPM/i.test(errMsg);
    const isModelNotFound =
      status === 404 ||
      errCode === 'NOT_FOUND' ||
      /not found|is not supported for generateContent/i.test(errMsg);
    const isAuthError =
      status === 401 ||
      status === 403 ||
      /API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(errMsg);
    const isTimeout = err.code === 'ETIMEDOUT';

    console.error('[Ei8 Chat Error]', {
      status,
      code: errCode,
      message: errMsg,
    });

    if (err.code === 'AI_NOT_CONFIGURED') {
      return res.status(503).json({
        error:
          'The AI assistant is currently unavailable because GEMINI_API_KEY is not configured on the server. You can still reach Ei8 at sales@ei8.in.',
        code: 'AI_NOT_CONFIGURED',
      });
    }

    if (isQuotaExhausted) {
      return res.status(429).json({
        error:
          'The Gemini free-tier quota has been reached for now. Please wait and try again later, or contact Ei8 at sales@ei8.in.',
        code: 'QUOTA_EXHAUSTED',
      });
    }

    if (isQuotaOrRateLimit) {
      return res.status(429).json({
        error: 'The AI service is receiving too many requests right now. Please wait a few seconds and try again.',
        code: 'UPSTREAM_RATE_LIMIT',
      });
    }

    if (isModelNotFound) {
      return res.status(502).json({
        error:
          'The configured Gemini model is not available for this API key. Please check GEMINI_MODEL in .env.',
        code: 'MODEL_NOT_FOUND',
      });
    }

    if (isTimeout) {
      return res.status(504).json({
        error: 'The AI request timed out. Please try again.',
        code: 'TIMEOUT',
      });
    }

    if (isAuthError) {
      return res.status(503).json({
        error: 'The Gemini API key authentication failed on the server. Please verify GEMINI_API_KEY in .env.',
        code: 'AI_AUTH_ERROR',
      });
    }

    return res.status(502).json({
      error: 'Unable to generate a response right now. Please try again in a moment.',
      code: 'AI_UNAVAILABLE',
    });
  }
});

// Handle malformed JSON payloads cleanly
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request payload is too large.', code: 'PAYLOAD_TOO_LARGE' });
  }
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload.', code: 'INVALID_JSON' });
  }
  if (err && err.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ error: 'CORS origin not allowed.', code: 'CORS_FORBIDDEN' });
  }
  return next(err);
});

// Serve React build in production if present
const buildDir = path.resolve(__dirname, '..', 'build');
if (process.env.NODE_ENV === 'production' && fs.existsSync(buildDir)) {
  app.use(express.static(buildDir));
  app.use((req, res) => {
    res.sendFile(path.join(buildDir, 'index.html'));
  });
}

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Ei8 AI backend listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
