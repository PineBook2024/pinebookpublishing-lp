
"use client";

import { useEffect, useRef } from "react";

export default function ChristmasHeroSnow({
  subtle = false,
  maxSnowHeight = 65,
  snowCount = 110,
  accumulationSpeed = 0.35,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrame;
    let particles = [];
    let snowGround = [];
    let lastTime = 0;

    const columnWidth = 4;

    const particleCount = subtle
      ? snowCount
      : Math.round(snowCount * 1.4);

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const random = (min, max) =>
      Math.random() * (max - min) + min;

    const createParticle = (initial = false) => ({
      x: random(0, width),
      y: initial ? random(-height, height) : random(-100, -10),
      radius: subtle ? random(1, 2.4) : random(1.5, 4),
      speed: random(0.7, 2.2),
      drift: random(-0.4, 0.4),
      opacity: subtle ? random(0.25, 0.65) : random(0.5, 1),
      phase: random(0, Math.PI * 2),
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const columns = Math.max(
        1,
        Math.ceil(width / columnWidth) + 1
      );

      const previousGround = snowGround;

      snowGround = Array.from(
        { length: columns },
        (_, index) => {
          if (!previousGround.length) return 0;

          const oldIndex = Math.min(
            previousGround.length - 1,
            Math.floor(
              (index / columns) * previousGround.length
            )
          );

          return previousGround[oldIndex] || 0;
        }
      );

      particles = Array.from(
        { length: particleCount },
        () => createParticle(true)
      );
    };

    // Add fallen snow to the ground.
    const accumulateSnow = (x, radius) => {
      const center = Math.floor(x / columnWidth);
      const spread = Math.max(2, Math.ceil(radius * 2));

      const limit = Math.min(
        maxSnowHeight,
        height * 0.2
      );

      for (let offset = -spread; offset <= spread; offset++) {
        const index = center + offset;

        if (index < 0 || index >= snowGround.length) {
          continue;
        }

        const weight =
          1 - Math.abs(offset) / (spread + 1);

        const amount =
          radius * accumulationSpeed * weight;

        snowGround[index] = Math.min(
          limit,
          snowGround[index] + amount
        );
      }
    };

    // Smooth the accumulated snow for natural curves.
    const smoothGround = () => {
      const previous = snowGround.slice();

      for (let i = 1; i < snowGround.length - 1; i++) {
        snowGround[i] =
          previous[i] * 0.8 +
          previous[i - 1] * 0.1 +
          previous[i + 1] * 0.1;
      }
    };

    // Draw accumulated snow.
    const drawGround = () => {
      if (!snowGround.some((value) => value > 0.05)) {
        return;
      }

      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height - snowGround[0]);

      for (let i = 1; i < snowGround.length; i++) {
        const previousX = (i - 1) * columnWidth;
        const previousY = height - snowGround[i - 1];

        const currentX = i * columnWidth;
        const currentY = height - snowGround[i];

        const middleX = (previousX + currentX) / 2;
        const middleY = (previousY + currentY) / 2;

        ctx.quadraticCurveTo(
          previousX,
          previousY,
          middleX,
          middleY
        );
      }

      ctx.lineTo(width, height);
      ctx.closePath();

      const gradient = ctx.createLinearGradient(
        0,
        height - Math.max(maxSnowHeight, 1),
        0,
        height
      );

      gradient.addColorStop(0, "#ffffff");
      gradient.addColorStop(0.45, "#fff");
      gradient.addColorStop(1, "#fff");

      ctx.save();

      ctx.fillStyle = gradient;
      ctx.shadowColor = "rgba(255, 255, 255, 0.65)";
      ctx.shadowBlur = 8;

      ctx.fill();
      ctx.restore();
    };

    // Draw individual snowflakes.
    const drawParticle = (particle) => {
      ctx.beginPath();

      ctx.arc(
        particle.x,
        particle.y,
        particle.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = subtle
        ? `rgba(136, 186, 243, ${particle.opacity})`
        : `rgba(255, 255, 255, ${particle.opacity})`;

      ctx.fill();
    };

    // Main snow animation.
    const animate = (time) => {
      const delta = lastTime
        ? Math.min((time - lastTime) / 16.67, 2)
        : 1;

      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        particle.y += particle.speed * delta;

        particle.x +=
          (
            Math.sin(time * 0.001 + particle.phase) * 0.45 +
            particle.drift
          ) * delta;

        if (particle.x > width + 5) {
          particle.x = -5;
        }

        if (particle.x < -5) {
          particle.x = width + 5;
        }

        const groundIndex = Math.max(
          0,
          Math.min(
            snowGround.length - 1,
            Math.floor(particle.x / columnWidth)
          )
        );

        const groundHeight =
          snowGround[groundIndex] || 0;

        const collisionPoint =
          height - groundHeight - particle.radius;

        // Snowflake has reached the accumulated snow.
        if (particle.y >= collisionPoint) {
          accumulateSnow(particle.x, particle.radius);

          // Generate a new snowflake at the top.
          particles[index] = createParticle();
        } else {
          drawParticle(particle);
        }
      });

      smoothGround();
      drawGround();

      animationFrame = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      cancelAnimationFrame(animationFrame);

      lastTime = 0;

      ctx.clearRect(0, 0, width, height);

      if (motionPreference.matches) {
        particles.forEach(drawParticle);
        drawGround();
        return;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    resize();
    startAnimation();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      startAnimation();
    });

    resizeObserver.observe(canvas);

    motionPreference.addEventListener(
      "change",
      startAnimation
    );

    return () => {
      cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();

      motionPreference.removeEventListener(
        "change",
        startAnimation
      );
    };
  }, [
    subtle,
    maxSnowHeight,
    snowCount,
    accumulationSpeed,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="christmas-snow-canvas"
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: subtle ? 0 : 2,
        display: "block",
      }}
    />
  );
}
