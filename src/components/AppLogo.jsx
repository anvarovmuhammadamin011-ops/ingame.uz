import { Link } from 'react-router-dom';

export const LOGO_SRC = '/ingamelogo.png';

const sizeMap = {
  sm: { img: 'h-7 w-7', text: 'text-sm' },
  md: { img: 'h-9 w-9', text: 'text-base' },
  lg: { img: 'h-14 w-14', text: 'text-lg' },
};

export default function AppLogo({
  size = 'md',
  showText = true,
  linkToHome = false,
  className = '',
}) {
  const { img, text } = sizeMap[size] ?? sizeMap.md;

  const inner = (
    <>
      <img
        src={LOGO_SRC}
        alt="ingame"
        className={`${img} rounded-full object-cover shrink-0 border border-border`}
      />
      {showText && (
        <span className={`font-semibold font-heading text-foreground tracking-tight lowercase ${text}`}>
          ingame
        </span>
      )}
    </>
  );

  const classes = `flex items-center gap-2 ${className}`;

  if (linkToHome) {
    return (
      <Link
        to="/"
        className={`${classes} hover:opacity-90 transition-opacity`}
        aria-label="ingame bosh sahifa"
      >
        {inner}
      </Link>
    );
  }

  return <div className={classes}>{inner}</div>;
}
