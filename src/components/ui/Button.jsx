import React from 'react';

const variants = {
  primary: 'bg-teal-400 hover:bg-teal-200 text-gray-900 border-transparent shadow-lg shadow-teal-400/20',
  ghost:   'bg-transparent hover:bg-white/5 text-gray-200 border-white/10',
  outline: 'bg-transparent hover:bg-teal-400/10 text-teal-400 border-teal-400/40 hover:border-teal-400',
  danger:  'bg-red-400/10 hover:bg-red-400/20 text-red-400 border-red-400/30',
};

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

const Button = React.memo(function Button({
  children,
  variant = 'primary',
  size    = 'md',
  className = '',
  disabled  = false,
  loading   = false,
  onClick,
  type = 'button',
  ...props
}) {
  const base = [
    'inline-flex items-center justify-center gap-2',
    'font-medium tracking-wide rounded-xl border',
    'transition-all duration-200 cursor-pointer',
    'active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100',
    variants[variant] || variants.primary,
    sizes[size]       || sizes.md,
    className,
  ].join(' ');

  return (
    <button
      type={type}
      className={base}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
          <span>Memuat...</span>
        </>
      ) : children}
    </button>
  );
});

export default Button;
