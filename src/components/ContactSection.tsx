import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Send, 
  Mail, 
  MessageSquare, 
  CheckCircle2, 
  ExternalLink,
  Bot,
  Linkedin,
  Github,
  Loader2
} from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';

export const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [dispatchMethod, setDispatchMethod] = useState<'email' | 'telegram'>('email');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'fallback'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      const res = await fetch('https://fahhh.duckdns.org/portfolio/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          contact: formData.email,
          message: formData.message,
          channel: dispatchMethod,
        }),
      });

      if (!res.ok) {
        throw new Error('Server returned error status');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch {
      // Graceful client fallback: open direct Email / Telegram client
      if (dispatchMethod === 'email') {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
        const body = encodeURIComponent(
          `Name: ${formData.name}\nContact: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        window.open(`mailto:shebinraju2021@gmail.com?subject=${subject}&body=${body}`, '_blank');
      } else {
        const text = encodeURIComponent(
          `Hi Shebin, I saw your portfolio!\nName: ${formData.name}\nContact: ${formData.email}\nMessage: ${formData.message}`
        );
        window.open(`https://t.me/gojo16s?text=${text}`, '_blank');
      }
      setSubmitStatus('fallback');
      setTimeout(() => setSubmitStatus('idle'), 6000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header with Fade In */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-normal text-5xl sm:text-6xl lg:text-[4.6rem] tracking-[-0.015em] text-[#064E3B] leading-[1.05]">
            Get in Touch
          </h2>
          <p className="text-[#26473D] max-w-2xl mx-auto text-base sm:text-lg mt-3 font-normal font-sans leading-[1.65]">
            Ready to architect high-throughput APIs, RAG intelligence, or non-custodial blockchain systems? Let's connect.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded-2xl bg-[#FFFDF8] border border-[#DFCCA8] p-6 space-y-3.5 shadow-sm text-left">
              <h3 className="font-display font-normal text-2xl leading-[1.1] text-[#064E3B]">
                Direct Channels
              </h3>

              {/* Telegram Channel */}
              <a
                href="https://t.me/gojo16s"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-xl bg-[#FAF3E5] border border-[#DFCCA8] hover:border-[#064E3B]/40 hover:bg-[#F3E7D3] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#064E3B]/10 border border-[#064E3B]/20 flex items-center justify-center text-[#064E3B]">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#4D6D62] font-sans">Telegram</p>
                    <p className="text-xs font-semibold text-[#064E3B] group-hover:text-[#043D2E] transition-colors">
                      @gojo16s
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#4D6D62] group-hover:text-[#064E3B] transition-colors" />
              </a>

              {/* LinkedIn Channel */}
              <a
                href="https://www.linkedin.com/in/shebin-t-r"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-xl bg-[#FAF3E5] border border-[#DFCCA8] hover:border-[#064E3B]/40 hover:bg-[#F3E7D3] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#064E3B]/10 border border-[#064E3B]/20 flex items-center justify-center text-[#064E3B]">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#4D6D62] font-sans">LinkedIn</p>
                    <p className="text-xs font-semibold text-[#064E3B] group-hover:text-[#043D2E] transition-colors">
                      in/shebin-t-r
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#4D6D62] group-hover:text-[#064E3B] transition-colors" />
              </a>

              {/* WhatsApp Channel */}
              <a
                href="https://wa.me/919037610098"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-xl bg-[#FAF3E5] border border-[#DFCCA8] hover:border-[#064E3B]/40 hover:bg-[#F3E7D3] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#064E3B]/10 border border-[#064E3B]/20 flex items-center justify-center text-[#064E3B]">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#4D6D62] font-sans">WhatsApp</p>
                    <p className="text-xs font-semibold text-[#064E3B] group-hover:text-[#043D2E] transition-colors">
                      +91 9037610098
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#4D6D62] group-hover:text-[#064E3B] transition-colors" />
              </a>

              {/* Email Channel */}
              <a
                href="mailto:shebinraju2021@gmail.com"
                className="group flex items-center justify-between p-3 rounded-xl bg-[#FAF3E5] border border-[#DFCCA8] hover:border-[#064E3B]/40 hover:bg-[#F3E7D3] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#064E3B]/10 border border-[#064E3B]/20 flex items-center justify-center text-[#064E3B]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#4D6D62] font-sans">Email</p>
                    <p className="text-xs font-semibold text-[#064E3B] group-hover:text-[#043D2E] transition-colors">
                      shebinraju2021@gmail.com
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#4D6D62] group-hover:text-[#064E3B] transition-colors" />
              </a>

              {/* GitHub Profile Card */}
              <a
                href="https://github.com/modelmschief"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-xl bg-[#FAF3E5] border border-[#DFCCA8] hover:border-[#064E3B]/40 hover:bg-[#F3E7D3] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#064E3B]/10 border border-[#064E3B]/20 flex items-center justify-center text-[#064E3B]">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#4D6D62] font-sans">GitHub</p>
                    <p className="text-xs font-semibold text-[#064E3B] group-hover:text-[#043D2E] transition-colors">
                      github.com/modelmschief
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#4D6D62] group-hover:text-[#064E3B] transition-colors" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleFormSubmit}
              className="rounded-2xl bg-[#FFFDF8] border border-[#DFCCA8] p-6 sm:p-8 space-y-5 shadow-sm text-left"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#DFCCA8]">
                <div>
                  <h3 className="font-display font-normal text-3xl tracking-[-0.015em] leading-[1.1] text-[#064E3B]">
                    Send Message
                  </h3>
                  <p className="text-xs font-sans text-[#4D6D62] mt-0.5">
                    Select delivery destination
                  </p>
                </div>

                {/* Dispatch Mode Selector (Email first) */}
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FAF3E5] border border-[#DFCCA8]">
                  <button
                    type="button"
                    onClick={() => setDispatchMethod('email')}
                    className={`px-3 py-1 rounded-lg text-xs font-sans transition-all cursor-pointer ${
                      dispatchMethod === 'email'
                        ? 'bg-[#064E3B] text-[#F8E7C9] font-medium shadow-xs'
                        : 'text-[#26473D] hover:text-[#064E3B]'
                    }`}
                  >
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => setDispatchMethod('telegram')}
                    className={`px-3 py-1 rounded-lg text-xs font-sans transition-all cursor-pointer ${
                      dispatchMethod === 'telegram'
                        ? 'bg-[#064E3B] text-[#F8E7C9] font-medium shadow-xs'
                        : 'text-[#26473D] hover:text-[#064E3B]'
                    }`}
                  >
                    Telegram
                  </button>
                </div>
              </div>

              {/* Inputs */}
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-sans font-medium text-[#26473D] mb-1.5"
                  >
                    Your Name or Organization
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF3E5] border border-[#C9B38A] focus:border-[#064E3B] focus-visible:ring-2 focus-visible:ring-[#064E3B]/25 focus:bg-[#FFFDF8] text-sm text-[#064E3B] placeholder:text-[#355348]/80 outline-none transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-handle"
                    className="block text-xs font-sans font-medium text-[#26473D] mb-1.5"
                  >
                    Your Contact Email / Handle
                  </label>
                  <input
                    id="contact-handle"
                    type="text"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@company.com or @alex_tg"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF3E5] border border-[#C9B38A] focus:border-[#064E3B] focus-visible:ring-2 focus-visible:ring-[#064E3B]/25 focus:bg-[#FFFDF8] text-sm text-[#064E3B] placeholder:text-[#355348]/80 outline-none transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-sans font-medium text-[#26473D] mb-1.5"
                  >
                    Project Scope / Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your backend requirement, RAG pipeline goals, or Web3 scope..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF3E5] border border-[#C9B38A] focus:border-[#064E3B] focus-visible:ring-2 focus-visible:ring-[#064E3B]/25 focus:bg-[#FFFDF8] text-sm text-[#064E3B] placeholder:text-[#355348]/80 outline-none transition-all resize-none"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <MagneticButton
                type="submit"
                disabled={isSubmitting}
                variant="primary"
                fullWidth
                iconPosition="left"
                icon={
                  isSubmitting ? (
                    <Loader2 className="w-4 h-4 text-[#F8E7C9] animate-spin" />
                  ) : submitStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-[#F8E7C9]" />
                  ) : (
                    <Send className="w-4 h-4 text-[#F8E7C9]" />
                  )
                }
                className="py-3.5 px-6 rounded-xl font-sans text-sm font-medium text-[#F8E7C9] bg-gradient-to-b from-[#076049] to-[#043D2E] border border-[#0A7A5D]/40 shadow-[inset_0_1px_0_rgba(248,231,201,0.22),inset_0_-1.5px_0_rgba(0,0,0,0.25)] disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting
                  ? 'Sending your message...'
                  : submitStatus === 'success'
                    ? dispatchMethod === 'email'
                      ? 'Inquiry received — I will reply by email!'
                      : 'Inquiry sent to Telegram!'
                    : submitStatus === 'fallback'
                      ? `Server unavailable — opened ${dispatchMethod === 'email' ? 'Email' : 'Telegram'} draft`
                      : dispatchMethod === 'email'
                        ? 'Send via Email'
                        : 'Send via Telegram'}
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
