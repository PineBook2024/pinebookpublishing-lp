export default function ChristmasHeroSnow() {
  return (
    <div className="christmas-hero-snow" aria-hidden="true">
      {Array.from({ length: 70 }, (_, index) => (
        <span key={index} style={{
          left: `${(index * 37) % 100}%`,
          fontSize: `${4 + (index * 7) % 9}px`,
          opacity: .5 + (index % 6) / 10,
          animationDuration: `${12 + index % 13}s`,
          animationDelay: `-${index % 25}s`,
        }}>❄</span>
      ))}
      <style jsx>{`
        .christmas-hero-snow { position: absolute; inset: 0; z-index: 2; overflow: hidden; pointer-events: none; }
        span { position: absolute; top: -20px; color: white; animation: christmas-hero-fall linear infinite; }
        @keyframes christmas-hero-fall { from { transform: translate3d(0, -20px, 0); } to { transform: translate3d(35px, 1100px, 0); } }
        @media (prefers-reduced-motion: reduce) { span { animation: none; } }
      `}</style>
    </div>
  );
}
