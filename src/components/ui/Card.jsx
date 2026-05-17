import React from 'react';

const Card = React.memo(function Card({
  children,
  className   = '',
  hover       = false,
  padding     = true,
  onClick,
  ...props
}) {
  const base = [
    'rounded-xl border border-white/6 bg-gray-800/60 backdrop-blur-sm',
    hover && 'cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/20 hover:shadow-lg hover:shadow-teal-400/5',
    padding && 'p-6',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={base} onClick={onClick} {...props}>
      {children}
    </div>
  );
});

export default Card;
