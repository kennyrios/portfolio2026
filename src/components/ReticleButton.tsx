import React from 'react';

type CommonProps = {
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'icon';
  active?: boolean;
  fullWidth?: boolean;
  className?: string;
};

type ButtonVariantProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type AnchorVariantProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

export type ReticleButtonProps = ButtonVariantProps | AnchorVariantProps;

const SIZE_CLASSES: Record<NonNullable<CommonProps['size']>, string> = {
  xs: 'px-3 py-1.5 text-[11px] tracking-[0.14em] gap-1.5',
  sm: 'px-4 py-2 text-[11px] tracking-[0.16em] gap-2',
  md: 'px-6 py-3 text-xs tracking-[0.18em] gap-2',
  lg: 'px-7 py-3.5 text-xs tracking-[0.18em] gap-2.5',
  icon: 'p-2.5 text-xs tracking-[0.14em]',
};

/**
 * Precision amber corner reticles (⌜ ⌝ ⌞ ⌟) framing dark translucent abyssal glass.
 * Emits warm amber/gold shimmer and luminescence on hover or active state.
 */
const ReticleCorners: React.FC<{ active?: boolean }> = ({ active }) => {
  const cornerTone = active
    ? 'border-[#fae09e] drop-shadow-[0_0_7px_rgba(240,179,81,0.95)]'
    : 'border-[#e5a653]/95 drop-shadow-[0_0_4px_rgba(240,179,81,0.35)] group-hover/reticle:border-[#fae09e] group-hover/reticle:drop-shadow-[0_0_8px_rgba(240,179,81,0.95)]';

  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
      {/* Top-Left ⌜ */}
      <span
        className={`absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] transition-all duration-200 ${cornerTone}`}
      />
      {/* Top-Right ⌝ */}
      <span
        className={`absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] transition-all duration-200 ${cornerTone}`}
      />
      {/* Bottom-Left ⌞ */}
      <span
        className={`absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] transition-all duration-200 ${cornerTone}`}
      />
      {/* Bottom-Right ⌟ */}
      <span
        className={`absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] transition-all duration-200 ${cornerTone}`}
      />
    </span>
  );
};

const GlassSheen: React.FC<{ active?: boolean }> = ({ active }) => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
    {/* Angled crystal glass specular facet */}
    <span
      className={`absolute inset-0 bg-[linear-gradient(124deg,rgba(255,246,224,0.14)_0%,rgba(240,179,81,0.05)_34%,rgba(255,246,224,0.02)_46%,transparent_54%)] transition-opacity duration-200 ${
        active ? 'opacity-100' : 'opacity-90 group-hover/reticle:opacity-100'
      }`}
    />
    {/* Top specular glass rim highlight */}
    <span
      className={`absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent to-transparent transition-colors duration-200 ${
        active
          ? 'via-[#fff9eb]/85'
          : 'via-[#fff3d6]/65 group-hover/reticle:via-[#fff9eb]/90'
      }`}
    />
    {/* Bottom internal amber glass reflection */}
    <span
      className={`absolute inset-x-3 bottom-0 h-px bg-gradient-to-r from-transparent to-transparent transition-colors duration-200 ${
        active
          ? 'via-[#f5cc7a]/65'
          : 'via-[#f0b351]/35 group-hover/reticle:via-[#f5cc7a]/65'
      }`}
    />
  </span>
);

export const ReticleButton: React.FC<ReticleButtonProps> = (props) => {
  const {
    children,
    size = 'md',
    active = false,
    fullWidth = false,
    className = '',
    ...rest
  } = props;

  const baseClasses = `group/reticle cmd-reticle-btn relative inline-flex items-center justify-center font-mono uppercase font-medium cursor-pointer select-none whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f0b351]/70 ${
    SIZE_CLASSES[size]
  } ${fullWidth ? 'w-full' : ''} ${
    active ? 'text-[#f8d78e]' : 'text-[#f5efe6] hover:text-[#fff8ea]'
  } disabled:opacity-45 disabled:cursor-not-allowed ${className}`;

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as Omit<AnchorVariantProps, keyof CommonProps>;
    return (
      <a
        {...anchorProps}
        href={props.href}
        data-active={active ? 'true' : undefined}
        className={baseClasses}
      >
        <GlassSheen active={active} />
        <ReticleCorners active={active} />
        <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
          {children}
        </span>
      </a>
    );
  }

  const buttonProps = rest as Omit<ButtonVariantProps, keyof CommonProps>;
  return (
    <button
      type={buttonProps.type ?? 'button'}
      {...buttonProps}
      data-active={active ? 'true' : undefined}
      className={baseClasses}
    >
      <GlassSheen active={active} />
      <ReticleCorners active={active} />
      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
        {children}
      </span>
    </button>
  );
};
