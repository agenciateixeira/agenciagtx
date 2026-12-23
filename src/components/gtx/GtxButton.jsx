import Link from 'next/link';

function Arrow() {
  return (
    <span className="gtx-pill-circ" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17L17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </span>
  );
}

export default function GtxButton({
  href,
  children,
  variant = 'gold',
  size = 'md',
  className = '',
  ...props
}) {
  const classes = [
    variant === 'gold' ? 'gtx-pill' : 'gtx-line',
    variant === 'line-light' ? 'gtx-line-light' : '',
    variant === 'line-dark' ? 'gtx-line-dark' : '',
    size === 'sm' ? 'is-sm' : '',
    className,
  ].filter(Boolean).join(' ');

  const content = variant === 'gold' ? (
    <>
      <span>{children}</span>
      <Arrow />
    </>
  ) : children;

  const external = typeof href === 'string' && /^(https?:|mailto:|tel:)/.test(href);

  if (href && external) {
    return (
      <a className={classes} href={href} {...props}>
        {content}
      </a>
    );
  }

  if (href) {
    return (
      <Link className={classes} href={href} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} type="button" {...props}>
      {content}
    </button>
  );
}
