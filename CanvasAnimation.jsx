import React, { useRef, useEffect } from "react";
import * as THREE from "three";

const CanvasAnimation = () => {
  const canvasRef = useRef(null);
  const requestRef = useRef();
  const pointsRef = useRef([]);
  const animationProgressRef = useRef(0);
  const pointsProgressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize points
    const initPoints = () => {
      pointsRef.current = [];
      const gap = 24;
      const cols = Math.ceil((canvas.width * 1.2) / gap);
      const rows = Math.ceil((canvas.height * 1.2) / gap);
      const offsetX = (canvas.width - cols * gap) * 0.5;
      const offsetY = (canvas.height - rows * gap) * 0.5;
      const hWidth = canvas.width * 0.5;
      const hHeight = canvas.height * 0.5;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gap + offsetX;
          const y = j * gap + offsetY;
          const dx = hWidth - x;
          const dy = hHeight - y;

          pointsRef.current.push({
            x,
            y,
            dx,
            dy,
            m: Math.random(),
            flowX: 0,
          });
        }
      }
    };

    initPoints();

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();

      // Get primary color from CSS variable
      const primaryColor = getComputedStyle(
        document.documentElement
      ).getPropertyValue("--color-primary");
      ctx.strokeStyle = primaryColor;

      // Update points
      pointsRef.current.forEach((point) => {
        point.flowX = (animationProgressRef.current * -0.05) % 24;

        const x =
          point.x +
          point.dx * (1 - pointsProgressRef.current) * 0.2 +
          point.flowX;
        const y = point.y + point.dy * (1 - pointsProgressRef.current) * 0.2;

        ctx.rect(x, y, 0.5, 0.5);
      });

      ctx.stroke();
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 z-10 w-full h-full"
    />
  );
};

export default CanvasAnimation;
