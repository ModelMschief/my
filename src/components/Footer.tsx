import { Terminal, Github, Bot, MessageSquare, Linkedin, FileText, Mail, ArrowUpRight } from 'lucide-react';

const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com/modelmschief' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/shebin-t-r' },
    { name: 'Telegram', icon: Bot, href: 'https://t.me/gojo16s' },
    { name: 'WhatsApp', icon: MessageSquare, href: 'https://wa.me/919037610098' },
    { name: 'X', icon: XIcon, href: 'https://x.com/TShebin2920' },
  ];

  return (
    <footer className="relative border-t border-[#DFCCA8] bg-[#FFFDF8]/80 backdrop-blur-xl py-12 px-4 sm:px-6 z-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand, Motto & Studio Role */}
          <div className="text-center md:text-left space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-6 h-6 rounded-md bg-[#064E3B]/10 border border-[#064E3B]/20 flex items-center justify-center text-[#064E3B]">
                <Terminal className="w-3.5 h-3.5" />
              </div>
              <span className="font-display font-normal text-2xl text-[#064E3B] tracking-[-0.015em] leading-[1.05]">
                Shebin <em className="italic">T R</em>
              </span>
            </div>
            <p className="text-sm font-display font-normal text-[#4D6D62] italic leading-[1.3]">
              "Building things that work. Then making them work better."
            </p>
            <p className="text-xs font-sans text-[#4D6D62] pt-0.5">
              Founder &amp; Lead Developer at{' '}
              <a
                href="https://studio.gately.top"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-[#064E3B] underline underline-offset-4 decoration-[#064E3B]/30 hover:decoration-[#064E3B] transition-colors"
              >
                <span>Gately Studio</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </p>
          </div>

          {/* Verified Social Connects */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#FAF3E5] border border-[#DFCCA8] text-[#064E3B] hover:bg-[#064E3B] hover:text-[#F8E7C9] hover:border-[#064E3B] transition-all duration-300 shadow-2xs"
                  title={social.name}
                  aria-label={social.name}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          {/* Copyright & Live Status */}
          <div className="text-center md:text-right space-y-1.5">
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
              <a
                href="./Shebin_TR_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF3E5] border border-[#DFCCA8] text-[10px] font-sans font-medium text-[#064E3B] hover:border-[#064E3B]/60 transition-colors shadow-2xs"
              >
                <FileText className="w-3 h-3 text-[#064E3B]" />
                <span>Technical CV (PDF)</span>
              </a>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#064E3B]/10 border border-[#064E3B]/20 text-[10px] font-sans font-medium text-[#064E3B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#064E3B] animate-pulse" />
                <span>ALL SYSTEMS OPERATIONAL</span>
              </div>
            </div>
            <p className="text-[11px] font-sans text-[#4D6D62] tabular-nums">
              © {currentYear} Shebin T R. All rights reserved.
            </p>
          </div>
        </div>

        {/* Direct Emails & Gately Studio Info */}
        <div className="pt-5 border-t border-[#DFCCA8]/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans text-[#4D6D62]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            <a
              href="mailto:shebinraju2021@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-[#064E3B] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#064E3B]/80" />
              <span>shebinraju2021@gmail.com</span>
            </a>
            <a
              href="mailto:studio@gately.top"
              className="inline-flex items-center gap-1.5 hover:text-[#064E3B] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#064E3B]/80" />
              <span>studio@gately.top</span>
            </a>
          </div>
          <a
            href="https://studio.gately.top"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] text-[#4D6D62] hover:text-[#064E3B] transition-colors"
          >
            <span>Gately Studio — Custom software, bots, AI &amp; cloud</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
