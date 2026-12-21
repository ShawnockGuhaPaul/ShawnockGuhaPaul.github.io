import { useId } from 'react';
import { Mail, Phone } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface HomeTabProps {
  data: PortfolioData;
}

function isSafeHttpUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2zm0 18.17h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.4c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.55-3.7 8.25-8.23 8.25zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z" />
    </svg>
  );
}

function GitHubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  const gradientId = useId();
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f09433" />
          <stop offset="25%" stopColor="#e6683c" />
          <stop offset="50%" stopColor="#dc2743" />
          <stop offset="75%" stopColor="#cc2366" />
          <stop offset="100%" stopColor="#bc1888" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradientId})`}
        d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"
      />
    </svg>
  );
}

function XIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function ThreadsIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.59 12c.025 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.18c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
    </svg>
  );
}

function YouTubeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function HomeTab({ data }: HomeTabProps) {
  const { profile } = data;
  const whatsappDigits = profile.whatsappNumber.replace(/\D/g, '');
  const phoneHref = `tel:${profile.phone.replace(/[^\d+]/g, '')}`;

  const socialLinks = [
    profile.githubUsername
      ? {
          label: 'GitHub',
          href: `https://github.com/${encodeURIComponent(profile.githubUsername)}`,
          Icon: GitHubIcon,
          iconClass: 'text-[#6e40c9] dark:text-[#a78bfa]',
          hoverClass: 'hover:text-[#6e40c9] dark:hover:text-[#c4b5fd]',
        }
      : null,
    isSafeHttpUrl(profile.linkedinUrl)
      ? {
          label: 'LinkedIn',
          href: profile.linkedinUrl,
          Icon: LinkedInIcon,
          iconClass: 'text-[#0A66C2] dark:text-[#58a6ff]',
          hoverClass: 'hover:text-[#0A66C2] dark:hover:text-[#79b8ff]',
        }
      : null,
    isSafeHttpUrl(profile.facebookUrl)
      ? {
          label: 'Facebook',
          href: profile.facebookUrl,
          Icon: FacebookIcon,
          iconClass: 'text-[#1877F2] dark:text-[#60a5fa]',
          hoverClass: 'hover:text-[#1877F2] dark:hover:text-[#93c5fd]',
        }
      : null,
    isSafeHttpUrl(profile.instagramUrl)
      ? {
          label: 'Instagram',
          href: profile.instagramUrl,
          Icon: InstagramIcon,
          iconClass: '',
          hoverClass: 'hover:text-[#d62976] dark:hover:text-[#f472b6]',
        }
      : null,
    isSafeHttpUrl(profile.xUrl)
      ? {
          label: 'X',
          href: profile.xUrl,
          Icon: XIcon,
          iconClass: 'text-[#0284c7] dark:text-[#38bdf8]',
          hoverClass: 'hover:text-[#0284c7] dark:hover:text-[#7dd3fc]',
        }
      : null,
    isSafeHttpUrl(profile.threadsUrl)
      ? {
          label: 'Threads',
          href: profile.threadsUrl,
          Icon: ThreadsIcon,
          iconClass: 'text-[#be185d] dark:text-[#f472b6]',
          hoverClass: 'hover:text-[#be185d] dark:hover:text-[#f9a8d4]',
        }
      : null,
    isSafeHttpUrl(profile.youtubeUrl)
      ? {
          label: 'YouTube',
          href: profile.youtubeUrl,
          Icon: YouTubeIcon,
          iconClass: 'text-[#FF0000] dark:text-[#ff4e45]',
          hoverClass: 'hover:text-[#dc2626] dark:hover:text-[#ff6b63]',
        }
      : null,
  ].filter(Boolean) as Array<{
    label: string;
    href: string;
    Icon: (props: { className?: string }) => React.JSX.Element;
    iconClass: string;
    hoverClass: string;
  }>;

  return (
    <section
      aria-label="Home"
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-4 lg:py-8"
    >
      {/* Left side: Big personal portrait */}
      {profile.heroImageUrl && (
        <div className="lg:col-span-5">
          <div className="w-full max-w-[440px] aspect-square rounded-2xl overflow-hidden border border-zinc-300/80 dark:border-zinc-800 bg-[#f6f7f9] dark:bg-zinc-900">
            <ResilientImage
              src={profile.heroImageUrl}
              alt={`Portrait of ${profile.name}`}
              fallbackTitle={profile.name}
              className="w-full h-full object-cover object-top brightness-[0.985] dark:brightness-[0.93] dark:contrast-[1.03] transition-[filter] duration-200"
            />
          </div>
        </div>
      )}

      {/* Right side: Title, headline, intro, snapshot, actions, and contact/social links */}
      <div
        className={`${
          profile.heroImageUrl ? 'lg:col-span-7' : 'lg:col-span-12'
        } flex flex-col justify-center space-y-6`}
      >
        <div className="space-y-4">
          {profile.role && (
            <p className="font-mono text-sm sm:text-base font-medium text-blue-700 dark:text-blue-400 tracking-tight">
              {profile.role}
            </p>
          )}

          <h1 className="font-serif text-[clamp(2.25rem,3.9vw,3.35rem)] leading-[1.09] tracking-tight text-zinc-950 dark:text-zinc-50 max-w-2xl">
            {profile.headline || profile.name}
          </h1>

          {profile.lead && (
            <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 max-w-xl">
              {profile.lead}
            </p>
          )}
        </div>

        {/* Quick career snapshot — clean unboxed typographic metadata */}
        {profile.metrics.length > 0 && (
          <dl className="space-y-2.5 pt-1">
            {profile.metrics.map((metric) => (
              <div
                key={metric.label}
                className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-0.5 sm:gap-4 items-baseline"
              >
                <dt className="text-xs text-zinc-600 dark:text-zinc-400">{metric.label}</dt>
                <dd className="font-mono text-xs sm:text-[13px] text-zinc-900 dark:text-zinc-200 tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Direct contact & social links with logos */}
        <div className="pt-5 border-t border-zinc-300/80 dark:border-zinc-800 space-y-3.5">
          {/* Contact: Phone, WhatsApp, Email */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-800 dark:text-zinc-300">
            {profile.phone && (
              <a
                href={phoneHref}
                className="inline-flex items-center gap-2 hover:text-sky-700 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>{profile.phone}</span>
              </a>
            )}

            {whatsappDigits && (
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#16a34a] dark:text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            )}

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 hover:text-red-700 dark:hover:text-red-400 transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#dc2626] dark:text-[#f87171]" />
                <span>{profile.email}</span>
              </a>
            )}
          </div>

          {/* Social profiles with brand logos */}
          {socialLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {socialLinks.map(({ label, href, Icon, iconClass, hoverClass }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${hoverClass}`}
                >
                  <Icon className={`w-4 h-4 ${iconClass}`} />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
