
import ChristmasHeroSnow from "../../components/ChristmasHeroSnow";

export default function Hero({
  Component = null,
  videoSrc = "/brand-img/brand-vid-new.mp4",
  christmasTheme = false,
  lightBackground = false,
  children,
}) {
  return (
    <section
      className={`main-banner-vid flex items-center justify-center gap-4 py-14 h-full${lightBackground ? " offer-hero-light" : ""
        }`}
      style={{
        position: "relative",
        isolation: "isolate",
        overflow: "hidden",
        backgroundImage: "none",
        ...(lightBackground
          ? {
            backgroundColor: "rgb(43 127 111 / 12%)",
          }
          : {}),
      }}
    >
      {/* Background Video */}
      {!lightBackground && (
        <>
          <video
            className="vide"
            id="vide"
            autoPlay={true}
            loop={true}
            playsInline
            aria-hidden="true"
            muted
            controls={false}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: -1,
              pointerEvents: "none",
            }}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>

          {/* Background Overlay */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
              pointerEvents: "none",
              background:
                "linear-gradient(90deg, rgba(3, 8, 18, 0.72), rgba(3, 8, 18, 0.45))",
            }}
          />
        </>
      )}

      {/* Christmas Snow with Accumulation */}
      {christmasTheme && (
        <ChristmasHeroSnow
          subtle={lightBackground}
          maxSnowHeight={65}
          snowCount={180}
          accumulationSpeed={0.65}
        />
      )}

      {/* Hero Content */}
      {Component && (
        <div
          style={{
            display: "contents",
          }}
        >
          <Component christmasTheme={christmasTheme}>
            {children}
          </Component>
        </div>
      )}

      {/* Content Layering */}
      <style>{`
        .main-banner-vid > :not(video):not([aria-hidden="true"]):not(style) {
          position: relative;
          z-index: 3;
        }

        .main-banner-vid > div[style*="display: contents"] > * {
          position: relative;
          z-index: 3;
        }
      `}</style>
    </section>
  );
}
