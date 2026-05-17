import React from 'react';
import { statusConfig } from '@/utils/scoreColor';

const Badge = React.memo(function Badge({ status, className = '', children }) {
  const config = statusConfig(status);

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 px-2.5 py-1',
        'text-xs font-medium rounded-full border',
        config.bg, config.text, config.border,
        className,
      ].join(' ')}
    >
      <span
        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: config.dot }}
      />
      {children || config.label}
    </span>
  );
});

export default Badge;
