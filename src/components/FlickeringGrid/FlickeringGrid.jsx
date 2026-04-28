import React, { useEffect, useRef, useCallback } from 'react';

const FlickeringGrid = ({
  squareSize = 4,
  gridGap = 6,
  color = 'var(--orange-400)',
  maxOpacity = 0.3,
  flickerChance = 0.1,
  width,
  height,
  className = '',
  style = {},
}) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const toRgba = useCallback((hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    const canvasWidth = width || canvas.offsetWidth;
    const canvasHeight = height || canvas.offsetHeight;

    canvas.width = canvasWidth * dpr;
    canvas.height = canvasHeight * dpr;
    ctx.scale(dpr, dpr);

    const cols = Math.floor(canvasWidth / (squareSize + gridGap));
    const rows = Math.floor(canvasHeight / (squareSize + gridGap));

    // Initialize opacities for each square
    const opacities = Array.from({ length: cols * rows }, () =>
      Math.random() * maxOpacity
    );

    const draw = () => {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const idx = i * rows + j;

          // Randomly flicker
          if (Math.random() < flickerChance) {
            opacities[idx] = Math.random() * maxOpacity;
          }

          ctx.fillStyle = toRgba(color, opacities[idx]);
          ctx.beginPath();
          ctx.arc(
            i * (squareSize + gridGap) + squareSize / 2,
            j * (squareSize + gridGap) + squareSize / 2,
            squareSize / 2,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [squareSize, gridGap, color, maxOpacity, flickerChance, width, height, toRgba]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        width: width ? `${width}px` : '100%',
        height: height ? `${height}px` : '100%',
        ...style,
      }}
    />
  );
};

export default FlickeringGrid;
