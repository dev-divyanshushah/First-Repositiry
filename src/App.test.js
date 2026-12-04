import '@testing-library/jest-dom';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

jest.mock(
  'react-router-dom',
  () => ({
    Link: ({ to, children, ...props }) => (
      <a href={typeof to === 'string' ? to : '#'} {...props}>
        {children}
      </a>
    ),
    NavLink: ({ to, children, className, end, ...props }) => {
      const resolvedClass =
        typeof className === 'function' ? className({ isActive: to === '/' }) : className;
      return (
        <a href={typeof to === 'string' ? to : '#'} className={resolvedClass} {...props}>
          {children}
        </a>
      );
    },
    useLocation: () => ({ pathname: '/', hash: '' }),
    useNavigationType: () => 'PUSH',
    useParams: () => ({}),
    useSearchParams: () => [new URLSearchParams(), jest.fn()],
  }),
  { virtual: true }
);

import Home from './pages/HomePage';
import Navbar from './components/Navbar';
import ContactPage from './pages/ContactPage';
import CapabilitiesPage from './pages/CapabilitiesPage';
import OfferingPage from './pages/OfferingPage';
import ProductsPage from './pages/ProductsPage';
import IndustriesPage from './pages/IndustriesPage';
import UseCasesPage from './pages/UseCasesPage';
import AboutPage from './pages/AboutPage';
import InsightsPage from './pages/InsightsPage';
import * as contactService from './services/contactService';

beforeAll(() => {
  window.scrollTo = jest.fn();
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('Navbar and HomePage hero CTAs link to /contact and interactive tabs switch cleanly', () => {
  render(
    <>
      <Navbar />
      <Home />
    </>
  );

  expect(screen.getByRole('link', { name: 'EI8 home' })).toHaveAttribute('href', '/');
  expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  expect(screen.getByRole('link', { name: /Let’s talk/i })).toHaveAttribute('href', '/contact');
  expect(screen.getByRole('link', { name: /Talk to our team/i })).toHaveAttribute('href', '/contact');
  expect(screen.getByRole('link', { name: /Start a conversation/i })).toHaveAttribute('href', '/contact');

  // Switch interactive service pillar tab
  fireEvent.click(screen.getByRole('tab', { name: /Data, Analytics & AI/i }));
  expect(
    screen.getByText(/Turn fragmented business data into live executive decisions/i)
  ).toBeInTheDocument();

  // Switch case study filter tab
  fireEvent.click(screen.getByRole('tab', { name: /Financial Services/i }));
  expect(screen.getByText(/Real-Time Loan Portfolio Intelligence/i)).toBeInTheDocument();
});

test('Contact page validates required fields, email format, and handles failure vs success', async () => {
  render(<ContactPage />);

  expect(
    screen.getByRole('heading', { name: /Let's build something better together\./i })
  ).toBeInTheDocument();

  // Clicking an enquiry channel pre-selects the service dropdown
  fireEvent.click(screen.getByRole('button', { name: /Service-related enquiries/i }));
  expect(screen.getByLabelText(/Service Interested In/i)).toHaveValue('Managed Offshore Operations');

  // Submit without required fields -> displays inline validation errors
  fireEvent.click(screen.getByRole('button', { name: /Submit enquiry/i }));
  expect(await screen.findByText(/Please enter your full name\./i)).toBeInTheDocument();
  expect(screen.getByText(/Please enter your work email address\./i)).toBeInTheDocument();
  expect(screen.getByText(/Please enter your company name\./i)).toBeInTheDocument();
  expect(screen.getByText(/Please enter a contact phone number\./i)).toBeInTheDocument();

  // Fill invalid email -> shows email validation message
  fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Alex Morgan' } });
  fireEvent.change(screen.getByLabelText(/Work Email/i), { target: { value: 'invalid-email' } });
  fireEvent.change(screen.getByLabelText(/Company Name/i), { target: { value: 'Acme Corp' } });
  fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '+91 9876543210' } });
  fireEvent.change(screen.getByLabelText(/Service Interested In/i), {
    target: { value: 'Data, Analytics & AI' },
  });
  fireEvent.change(screen.getByLabelText(/Message \/ Project Requirements/i), {
    target: { value: 'Looking to unify ERP and BI reporting across plants.' },
  });

  fireEvent.click(screen.getByRole('button', { name: /Submit enquiry/i }));
  expect(await screen.findByText(/Please enter a valid email address/i)).toBeInTheDocument();

  // Fix email and simulate failed backend submission -> must NOT show success
  fireEvent.change(screen.getByLabelText(/Work Email/i), { target: { value: 'alex@acme.com' } });
  const submitSpy = jest
    .spyOn(contactService, 'submitContactEnquiry')
    .mockRejectedValueOnce(new Error('Network offline'));

  fireEvent.click(screen.getByRole('button', { name: /Submit enquiry/i }));
  expect(await screen.findByText(/Unable to submit enquiry/i)).toBeInTheDocument();
  expect(screen.queryByText(/Thank you — your enquiry has been sent\./i)).not.toBeInTheDocument();
  expect(submitSpy).toHaveBeenCalledTimes(1);

  // Simulate successful submission -> shows confirmation and resets form
  submitSpy.mockResolvedValueOnce({ channel: 'emailjs', status: 200 });
  fireEvent.click(screen.getByRole('button', { name: /Submit enquiry/i }));

  await waitFor(() => {
    expect(screen.getByText(/Thank you — your enquiry has been sent\./i)).toBeInTheDocument();
  });
  expect(screen.getByLabelText(/Full Name/i)).toHaveValue('');
});

test('All redesigned corporate pages render cleanly with interactive controls', () => {
  const { unmount } = render(<CapabilitiesPage />);
  expect(screen.getByRole('heading', { name: /Six engineering and intelligence practices/i })).toBeInTheDocument();
  unmount();

  const { unmount: unmountOffering } = render(<OfferingPage />);
  expect(screen.getByRole('heading', { name: /Build the capacity/i })).toBeInTheDocument();
  unmountOffering();

  const { unmount: unmountProducts } = render(<ProductsPage />);
  expect(screen.getByRole('heading', { name: /See the signals in your business\./i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Operational Signals/i }));
  expect(screen.getByText(/Spot bottlenecks across locations/i)).toBeInTheDocument();
  unmountProducts();

  const { unmount: unmountIndustries } = render(<IndustriesPage />);
  expect(screen.getByRole('heading', { name: /Domain intelligence across 8 core sectors\./i })).toBeInTheDocument();
  unmountIndustries();

  const { unmount: unmountUseCases } = render(<UseCasesPage />);
  expect(screen.getByRole('heading', { name: /Practical business scenarios across 7 industries\./i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /02 · Financial Services/i }));
  expect(screen.getByText(/Real-Time Loan Portfolio Intelligence for an NBFC/i)).toBeInTheDocument();
  unmountUseCases();

  const { unmount: unmountAbout } = render(<AboutPage />);
  expect(screen.getByRole('heading', { name: /Vision & Mission/i })).toBeInTheDocument();
  unmountAbout();

  render(<InsightsPage />);
  expect(screen.getByRole('heading', { name: /Reports, playbooks, and/i })).toBeInTheDocument();
});
