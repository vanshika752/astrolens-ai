import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';

const Globe = () => {
  const canvasRef = useRef();

  useEffect(() => {
    let phi = 0;
    let width = 0;

    const onResize = () => {
      if (canvasRef.current) width = canvasRef.current.offsetWidth;
    };
    window.addEventListener('resize', onResize);
    onResize();

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 700,
      height: 700,
      phi: 0.6,
      theta: 0.2,
      dark: 1,
      diffuse: 2.5,
      mapSamples: 18000,
      mapBrightness: 5,
      baseColor: [0.06, 0.06, 0.18],
      markerColor: [0.3, 0.7, 1.0],
      glowColor: [0.12, 0.2, 0.5],
      scale: 1,
      offset: [0, 0],
      markers: [
        { location: [20.5937, 78.9629], size: 0.08 },  // India
        { location: [28.6139, 77.2090], size: 0.05 },  // Delhi
        { location: [18.5204, 73.8567], size: 0.05 },  // Pune
        { location: [51.5074, -0.1278], size: 0.04 },  // London (ESA)
        { location: [28.5383, -80.7081], size: 0.04 }, // Cape Canaveral (NASA)
        { location: [48.8566, 2.3522], size: 0.03 },   // Paris
        { location: [-33.8688, 151.2093], size: 0.03 }, // Sydney
      ],
      onRender: (state) => {
        state.phi = phi;
        phi += 0.004;
      },
    });

    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', maxWidth: 700, maxHeight: 700 }}
    />
  );
};

export default Globe;
