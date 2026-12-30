import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import MagneticButton from './MagneticButton.jsx';
import TeddyMascot from './TeddyMascot.jsx';
import { api } from '../lib/api.js';
import { useToast } from '../context/ToastContext.jsx';
import { fadeUp, viewportConfig } from '../lib/motion.js';

export default function Contact({ profile }) {
  const { showToast } = useToast();
  const submittingRef = useRef(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // hidden spam honeypot
  });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const email = profile?.email || 'your.email@example.com';
  const socials = profile?.socialLinks || {};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateClient = () => {
    const errors = {};
    if (form.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
    if (form.subject.trim().length < 3) errors.subject = 'Subject must be at least 3 characters';
    if (form.message.trim().length < 10) errors.message = 'Message must be at least 10 characters';
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const localErrors = validateClient();
    if (Object.keys(localErrors).length) {
      setFieldErrors(localErrors);
      setStatus('error');
      setFeedback('Please check the highlighted fields and try again.');
      showToast('Please check the highlighted fields and try again.', 'error');
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');
    setFeedback('');
    setFieldErrors({});

    try {
      await api.sendContact(form);
      const successMsg = 'Your message has been sent successfully!';
      setStatus('success');
      setFeedback(successMsg);
      showToast(successMsg, 'success');
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
    } catch (err) {
      const msg = err.message || 'Failed to send message. Please try again.';
      setStatus('error');
      setFeedback(msg);
      showToast(msg, 'error');
      if (err.errors?.length) {
        const mapped = {};
        err.errors.forEach((item) => {
          mapped[item.field] = item.message;
        });
        setFieldErrors(mapped);
      }
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-gradient-to-b from-transparent via-[#F4E9EC]/60 to-[#E8F0F1]/70 py-12 sm:py-16 lg:py-[4.5rem] dark:via-[#2E151B]/55 dark:to-[#1C3334]/85"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Have a Project or Opportunity in Mind?"
          description="I'm always interested in connecting with developers, recruiters, and teams working on exciting technology."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left card: Teddy holding an envelope + direct links */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="gradient-border flex flex-col justify-between rounded-3xl bg-white/85 p-7 shadow-card-deep backdrop-blur-xl dark:bg-gradient-to-br dark:from-[#2E151B]/90 dark:via-[#292732]/85 dark:to-[#1C3334]/95 lg:col-span-5"
          >
            <div>
              <div className="mb-4 flex flex-col items-center rounded-2xl border border-rosebrand/25 bg-rosebrand/10 p-4 text-center dark:bg-[#1C3334]/45">
                <TeddyMascot
                  pose="envelope"
                  size={150}
                  label="Cute teddy holding a message envelope"
                />
                <p className="mt-1 font-display text-sm font-semibold text-[#1C3334] dark:text-white">
                  &ldquo;Let&apos;s build something amazing together!&rdquo;
                </p>
              </div>

              <div className="mt-5 space-y-3">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#376E6F]/25 bg-white/80 p-3.5 text-sm font-medium text-[#1C3334] transition hover:border-rosebrand hover:text-rosebrand dark:border-white/10 dark:bg-[#1C3334]/75 dark:text-white"
                >
                  <Mail className="h-4 w-4 text-rosebrand" />
                  <span className="truncate">{email}</span>
                </a>
                {socials.linkedin && (
                  <a
                    href={socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-[#376E6F]/25 bg-white/80 p-3.5 text-sm font-medium text-[#1C3334] transition hover:border-tealbg-medium hover:text-tealbg-medium dark:border-white/10 dark:bg-[#1C3334]/75 dark:text-white dark:hover:border-rosebrand"
                  >
                    <Linkedin className="h-4 w-4 text-tealbg-medium dark:text-rosebrand-soft" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {socials.github && (
                  <a
                    href={socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-[#376E6F]/25 bg-white/80 p-3.5 text-sm font-medium text-[#1C3334] transition hover:border-rosebrand hover:text-rosebrand dark:border-white/10 dark:bg-[#1C3334]/75 dark:text-white"
                  >
                    <Github className="h-4 w-4 text-rosebrand" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            onSubmit={handleSubmit}
            noValidate
            className="gradient-border card-teal rounded-3xl p-7 shadow-card-deep lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Hidden honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2F4454] dark:text-white/75"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className="w-full rounded-xl border border-[#376E6F]/30 bg-white/90 px-4 py-3 text-sm text-[#1C3334] placeholder:text-[#2F4454]/45 transition focus:border-rosebrand focus:outline-none focus:ring-2 focus:ring-rosebrand/25 dark:border-[#376E6F]/60 dark:bg-[#1C3334]/90 dark:text-white dark:placeholder:text-white/40"
                />
                {fieldErrors.name && (
                  <p className="mt-1 text-xs text-rosebrand">{fieldErrors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2F4454] dark:text-white/75"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="w-full rounded-xl border border-[#376E6F]/30 bg-white/90 px-4 py-3 text-sm text-[#1C3334] placeholder:text-[#2F4454]/45 transition focus:border-rosebrand focus:outline-none focus:ring-2 focus:ring-rosebrand/25 dark:border-[#376E6F]/60 dark:bg-[#1C3334]/90 dark:text-white dark:placeholder:text-white/40"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-rosebrand">{fieldErrors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2F4454] dark:text-white/75"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Opportunity, collaboration, or question"
                aria-invalid={Boolean(fieldErrors.subject)}
                className="w-full rounded-xl border border-[#376E6F]/30 bg-white/90 px-4 py-3 text-sm text-[#1C3334] placeholder:text-[#2F4454]/45 transition focus:border-rosebrand focus:outline-none focus:ring-2 focus:ring-rosebrand/25 dark:border-[#376E6F]/60 dark:bg-[#1C3334]/90 dark:text-white dark:placeholder:text-white/40"
              />
              {fieldErrors.subject && (
                <p className="mt-1 text-xs text-rosebrand">{fieldErrors.subject}</p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2F4454] dark:text-white/75"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project, or idea..."
                aria-invalid={Boolean(fieldErrors.message)}
                className="w-full resize-none rounded-xl border border-[#376E6F]/30 bg-white/90 px-4 py-3 text-sm text-[#1C3334] placeholder:text-[#2F4454]/45 transition focus:border-rosebrand focus:outline-none focus:ring-2 focus:ring-rosebrand/25 dark:border-[#376E6F]/60 dark:bg-[#1C3334]/90 dark:text-white dark:placeholder:text-white/40"
              />
              {fieldErrors.message && (
                <p className="mt-1 text-xs text-rosebrand">{fieldErrors.message}</p>
              )}
            </div>

            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  role="status"
                  className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  role="alert"
                  className="mt-5 flex items-center gap-2.5 rounded-xl border border-rosebrand/50 bg-maroon/10 px-4 py-3 text-sm text-maroon dark:bg-maroon/70 dark:text-rose-100"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-rosebrand" />
                  <span>{feedback}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <MagneticButton
              type="submit"
              disabled={status === 'submitting'}
              strength={0.14}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#DA7B93] to-[#B85A73] px-6 py-3.5 text-sm font-semibold text-white shadow-glow-rose transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-rosebrand"
            >
              <Send className="h-4 w-4" />
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </MagneticButton>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
