export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#4F46E5" />
      <rect x="16" y="14" width="32" height="10" rx="4" fill="#EEECFF" />
      <rect x="16" y="26" width="32" height="10" rx="4" fill="#38BDF8" />
      <rect x="16" y="38" width="32" height="10" rx="4" fill="#FF6B5E" />
      <path d="M26 14c0-6 12-6 12 0" fill="none" stroke="#EEECFF" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
