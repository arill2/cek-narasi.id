

export default function Marquee({ items, className = '' }) {
  // Double the items to ensure seamless loop with -50% translation
  const duplicatedItems = [...items, ...items];

  return (
    <div className={`overflow-hidden whitespace-nowrap w-full ${className}`}>
      <div className="flex w-max animate-marquee">
        {duplicatedItems.map((item, index) => (
          <span
            key={index}
            className="inline-block px-8 py-2 text-gray-500 font-serif italic text-sm tracking-widest opacity-80 uppercase"
          >
            {item}
            <span className="mx-8 text-teal-400/30 font-sans not-italic text-xs">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
