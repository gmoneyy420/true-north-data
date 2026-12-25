type NorthStarMarkProps = {
  className?: string;
  title?: string;
};

export function NorthStarMark({ className, title = "True North Data Services" }: NorthStarMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 72 72"
      role="img"
      aria-label={title}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="tn-gold" x1="12" y1="8" x2="60" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E8D19A" />
          <stop offset="0.48" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#B8933A" />
        </linearGradient>
        <linearGradient id="tn-champagne" x1="22" y1="18" x2="50" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F4E6BE" />
          <stop offset="1" stopColor="#D4AF37" />
        </linearGradient>
      </defs>
      <circle cx="36" cy="36" r="30.5" stroke="url(#tn-gold)" strokeWidth="1.35" />
      <circle cx="36" cy="36" r="24.5" stroke="#E8D19A" strokeOpacity="0.38" strokeWidth="0.8" />
      <path d="M36 7.2v6.2M36 58.6v6.2M7.2 36h6.2M58.6 36h6.2" stroke="#E8D19A" strokeWidth="1.15" strokeLinecap="round" />
      <path
        d="M16.4 16.4l4.2 4.2M51.4 51.4l4.2 4.2M55.6 16.4l-4.2 4.2M20.6 51.4l-4.2 4.2"
        stroke="#D4AF37"
        strokeOpacity="0.7"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path d="M36 10.4 40.1 31.2 61.6 36 40.1 40.8 36 61.6 31.9 40.8 10.4 36 31.9 31.2Z" fill="url(#tn-gold)" />
      <path d="M36 18.6 38.2 32.4 52.4 36 38.2 39.6 36 53.4 33.8 39.6 19.6 36 33.8 32.4Z" fill="url(#tn-champagne)" />
      <circle cx="36" cy="36" r="2.6" fill="#08080B" stroke="#E8D19A" strokeWidth="0.8" />
    </svg>
  );
}
