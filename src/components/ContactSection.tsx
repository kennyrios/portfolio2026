import React, { useState } from 'react';
import { Mail, Copy, Check, Send, Loader2, AlertCircle, Terminal, GitBranch } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Full-Stack & Web Engineering',
    message: '',
  });

  const email = 'kennyrgrafico@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('https://formsubmit.co/ajax/kennyrgrafico@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.service,
          message: formData.message,
          _subject: `New Portfolio Inquiry: ${formData.name} · ${formData.service}`,
          _replyto: formData.email,
          _template: 'table',
        }),
      });

      const result = await response.json().catch(() => null);

      if (response.ok && (!result || result.success !== 'false')) {
        setFormSubmitted(true);
      } else {
        throw new Error(result?.message || 'Submission could not be completed');
      }
    } catch (err: unknown) {
      console.error('Contact form submission error:', err);
      setSubmitError(
        'The automated service encountered an issue. You can click below to send your note directly via email client to kennyrgrafico@gmail.com.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const directMailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
    `Portfolio Inquiry: ${formData.name || 'New Project'} · ${formData.service}`
  )}&body=${encodeURIComponent(
    `${formData.message}\n\n---\nFrom: ${formData.name} (${formData.email})\nService: ${formData.service}`
  )}`;

  return (
    <section id="contact" className="relative py-28 sm:py-36 px-6 sm:px-10 max-w-7xl mx-auto z-10">
      <ScrollReveal variant="fade-up" duration={650}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20 pb-10 border-b border-[#e8b975]/15">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#e09132] mb-2">
              <Terminal className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow" />
              <span>Contact & Inquiries</span>
            </p>
            <h2 className="text-4xl sm:text-5xl font-display font-medium tracking-tight text-[#f5efe6] [text-wrap:balance]">
              Let’s Build Something <span className="italic text-[#f0b351]">Exceptional</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#b8a998] max-w-md font-light leading-relaxed">
            Open to senior engineering roles, AI-enabled digital products, architectural contracts, and selected client collaborations.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left: Direct Contact Card */}
        <div className="lg:col-span-5 space-y-6">
          <ScrollReveal variant="fade-up" delay={120} duration={700} distance={28}>
            <div className="p-8 bg-[#15100c]/85 border border-[#e8b975]/14 rounded-2xl space-y-6 shadow-xl backdrop-blur-md">
              <div>
                <p className="text-xs font-medium text-[#847463] uppercase tracking-wider mb-2">
                  Direct Email
                </p>
                <a
                  href={`mailto:${email}`}
                  className="text-2xl sm:text-3xl font-display font-medium text-[#f5efe6] hover:text-[#f0b351] transition-colors block break-all"
                >
                  {email}
                </a>
                <div className="flex flex-wrap gap-2.5 mt-4">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#e8b975]/10 hover:bg-[#e8b975]/20 border border-[#e8b975]/20 text-[#f5efe6] text-xs font-medium rounded-lg transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#f0b351]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#b8a998]" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#f5efe6] hover:bg-[#f0b351] text-[#0a0705] font-semibold text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send Email</span>
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[#e8b975]/12 text-xs text-[#b8a998] space-y-2.5">
                <p>Calgary, AB, Canada · Remote & Hybrid</p>
                <p className="flex flex-wrap items-center gap-2">
                  <GitBranch className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow" />
                  <span className="text-[#847463]">Profiles:</span>
                  <a href="https://github.com/kennyrios" target="_blank" rel="noreferrer" className="text-[#f5efe6] hover:text-[#f0b351] underline underline-offset-4 transition-colors">GitHub</a>
                  <span aria-hidden="true" className="text-[#847463]">·</span>
                  <a href="https://kennyrios.github.io/portfolio2026/" target="_blank" rel="noreferrer" className="text-[#f5efe6] hover:text-[#f0b351] underline underline-offset-4 transition-colors">Portfolio 2026</a>
                  <span aria-hidden="true" className="text-[#847463]">·</span>
                  <a href="https://kennyrios.github.io/projects/" target="_blank" rel="noreferrer" className="text-[#f5efe6] hover:text-[#f0b351] underline underline-offset-4 transition-colors">Archive</a>
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right: Working Inquiry Form */}
        <div className="lg:col-span-7">
          <ScrollReveal variant="fade-up" delay={220} duration={700} distance={28}>
            <div className="p-8 sm:p-10 bg-[#15100c]/85 border border-[#e8b975]/14 rounded-2xl shadow-xl backdrop-blur-md">
              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#e09132]/20 text-[#f0b351] flex items-center justify-center mx-auto mb-2 border border-[#f0b351]/35">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl font-display font-medium text-[#f5efe6]">Message Successfully Sent</h3>
                  <p className="text-sm text-[#b8a998] font-light max-w-md mx-auto leading-relaxed">
                    Your inquiry has been delivered directly to <span className="text-[#f0b351] font-medium">kennyrgrafico@gmail.com</span>. Kenny will reply to <span className="text-[#f5efe6] font-medium">{formData.email}</span> within 24 hours.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setSubmitError(null);
                        setFormData({ name: '', email: '', service: 'Full-Stack & Web Engineering', message: '' });
                      }}
                      className="px-5 py-2.5 bg-[#e8b975]/10 border border-[#e8b975]/20 text-xs font-medium text-[#f5efe6] rounded-xl hover:bg-[#e8b975]/20 cursor-pointer transition-colors"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {submitError && (
                    <div className="p-4 rounded-xl bg-[#e09132]/10 border border-[#e09132]/30 text-xs text-[#f5efe6] space-y-2.5">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-[#f0b351] shrink-0 mt-0.5" />
                        <p className="leading-relaxed text-[#b8a998]">{submitError}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <a
                          href={directMailtoUrl}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#f0b351] text-[#0a0705] font-semibold text-xs rounded-lg hover:bg-[#f5efe6] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Open in Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitError(null)}
                          className="px-3.5 py-2 bg-[#e8b975]/10 hover:bg-[#e8b975]/20 text-[#f5efe6] text-xs rounded-lg transition-colors cursor-pointer"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="text-xs font-medium text-[#b8a998] block mb-2">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        disabled={isSubmitting}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Jane Doe"
                        className="w-full px-4 py-3 bg-[#0f0b08] border border-[#e8b975]/16 rounded-xl text-sm text-[#f5efe6] placeholder:text-[#847463] focus:outline-none focus:border-[#f0b351]/60 transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="text-xs font-medium text-[#b8a998] block mb-2">
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        disabled={isSubmitting}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jane@company.com"
                        className="w-full px-4 py-3 bg-[#0f0b08] border border-[#e8b975]/16 rounded-xl text-sm text-[#f5efe6] placeholder:text-[#847463] focus:outline-none focus:border-[#f0b351]/60 transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="text-xs font-medium text-[#b8a998] block mb-2">
                      Engagement Scope
                    </label>
                    <select
                      id="contact-service"
                      disabled={isSubmitting}
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0f0b08] border border-[#e8b975]/16 rounded-xl text-sm text-[#f5efe6] focus:outline-none focus:border-[#f0b351]/60 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <option value="Full-Stack & Web Engineering">Full-Stack & Web Engineering</option>
                      <option value="AI-Assisted Development & Automation">AI-Assisted Development & Automation</option>
                      <option value="CMS Architecture & Custom Post Systems">CMS Architecture (WordPress, Elementor, JetEngine)</option>
                      <option value="Interactive Mapping & Real Estate Systems">Interactive Mapping (Mapbox) & Real Estate Systems</option>
                      <option value="UI/UX & Product Design System">UI/UX & Design Systems (Figma)</option>
                      <option value="Senior Engineering / Digital Solutions Role">Senior Engineering / Solutions Role</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="text-xs font-medium text-[#b8a998] block mb-2">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      disabled={isSubmitting}
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your initiative, goals, or role..."
                      className="w-full px-4 py-3 bg-[#0f0b08] border border-[#e8b975]/16 rounded-xl text-sm text-[#f5efe6] placeholder:text-[#847463] focus:outline-none focus:border-[#f0b351]/60 transition-colors resize-none disabled:opacity-50"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#f5efe6] hover:bg-[#f0b351] disabled:bg-[#847463] disabled:cursor-not-allowed text-[#0a0705] font-semibold text-xs tracking-wide rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl active:translate-y-0.5"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
