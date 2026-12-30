/**
 * Crisp inline SVG icons for social links & developer stack brands.
 * Zero external icon CDN dependencies.
 */

export function GithubIcon({ size = 18, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.94 10.94 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 18, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function FacebookIcon({ size = 18, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
    </svg>
  );
}

export function InstagramIcon({ size = 18, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function TechLogo({ name, size = 22 }) {
  switch (name) {
    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case "javascript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#F7DF1E" />
          <path d="M13.2 17.7c.4.7.9 1.2 1.8 1.2.8 0 1.3-.4 1.3-1 0-.7-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5.9c-.3-.6-.7-.8-1.2-.8-.6 0-.9.3-.9.8 0 .5.3.8 1.1 1.1l.5.2c1.7.7 2.6 1.4 2.6 3.1 0 1.8-1.4 2.7-3.2 2.7-1.8 0-2.9-.8-3.5-1.9l1.7-.9Zm-6.6.2c.3.5.6 1 1.3 1 .7 0 1.1-.3 1.1-1.3V11h1.9v6.6c0 2-1.2 2.9-2.9 2.9-1.6 0-2.5-.8-2.9-1.8l1.5-.8Z" fill="#0B0B0F" />
        </svg>
      );
    case "html5":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3Z" fill="#E34F26" />
          <path d="M12 3.8v16.4l5.9-1.6L19.2 3.8H12Z" fill="#EF652A" />
          <path d="M12 8.4H7.6l.3 2.5H12v2.4H8.1l.3 2.9 3.6 1 3.6-1 .5-5.3H12V8.4Z" fill="#fff" />
        </svg>
      );
    case "css3":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3Z" fill="#1572B6" />
          <path d="M12 3.8v16.4l5.9-1.6L19.2 3.8H12Z" fill="#33A9DC" />
          <path d="M7.2 7.2h9.6l-.3 2.4H12l-.1.1H7.5l.3 2.3h8.4l-.4 4.3-3.8 1.1-3.8-1.1-.2-2.4h2.2l.1 1 1.7.5 1.7-.5.2-1.8H7.8l-.6-5.9Z" fill="#fff" />
        </svg>
      );
    case "tailwind":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#38BDF8" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
        </svg>
      );
    case "nodejs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2L3 7v10l9 5 9-5V7l-9-5Z" fill="rgba(104, 160, 99, 0.18)" stroke="#68A063" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 15.5V9l6 6.5V9" stroke="#83CD29" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case "express":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="4" stroke="#CBD5E1" strokeWidth="1.6" />
          <text x="12" y="15.2" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">ex</text>
        </svg>
      );
    case "rest":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9h16M16 5l4 4-4 4" />
          <path d="M20 15H4M8 19l-4-4 4-4" stroke="#38BDF8" />
        </svg>
      );
    case "mongodb":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.2C12 2.2 6.8 7.5 6.8 13.3c0 3.7 2.3 6.3 4.7 7.1l.5 1.4.5-1.4c2.4-.8 4.7-3.4 4.7-7.1 0-5.8-5.2-11.1-5.2-11.1Z" fill="#10AA50" />
          <path d="M12 2.2v18.2c2.4-.8 4.7-3.4 4.7-7.1 0-5.8-4.7-11.1-4.7-11.1Z" fill="#12B76A" />
          <path d="M12 8.5v11.8" stroke="#E8F5E9" strokeWidth="1" opacity="0.6" />
        </svg>
      );
    case "mongoose":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="7" rx="7.5" ry="3" stroke="#C084FC" strokeWidth="1.7" />
          <path d="M4.5 7v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V7" stroke="#A855F7" strokeWidth="1.7" />
          <path d="M4.5 12v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5" stroke="#818CF8" strokeWidth="1.7" />
        </svg>
      );
    case "git":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="10.2" cy="9.2" r="1.4" fill="#fff" />
          <circle cx="14.5" cy="12" r="1.4" fill="#fff" />
          <circle cx="10.2" cy="15" r="1.4" fill="#fff" />
          <path d="M10.2 10.6v3M11.3 10l2.2 1.4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "github":
      return <GithubIcon size={size} className="text-slate-100" />;
    case "vscode":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M17.5 2.5l4 1.9v15.2l-4 1.9L4.5 10.2 2.5 12l2 1.8L17.5 2.5Z" fill="#007ACC" opacity="0.22" />
          <path d="M17.2 3L8.2 11.2 4.3 8.1 2.7 9.4l3.5 2.6-3.5 2.6 1.6 1.3 3.9-3.1 9 8.2 4.1-1.9V4.9L17.2 3Zm0 4.6v8.8l-5.7-4.4 5.7-4.4Z" fill="#38BDF8" />
        </svg>
      );
    case "postman":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path d="M8.5 14.5l5.5-5.5m0 0-2.5 7 4.2-4.2L14 9Z" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="15.8" cy="8.2" r="1.1" fill="#fff" />
        </svg>
      );
    case "vercel":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#F8FAFC" aria-hidden="true">
          <path d="M12 4L21 20H3L12 4Z" />
        </svg>
      );
    case "render":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 9 9h-4.5a4.5 4.5 0 1 1-4.5-4.5V3Z" fill="#A78BFA" />
          <circle cx="17.5" cy="6.5" r="2.6" fill="#38BDF8" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}
