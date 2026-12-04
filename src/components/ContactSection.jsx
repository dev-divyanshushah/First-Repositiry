import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Briefcase,
  Building2,
  CheckCircle2,
  Handshake,
  HeadphonesIcon,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { submitContactEnquiry } from '../services/contactService';

const SERVICE_OPTIONS = [
  'Managed Offshore Operations',
  'Data, Analytics & AI',
  'Process Automation & Technology Consulting',
  'Domestic & Offshore Recruitment',
  'Training & Development',
  'Insigrow / Shifts Products',
  'Partnership / General Enquiry',
];

const ENQUIRY_CHANNELS = [
  {
    id: 'general',
    title: 'General business enquiries',
    description: 'Explore how EI8 can support your operations, teams, or technology roadmap.',
    service: 'Partnership / General Enquiry',
    icon: Building2,
    actionLabel: 'sales@ei8.in',
  },
  {
    id: 'services',
    title: 'Service-related enquiries',
    description: 'Scope managed offshore operations, data engineering, BI, AI, recruitment, or training.',
    service: 'Managed Offshore Operations',
    icon: Briefcase,
    actionLabel: '+91 8469571283',
  },
  {
    id: 'partnerships',
    title: 'Partnership enquiries',
    description: 'Discuss strategic collaborations, product integrations, or joint delivery models.',
    service: 'Partnership / General Enquiry',
    icon: Handshake,
    actionLabel: 'sales@ei8.in',
  },
  {
    id: 'clients',
    title: 'Existing client enquiries',
    description: 'Connect with our delivery team regarding active engagements, scaling, or support.',
    service: 'Data, Analytics & AI',
    icon: HeadphonesIcon,
    actionLabel: 'sales@ei8.in · +91 8469571283',
  },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initialForm = {
  fullName: '',
  email: '',
  company: '',
  phone: '',
  service: '',
  message: '',
};

const validateForm = (values) => {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your work email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@company.com).';
  }

  if (!values.company.trim()) {
    errors.company = 'Please enter your company name.';
  } else if (values.company.trim().length < 2) {
    errors.company = 'Company name must be at least 2 characters.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (!/^[+\d\s().-]+$/.test(values.phone.trim()) || digits.length < 7 || digits.length > 16) {
    errors.phone = 'Please enter a valid phone number (7–16 digits).';
  }

  if (!values.service) {
    errors.service = 'Please select the service you are interested in.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please share a brief overview of your project or requirements.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please provide at least 10 characters describing your requirements.';
  }

  return errors;
};

const ContactSection = () => {
  const [searchParams] = useSearchParams();
  const nameInputRef = useRef(null);

  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [selectedChannel, setSelectedChannel] = useState('general');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const requestedService = searchParams.get('service');
    if (requestedService) {
      const matched = SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === requestedService.toLowerCase()
      );
      if (matched) {
        setForm((prev) => ({ ...prev, service: matched }));
      }
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setSubmitError('');
    }
  };

  const handleChannelSelect = (channel) => {
    setSelectedChannel(channel.id);
    setForm((prev) => ({ ...prev, service: channel.service }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.service;
      return next;
    });
    nameInputRef.current?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus('idle');
      const firstKey = Object.keys(errors)[0];
      const firstEl = e.currentTarget.querySelector(`[name="${firstKey}"]`);
      firstEl?.focus();
      return;
    }

    setFieldErrors({});
    setStatus('sending');
    setSubmitError('');

    const channelObj = ENQUIRY_CHANNELS.find((c) => c.id === selectedChannel);

    try {
      await submitContactEnquiry({
        ...form,
        enquiryType: channelObj?.title || 'General business enquiry',
      });
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      console.error('Contact enquiry error:', err);
      setStatus('error');
      setSubmitError(
        err?.text ||
          err?.message ||
          'We could not send your enquiry right now. Please email sales@ei8.in directly.'
      );
    }
  };

  return (
    <section className="bg-white py-16 lg:py-24" id="contact-form">
      <div className="ei8-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left 5 Cols: Direct Details & Interactive Enquiry Channel List */}
        <div className="space-y-10 lg:col-span-5">
          <div>
            <div className="ei8-eyebrow mb-3">
              <span className="ei8-eyebrow-dot" />
              <span>DIRECT CHANNELS</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0b222d] sm:text-4xl">
              Book a free consultation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#516873]">
              Tell us what your team is working through. Our specialists review every enquiry and reply within 24 hours.
            </p>
          </div>

          {/* Verified Direct Details (Hairline List) */}
          <div className="divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
            <div className="flex items-center gap-4 py-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e7f6f0] text-[#097c5c]">
                <Mail size={17} />
              </span>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#516873]">
                  Business &amp; Sales Email
                </span>
                <a href="mailto:sales@ei8.in" className="text-sm font-bold text-[#0b222d] hover:text-[#0e9f77]">
                  sales@ei8.in
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 py-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eef5f7] text-[#22586d]">
                <Phone size={17} />
              </span>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#516873]">Phone</span>
                <a href="tel:+918469571283" className="text-sm font-bold text-[#0b222d] hover:text-[#0e9f77]">
                  +91 8469571283
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 py-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f2f6f6] text-[#0b222d]">
                <MapPin size={17} />
              </span>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#516873]">Location</span>
                <span className="text-sm font-bold text-[#0b222d]">India</span>
              </div>
            </div>
          </div>

          {/* Enquiry Categories (Hairline Interactive Selector) */}
          <div>
            <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#22586d]">
              Enquiry Categories — Select to pre-fill
            </p>
            <div className="divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
              {ENQUIRY_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                const isSelected = selectedChannel === channel.id;
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => handleChannelSelect(channel)}
                    className={`flex w-full items-start gap-4 px-3 py-4 text-left transition ${
                      isSelected ? 'bg-[#f4faf8]' : 'bg-white hover:bg-[#f9fcfb]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
                        isSelected ? 'bg-[#0b222d] text-[#72d6b8]' : 'bg-[#eef4f3] text-[#22586d]'
                      }`}
                    >
                      <Icon size={16} />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#0b222d]">{channel.title}</h3>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#097c5c]">
                          {isSelected ? 'Selected' : 'Select'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#516873]">{channel.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Validated Interactive Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#dce6e4] bg-white p-7 sm:p-10 shadow-[0_24px_60px_rgba(11,34,45,0.05)]">
            <div className="mb-7 flex items-start justify-between gap-4 border-b border-[#e2eae8] pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#097c5c]">
                  <Sparkles size={13} /> Project Enquiry
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0b222d]">
                  Send us your requirements
                </h3>
              </div>
              <span className="hidden sm:inline-block font-mono text-xs text-[#516873]">* Required</span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-fullName" className="block text-sm font-semibold text-[#0b222d] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-fullName"
                    ref={nameInputRef}
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={form.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    className={`ei8-field-input${fieldErrors.fullName ? ' is-error' : ''}`}
                  />
                  {fieldErrors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0b222d] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`ei8-field-input${fieldErrors.email ? ' is-error' : ''}`}
                  />
                  {fieldErrors.email && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-company" className="block text-sm font-semibold text-[#0b222d] mb-1.5">
                    Company Name *
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Acme Industries"
                    value={form.company}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.company)}
                    className={`ei8-field-input${fieldErrors.company ? ' is-error' : ''}`}
                  />
                  {fieldErrors.company && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {fieldErrors.company}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0b222d] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    className={`ei8-field-input${fieldErrors.phone ? ' is-error' : ''}`}
                  />
                  {fieldErrors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-service" className="block text-sm font-semibold text-[#0b222d] mb-1.5">
                  Service Interested In *
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.service)}
                  className={`ei8-field-input${fieldErrors.service ? ' is-error' : ''}`}
                >
                  <option value="">Select a capability or service…</option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {fieldErrors.service && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {fieldErrors.service}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0b222d]">
                    Message / Project Requirements *
                  </label>
                  <span className="font-mono text-[11px] text-[#516873]">
                    {form.message.trim().length} chars
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  placeholder="Tell us about your current operations, team goals, timeline, or challenges…"
                  className={`ei8-field-input resize-y${fieldErrors.message ? ' is-error' : ''}`}
                />
                {fieldErrors.message && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="ei8-btn ei8-btn-dark w-full justify-center !py-3.5 text-base disabled:opacity-65 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending your enquiry…
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit enquiry
                  </>
                )}
              </button>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-[#72d6b8] bg-[#e7f6f0] p-4 text-sm text-[#0b222d]"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#097c5c] mt-0.5" />
                  <div>
                    <p className="font-bold">Thank you — your enquiry has been sent.</p>
                    <p className="mt-1 text-[#245b6c]">
                      Our team will review your requirements and get back to you within 24 hours.
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                  <div>
                    <p className="font-bold">Unable to submit enquiry</p>
                    <p className="mt-1">
                      {submitError}{' '}
                      <a href="mailto:sales@ei8.in" className="font-semibold underline">
                        Email sales@ei8.in
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
