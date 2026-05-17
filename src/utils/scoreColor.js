/**
 * Returns Tailwind color classes based on confidence score (0-100)
 */
export function scoreColorClass(score) {
  if (score >= 80) return 'text-teal-400';
  if (score >= 60) return 'text-amber-400';
  if (score >= 40) return 'text-orange-400';
  return 'text-red-400';
}

/**
 * Returns hex color based on confidence score
 */
export function scoreColorHex(score) {
  if (score >= 80) return '#1D9E75';
  if (score >= 60) return '#BA7517';
  if (score >= 40) return '#F97316';
  return '#E24B4A';
}

/**
 * Returns status badge config: { bg, text, border, label }
 */
export function statusConfig(status) {
  const configs = {
    valid: {
      bg:     'bg-teal-400/10',
      text:   'text-teal-400',
      border: 'border-teal-400/30',
      label:  'Valid',
      dot:    '#1D9E75',
    },
    sebagian: {
      bg:     'bg-amber-400/10',
      text:   'text-amber-400',
      border: 'border-amber-400/30',
      label:  'Sebagian',
      dot:    '#BA7517',
    },
    diragukan: {
      bg:     'bg-orange-400/10',
      text:   'text-orange-400',
      border: 'border-orange-400/30',
      label:  'Diragukan',
      dot:    '#F97316',
    },
    hoaks: {
      bg:     'bg-red-400/10',
      text:   'text-red-400',
      border: 'border-red-400/30',
      label:  'Hoaks',
      dot:    '#E24B4A',
    },
    dikonfirmasi: {
      bg:     'bg-teal-400/10',
      text:   'text-teal-400',
      border: 'border-teal-400/30',
      label:  'Dikonfirmasi',
      dot:    '#1D9E75',
    },
    tidak_relevan: {
      bg:     'bg-gray-400/10',
      text:   'text-gray-400',
      border: 'border-gray-400/30',
      label:  'Tidak Relevan',
      dot:    '#888780',
    },
    dibantah: {
      bg:     'bg-red-400/10',
      text:   'text-red-400',
      border: 'border-red-400/30',
      label:  'Dibantah',
      dot:    '#E24B4A',
    },
  };

  return configs[status] || configs.tidak_relevan;
}

/**
 * Source node CSS class by status
 */
export function sourceNodeClass(status) {
  const classes = {
    dikonfirmasi:  'source-node-valid',
    sebagian:      'source-node-sebagian',
    tidak_relevan: 'source-node-tidak_relevan',
    dibantah:      'source-node-dibantah',
  };
  return classes[status] || 'source-node-tidak_relevan';
}
