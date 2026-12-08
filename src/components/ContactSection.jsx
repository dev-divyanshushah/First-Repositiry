import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle, ArrowDownRight, ArrowRight, Briefcase, Building2, CalendarDays, CheckCircle2,
  ChevronLeft, ChevronRight, Handshake, HeadphonesIcon, Loader2, Lock, Mail, MapPin, Phone, Send, Sparkles,
} from 'lucide-react';
import { submitContactEnquiry } from '../services/contactService';

const SERVICE_OPTIONS = [
  'Managed Global Operations', 'Data, Analytics & AI',
  'Process Automation & Technology Consulting', 'Domestic & Offshore Recruitment',
  'Training & Development', 'Insigrow / Shifts Products', 'Partnership / General Enquiry',
];

const ENQUIRY_CHANNELS = [
  { id: 'general', title: 'General business enquiries', caption: 'A question taking shape', service: 'Partnership / General Enquiry', icon: Building2 },
  { id: 'services', title: 'Service-related enquiries', caption: 'Operations, data or talent', service: 'Managed Global Operations', icon: Briefcase },
  { id: 'partnerships', title: 'Partnership enquiries', caption: 'Build something together', service: 'Partnership / General Enquiry', icon: Handshake },
  { id: 'clients', title: 'Existing client enquiries', caption: 'An active piece of work', service: 'Data, Analytics & AI', icon: HeadphonesIcon },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const initialForm = { fullName: '', email: '', company: '', phone: '', service: '', message: '' };
const BOOKED_SLOTS_KEY = 'ei8_booked_slots_v1';
const HALF_HOUR_SLOTS = [
  '10:00–10:30', '10:30–11:00', '11:00–11:30', '11:30–12:00',
  '12:00–12:30', '12:30–13:00', '13:00–13:30', '13:30–14:00',
  '14:00–14:30', '14:30–15:00', '15:00–15:30', '15:30–16:00',
  '16:00–16:30', '16:30–17:00', '17:00–17:30', '17:30–18:00',
];

function loadBookedSlots() {
  try {
    const raw = window.localStorage.getItem(BOOKED_SLOTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveBookedSlots(slotsMap) {
  try {
    window.localStorage.setItem(BOOKED_SLOTS_KEY, JSON.stringify(slotsMap));
  } catch {
    // Ignore storage quota/privacy errors
  }
}

function toLocalIsoDate(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function getTodayBase() {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  return d;
}

function getDateChoices(weekOffset = 0) {
  const cursor = getTodayBase();
  cursor.setDate(cursor.getDate() + weekOffset * 7);
  const choices = [];
  for (let i = 0; i < 7; i += 1) {
    choices.push({
      value: toLocalIsoDate(cursor),
      weekday: cursor.toLocaleDateString('en-IN', { weekday: 'short' }),
      day: cursor.toLocaleDateString('en-IN', { day: '2-digit' }),
      month: cursor.toLocaleDateString('en-IN', { month: 'short' }),
    });
    cursor.setDate(cursor.getDate() + 1);
  }
  return choices;
}

function getCalendarCells(year, month) {
  const firstDayOfWeek = new Date(year, month, 1, 12, 0, 0, 0).getDay();
  const daysInMonth = new Date(year, month + 1, 0, 12, 0, 0, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDayOfWeek; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const d = new Date(year, month, day, 12, 0, 0, 0);
    cells.push({
      day,
      value: toLocalIsoDate(d),
    });
  }
  return cells;
}

function formatDate(value) {
  if (!value) return 'Date to be decided';
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long' });
}

function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.';
  else if (values.fullName.trim().length < 2) errors.fullName = 'Full name must be at least 2 characters.';
  if (!values.email.trim()) errors.email = 'Please enter your work email address.';
  else if (!EMAIL_REGEX.test(values.email.trim())) errors.email = 'Please enter a valid email address (e.g., name@company.com).';
  if (!values.company.trim()) errors.company = 'Please enter your company name.';
  else if (values.company.trim().length < 2) errors.company = 'Company name must be at least 2 characters.';
  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) errors.phone = 'Please enter a contact phone number.';
  else if (!/^[+\d\s().-]+$/.test(values.phone.trim()) || digits.length < 7 || digits.length > 16) errors.phone = 'Please enter a valid phone number (7–16 digits).';
  if (!values.service) errors.service = 'Please select the service you are interested in.';
  if (!values.message.trim()) errors.message = 'Please share a brief overview of your project or requirements.';
  else if (values.message.trim().length < 10) errors.message = 'Please provide at least 10 characters describing your requirements.';
  return errors;
}

export default function ContactSection() {
  const [searchParams] = useSearchParams();
  const nameInputRef = useRef(null);
  const todayBase = getTodayBase();
  const todayIso = toLocalIsoDate(todayBase);
  const [weekOffset, setWeekOffset] = useState(0);
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => ({
    year: todayBase.getFullYear(),
    month: todayBase.getMonth(),
  }));
  const dateChoices = getDateChoices(weekOffset);
  const calendarCells = getCalendarCells(calendarMonth.year, calendarMonth.month);
  const calendarMonthLabel = new Date(calendarMonth.year, calendarMonth.month, 1, 12).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });
  const canGoPrevMonth =
    calendarMonth.year > todayBase.getFullYear() ||
    (calendarMonth.year === todayBase.getFullYear() && calendarMonth.month > todayBase.getMonth());
  const weekRangeLabel = `${dateChoices[0].day} ${dateChoices[0].month} – ${dateChoices[6].day} ${dateChoices[6].month}`;
  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [selectedChannel, setSelectedChannel] = useState('general');
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingTime, setMeetingTime] = useState('');
  const [reservedSlot, setReservedSlot] = useState(null);
  const [bookedSlots, setBookedSlots] = useState(() => loadBookedSlots());
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === BOOKED_SLOTS_KEY) {
        setBookedSlots(loadBookedSlots());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const activeSlotDate = meetingDate || todayIso;
  const lockedForSelectedDate = bookedSlots[activeSlotDate] || [];

  const handleSelectDate = (value) => {
    if (meetingDate === value) {
      setMeetingDate('');
      return;
    }
    setMeetingDate(value);
    const locked = bookedSlots[value] || [];
    if (meetingTime && locked.includes(meetingTime)) {
      setMeetingTime('');
    }
  };

  const handleSelectTimeSlot = (slot) => {
    if (lockedForSelectedDate.includes(slot)) return;
    if (!meetingDate) {
      setMeetingDate(todayIso);
    }
    setMeetingTime(meetingTime === slot ? '' : slot);
  };

  const lockTimeSlot = (slotDate, slotTime) => {
    const latestBooked = loadBookedSlots();
    const currentForDate = latestBooked[slotDate] || [];
    const updatedBooked = {
      ...latestBooked,
      [slotDate]: Array.from(new Set([...currentForDate, slotTime])),
    };
    saveBookedSlots(updatedBooked);
    setBookedSlots(updatedBooked);
  };

  const handleLockSelectedSlot = () => {
    if (!meetingTime) return;
    const slotDate = meetingDate || todayIso;
    if (!meetingDate) setMeetingDate(slotDate);
    lockTimeSlot(slotDate, meetingTime);
    setReservedSlot({ date: slotDate, time: meetingTime });
    setMeetingTime('');
  };

  const handleCalendarDateSelect = (value) => {
    if (value < todayIso) return;
    handleSelectDate(value);
    const chosen = new Date(`${value}T12:00:00`);
    const diffDays = Math.round((chosen.getTime() - todayBase.getTime()) / 86400000);
    if (diffDays >= 0) {
      setWeekOffset(Math.floor(diffDays / 7));
    }
  };

  const stepCalendarMonth = (delta) => {
    setCalendarMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1, 12);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  useEffect(() => {
    const requestedService = searchParams.get('service');
    const matched = SERVICE_OPTIONS.find((option) => option.toLowerCase() === requestedService?.toLowerCase());
    if (matched) setForm((previous) => ({ ...previous, service: matched }));
  }, [searchParams]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (fieldErrors[name]) setFieldErrors((previous) => { const next = { ...previous }; delete next[name]; return next; });
    if (status === 'error') { setStatus('idle'); setSubmitError(''); }
  };

  const handleChannelSelect = (channel) => {
    setSelectedChannel(channel.id);
    setForm((previous) => ({ ...previous, service: channel.service }));
    setFieldErrors((previous) => { const next = { ...previous }; delete next.service; return next; });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateForm(form);
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      const firstKey = Object.keys(errors)[0];
      event.currentTarget.querySelector(`[name="${firstKey}"]`)?.focus();
      return;
    }
    setFieldErrors({});
    const chosenSlot = meetingTime
      ? { date: meetingDate || todayIso, time: meetingTime }
      : reservedSlot;
    const latestBooked = loadBookedSlots();
    if (meetingTime && (latestBooked[chosenSlot.date] || []).includes(meetingTime)) {
      setBookedSlots(latestBooked);
      setMeetingTime('');
      setStatus('error');
      setSubmitError('That 30-minute time slot has already been selected. Please choose another available window.');
      return;
    }
    setStatus('sending');
    setSubmitError('');
    const channel = ENQUIRY_CHANNELS.find((item) => item.id === selectedChannel);
    const scheduleNote = chosenSlot
      ? `\n\nPreferred conversation: ${formatDate(chosenSlot.date)} · ${chosenSlot.time} IST (slot locked)`
      : meetingDate
      ? `\n\nPreferred conversation: ${formatDate(meetingDate)} IST (please confirm availability)`
      : '';
    try {
      await submitContactEnquiry({ ...form, message: `${form.message}${scheduleNote}`, enquiryType: channel?.title || 'General business enquiry' });
      if (chosenSlot?.time) {
        lockTimeSlot(chosenSlot.date, chosenSlot.time);
        setMeetingTime('');
        setReservedSlot(null);
      }
      setStatus('success');
      setForm(initialForm);
    } catch (error) {
      console.error('Contact enquiry error:', error);
      setStatus('error');
      setSubmitError(error?.text || error?.message || 'We could not send your enquiry right now. Please email sales@ei8.in directly.');
    }
  };

  const selectedChannelData = ENQUIRY_CHANNELS.find((channel) => channel.id === selectedChannel);
  const channelIndex = ENQUIRY_CHANNELS.findIndex((channel) => channel.id === selectedChannel);

  return (
    <section className="ei8-connect" id="contact-form">
      <div className="ei8-shell ei8-connect-shell">
        <div className="ei8-connect-intro">
          <div><span className="ei8-connect-kicker"><span className="ei8-live-dot"/> A WORKING SESSION, SHAPED AROUND YOU</span><h2>Bring Us the <em>Messy Middle.</em></h2></div>
          <p>Pick a starting point. Mark a time if you like. We’ll bring the right people into the room.</p>
        </div>

        <div className="ei8-connect-layout">
          <div className="ei8-brief-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="ei8-brief-heading"><span>01 <i/> SET THE SCENE</span><span className="ei8-optional">Meeting time is optional</span></div>
              <div className="ei8-channel-grid" role="group" aria-label="Choose what you would like to discuss">
                {ENQUIRY_CHANNELS.map((channel, index) => {
                  const Icon = channel.icon;
                  const active = selectedChannel === channel.id;
                  return <button key={channel.id} type="button" onClick={() => handleChannelSelect(channel)} aria-pressed={active} className={`ei8-channel-tile${active ? ' is-selected' : ''}`}>
                    <span className="ei8-channel-glyph"><Icon size={17}/><small>0{index + 1}</small></span><span className="ei8-channel-text"><strong>{channel.title}</strong><small>{channel.caption}</small></span><ArrowDownRight className="ei8-channel-arrow" size={17}/>
                  </button>;
                })}
              </div>

              <div className="ei8-brief-heading ei8-brief-heading-calendar"><span>02 <i/> FIND A MOMENT</span><span className="ei8-optional">Times in IST</span></div>
              <div className="ei8-date-ribbon" role="group" aria-label="Choose a preferred date">
                {dateChoices.map((date) => <button key={date.value} type="button" aria-pressed={meetingDate === date.value} onClick={() => handleSelectDate(date.value)} className={`ei8-date-tile${meetingDate === date.value ? ' is-selected' : ''}`}>
                  <span>{date.weekday.toUpperCase()}</span><strong>{date.day}</strong><small>{date.month}</small>
                </button>)}
              </div>
              <div className="ei8-date-nav">
                <button
                  type="button"
                  onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
                  disabled={weekOffset === 0}
                  aria-label="Previous week"
                  className="ei8-week-arrow"
                >
                  <ChevronLeft size={15} />
                  <span>Previous week</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCalendar((prev) => !prev)}
                  aria-expanded={showCalendar}
                  className={`ei8-calendar-toggle${showCalendar ? ' is-open' : ''}`}
                >
                  <CalendarDays size={14} />
                  <span>{weekRangeLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWeekOffset((w) => w + 1)}
                  aria-label="Next week"
                  className="ei8-week-arrow"
                >
                  <span>Next week</span>
                  <ChevronRight size={15} />
                </button>
              </div>
              {showCalendar && (
                <div className="ei8-mini-calendar" role="region" aria-label="Monthly calendar">
                  <div className="ei8-mini-calendar-head">
                    <button
                      type="button"
                      onClick={() => stepCalendarMonth(-1)}
                      disabled={!canGoPrevMonth}
                      aria-label="Previous month"
                      className="ei8-cal-nav-btn"
                    >
                      <ChevronLeft size={15} />
                    </button>
                    <strong>{calendarMonthLabel}</strong>
                    <button
                      type="button"
                      onClick={() => stepCalendarMonth(1)}
                      aria-label="Next month"
                      className="ei8-cal-nav-btn"
                    >
                      <ChevronRight size={15} />
                    </button>
                  </div>
                  <div className="ei8-mini-calendar-weekdays">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                  <div className="ei8-mini-calendar-grid">
                    {calendarCells.map((cell, idx) =>
                      cell ? (
                        <button
                          key={cell.value}
                          type="button"
                          disabled={cell.value < todayIso}
                          aria-pressed={meetingDate === cell.value}
                          onClick={() => handleCalendarDateSelect(cell.value)}
                          className={`ei8-cal-day${meetingDate === cell.value ? ' is-selected' : ''}${cell.value === todayIso ? ' is-today' : ''}`}
                        >
                          {cell.day}
                        </button>
                      ) : (
                        <span key={`empty-${idx}`} className="ei8-cal-empty" aria-hidden="true" />
                      )
                    )}
                  </div>
                </div>
              )}
              <div className="ei8-time-row" role="group" aria-label="Choose a preferred 30-minute time window">
                <div className="ei8-time-head">
                  <span className="ei8-time-label">A window that works (30 min)</span>
                  {lockedForSelectedDate.length > 0 && (
                    <span className="ei8-time-locked-note">
                      <Lock size={11} /> Grey slots are already selected
                    </span>
                  )}
                </div>
                <div className="ei8-time-grid">{HALF_HOUR_SLOTS.map((slot) => {
                  const isLocked = lockedForSelectedDate.includes(slot);
                  const isSelected = !isLocked && meetingTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isLocked}
                      aria-pressed={isSelected}
                      title={isLocked ? 'Already selected — unavailable' : `Select ${slot}`}
                      onClick={() => handleSelectTimeSlot(slot)}
                      className={`ei8-time-chip${isSelected ? ' is-selected' : ''}${isLocked ? ' is-locked' : ''}`}
                    >
                      <span className="ei8-time-slot-main">
                        {isLocked && <Lock size={10} />}
                        <span>{slot}</span>
                      </span>
                      {isLocked && <small className="ei8-time-slot-status">Already selected</small>}
                    </button>
                  );
                })}</div>
                {(meetingTime || reservedSlot) && (
                  <div className="ei8-slot-lock-bar">
                    {meetingTime ? (
                      <>
                        <span>
                          Selected: <strong>{meetingTime}</strong> on {formatDate(activeSlotDate)}
                        </span>
                        <button
                          type="button"
                          onClick={handleLockSelectedSlot}
                          className="ei8-lock-slot-btn"
                        >
                          <Lock size={12} />
                          Lock this slot
                        </button>
                      </>
                    ) : (
                      <span className="ei8-slot-locked-confirm">
                        <Lock size={12} />
                        Locked slot: <strong>{reservedSlot.time}</strong> ({formatDate(reservedSlot.date)}) — no one else can select it
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="ei8-brief-heading ei8-brief-heading-details"><span>03 <i/> GIVE US A THREAD TO PULL</span><span className="ei8-optional">* Required</span></div>
              <div className="ei8-contact-fields">
                <Field label="Full Name" name="fullName" error={fieldErrors.fullName} inputRef={nameInputRef} value={form.fullName} onChange={handleChange} placeholder="Jane Doe" autoComplete="name"/>
                <Field label="Work Email" name="email" error={fieldErrors.email} value={form.email} onChange={handleChange} placeholder="jane@company.com" type="email" autoComplete="email"/>
                <Field label="Company Name" name="company" error={fieldErrors.company} value={form.company} onChange={handleChange} placeholder="Acme Industries" autoComplete="organization"/>
                <Field label="Phone Number" name="phone" error={fieldErrors.phone} value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" type="tel" autoComplete="tel"/>
                <div className="ei8-field-wrap ei8-field-wide"><label htmlFor="contact-service">Service Interested In *</label><select id="contact-service" name="service" value={form.service} onChange={handleChange} aria-invalid={Boolean(fieldErrors.service)} className="ei8-field-input"><option value="">Select a capability or service…</option>{SERVICE_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}</select>{fieldErrors.service && <p role="alert">{fieldErrors.service}</p>}</div>
                <div className="ei8-field-wrap ei8-field-wide"><div className="ei8-message-label"><label htmlFor="contact-message">What’s the knot you’re trying to untangle? *</label><span>{form.message.trim().length} chars</span></div><textarea id="contact-message" name="message" rows="4" value={form.message} onChange={handleChange} aria-invalid={Boolean(fieldErrors.message)} placeholder="A handoff that keeps breaking, a team you need to scale, a signal buried in your data…" className="ei8-field-input"/>{fieldErrors.message && <p role="alert">{fieldErrors.message}</p>}</div>
              </div>

              <div className="ei8-submit-row"><span><Sparkles size={14}/> No deck required. A first conversation is enough.</span><button type="submit" disabled={status === 'sending'}>{status === 'sending' ? <><Loader2 size={16} className="animate-spin"/> Sending…</> : status === 'success' ? <><CheckCircle2 size={16}/> Sent successfully</> : <>Send the signal <Send size={15}/></>}</button></div>
              {status === 'success' && <div role="status" className="ei8-submit-feedback success"><CheckCircle2 size={18}/><span><strong>Thank you. Your enquiry has been sent.</strong><small>Our team will review it and get back to you within 24 hours.</small></span></div>}
              {status === 'error' && <div role="alert" className="ei8-submit-feedback error"><AlertCircle size={18}/><span><strong>Unable to submit enquiry</strong><small>{submitError} <a href="mailto:sales@ei8.in">Email sales@ei8.in</a></small></span></div>}
            </form>
          </div>

          <aside className="ei8-coordinate-panel">
            <div className="ei8-coordinate-top"><span>YOUR CONVERSATION, IN ORBIT</span><span className="ei8-coordinate-index">EI8 / 01</span></div>
            <div className="ei8-orbit-graphic" aria-hidden="true">
              <svg viewBox="0 0 420 330" fill="none"><ellipse cx="210" cy="165" rx="173" ry="62" transform="rotate(-28 210 165)" stroke="rgba(176,217,202,.24)"/><ellipse cx="210" cy="165" rx="173" ry="62" transform="rotate(34 210 165)" stroke="rgba(176,217,202,.18)"/><ellipse cx="210" cy="165" rx="113" ry="132" transform="rotate(12 210 165)" stroke="rgba(176,217,202,.14)"/><path d="M43 216C114 181 139 95 207 131s85 103 170 21" stroke="#7be0ba" strokeWidth="1.5" strokeDasharray="4 7"/><circle cx="43" cy="216" r="5" fill="#7be0ba"/><circle cx="207" cy="131" r="5" fill="#e5fb91"/><circle cx="377" cy="152" r="5" fill="#7be0ba"/><circle cx="207" cy="164" r="35" fill="#12343c" stroke="rgba(255,255,255,.25)"/><circle cx="207" cy="164" r="26" fill="#d9f58c"/><text x="207" y="168" textAnchor="middle" fill="#102b32" fontSize="11" fontWeight="800">EI8</text></svg>
              <span className="ei8-orbit-label orbit-label-one">THE WORK</span><span className="ei8-orbit-label orbit-label-two">THE PEOPLE</span><span className="ei8-orbit-label orbit-label-three">THE NEXT MOVE</span>
            </div>
            <div className="ei8-coordinate-summary"><span className="ei8-summary-eyebrow"><span className="ei8-live-dot"/> LIVE BRIEF</span><h3>{selectedChannelData?.caption || 'A question taking shape'}</h3><p>{form.service || 'Choose a conversation path to get us started.'}</p></div>
            <div className="ei8-coordinate-details"><div><span>WHEN</span><strong>{formatDate(meetingDate || reservedSlot?.date)}</strong></div><div><span>WINDOW</span><strong>{meetingTime || (reservedSlot ? `${reservedSlot.time} (Locked)` : 'Keep it open')}</strong></div></div>
            <div className="ei8-coordinate-footer"><div className="ei8-progress-track" aria-label={`Conversation path ${channelIndex + 1} of 4`}>{ENQUIRY_CHANNELS.map((channel, index) => <i key={channel.id} className={index <= channelIndex ? 'is-lit' : ''}/>)}</div><span>We’ll bring the right people into the room.</span></div>
            <div className="ei8-direct-contact"><a href="mailto:sales@ei8.in"><Mail size={14}/> sales@ei8.in</a><a href="tel:+918469571283"><Phone size={14}/> +91 8469571283</a><span><MapPin size={14}/> India · Global delivery</span></div>
            <ArrowRight className="ei8-coordinate-watermark" size={96} aria-hidden="true"/>
          </aside>
        </div>
        <div className="ei8-connect-outro"><span>PEOPLE × PROCESS × TECHNOLOGY</span><span>Start with one honest conversation <ArrowRight size={14}/></span></div>
      </div>
    </section>
  );
}

function Field({ label, name, error, value, onChange, placeholder, type = 'text', autoComplete, inputRef }) {
  const id = `contact-${name}`;
  return <div className="ei8-field-wrap"><label htmlFor={id}>{label} *</label><input id={id} ref={inputRef} name={name} type={type} autoComplete={autoComplete} placeholder={placeholder} value={value} onChange={onChange} aria-invalid={Boolean(error)} className="ei8-field-input"/>{error && <p role="alert">{error}</p>}</div>;
}
