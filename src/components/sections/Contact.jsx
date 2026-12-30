import { useState, useRef } from 'react';
import emailjs from 'emailjs-com';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { personalInfo } from '../../data/portfolioData';

export function Contact() {
  const { shouldShow } = useScrollAnimation(4);
  const formRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', message: 'Please review the highlighted fields.' });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending…' });

    emailjs
      .sendForm(
        'service_cdyji7d',
        'template_9zz1c62',
        formRef.current,
        'SvyCaChj139eDELYJ'
      )
      .then(() => {
        setStatus({
          type: 'success',
          message: 'Inquiry sent. I will respond within 48 hours.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setErrors({});
      })
      .catch(() => {
        setStatus({
          type: 'error',
          message: `Unable to send right now. Please write to ${personalInfo.email} directly.`,
        });
      });
  };

  return (
    <div className="min-h-full flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-24 pb-10 lg:pt-28 lg:pb-12 max-w-[1440px] mx-auto">
      {/* Bold Vermilion Poster Layout */}
      <div className="my-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start py-6">
        <div
          className={`lg:col-span-6 space-y-8 transition-press ${
            shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="font-meta text-[11px] uppercase tracking-[0.2em] text-bone/80">
            Inquiries &amp; Commissions
          </p>

          <h2
            className="font-display font-bold uppercase leading-[0.94] tracking-[-0.04em] text-bone"
            style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)' }}
          >
            Let&apos;s work{' '}
            <span className="block font-serif-editorial italic font-normal lowercase">
              together.
            </span>
          </h2>

          <div className="space-y-3 pt-2">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-block font-serif-editorial italic text-2xl sm:text-3xl text-bone border-b-2 border-bone/50 hover:border-bone transition-fast break-all"
            >
              {personalInfo.email}
            </a>
            <div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-meta text-[11px] uppercase tracking-[0.16em] text-bone/80 hover:text-bone transition-fast cursor-pointer py-1"
              >
                {copied ? 'Copied to clipboard ✓' : 'Copy email address'}
              </button>
            </div>
          </div>

          <p className="text-sm sm:text-base text-bone/85 leading-relaxed max-w-md">
            Available for brand identity, logo systems, and visual direction.
            Typically replies within 48 hours.
          </p>
        </div>

        <div
          className={`lg:col-span-6 transition-press ${
            shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '80ms' }}
        >
          <form ref={formRef} onSubmit={sendEmail} noValidate className="space-y-7">
            <div className="grid sm:grid-cols-2 gap-7">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-meta text-[10px] uppercase tracking-[0.18em] text-bone/85 mb-1"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  required
                  className="field-poster"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-ink bg-bone/90 px-2 py-0.5 inline-block">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-meta text-[10px] uppercase tracking-[0.18em] text-bone/85 mb-1"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@domain.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  required
                  className="field-poster"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-ink bg-bone/90 px-2 py-0.5 inline-block">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-meta text-[10px] uppercase tracking-[0.18em] text-bone/85 mb-1"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Brand identity, logo system, or visual direction"
                className="field-poster"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-meta text-[10px] uppercase tracking-[0.18em] text-bone/85 mb-1"
              >
                Project Brief *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Share a brief outline, timeline, and goals…"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                required
                className="field-poster resize-y"
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-medium text-ink bg-bone/90 px-2 py-0.5 inline-block">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="min-h-[48px] px-9 bg-ink text-bone font-meta text-xs uppercase tracking-[0.16em] hover:bg-bone hover:text-ink transition-fast disabled:opacity-50 cursor-pointer"
              >
                {status.type === 'loading' ? 'Sending…' : 'Send Inquiry →'}
              </button>

              {status.message && (
                <p
                  role={status.type === 'error' ? 'alert' : 'status'}
                  className="text-xs sm:text-sm font-medium text-bone"
                >
                  {status.message}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="pt-6 border-t border-vermilion-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-meta text-[11px] uppercase tracking-[0.14em] text-bone/85">
        <p>
          © {new Date().getFullYear()} {personalInfo.name} — {personalInfo.location}, IN
        </p>
        <p className="hidden md:block text-bone/75">
          Space Grotesk · Playfair Display · Inter
        </p>
        <div className="flex items-center gap-6">
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-fast"
          >
            LinkedIn ↗
          </a>
          <a
            href={personalInfo.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-fast"
          >
            Instagram ↗
          </a>
        </div>
      </footer>
    </div>
  );
}
