# Contact Us delivery configuration

The `/contact` enquiry form submits via `src/services/contactService.js`.

## Option 1: EmailJS (default)

Set the following variables in `.env` (never hardcode keys inside `src/`):

```env
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

Template variables sent with every enquiry:
- `{{from_name}}` – Sender's full name
- `{{from_email}}` / `{{reply_to}}` – Sender's work email
- `{{company}}` – Company name
- `{{phone}}` – Phone number
- `{{service}}` – Selected service interested in
- `{{enquiry_type}}` – Enquiry category
- `{{message}}` – Project requirements (prefixed with the selected service)

## Option 2: Custom Backend Endpoint

If you deploy a backend API endpoint (`POST /api/contact`), set:

```env
REACT_APP_CONTACT_API_URL=https://your-api.example.com/api/contact
```

When `REACT_APP_CONTACT_API_URL` is set, `submitContactEnquiry` sends a JSON `POST` request there instead of calling EmailJS, and surfaces any non-2xx error directly in the form UI.
