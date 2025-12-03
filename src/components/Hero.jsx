import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const containerRef = useRef(null);
  const hexagonRef = useRef(null);
  const nameTopRef = useRef(null);
  const nameMiddleRef = useRef(null);
  const nameBottomRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    // Initial states
    gsap.set(nameMiddleRef.current, { scale: 0.8, opacity: 0 });
    gsap.set(nameTopRef.current, { y: 50, opacity: 0 }); // Start below
    gsap.set(nameBottomRef.current, { y: -50, opacity: 0 }); // Start above
    gsap.set(hexagonRef.current, { scale: 0.8, opacity: 0, rotation: 0 });

    // Animation Sequence
    tl.to(hexagonRef.current, {
      scale: 1,
      opacity: 1,
      rotation: 360,
      duration: 1.5,
      ease: "power3.out"
    })
    .to(nameMiddleRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out"
    }, "-=1")
    .to(nameTopRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power3.out"
    }, "-=0.4")
    .to(nameBottomRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power3.out"
    }, "-=0.4");

    // Continuous slow hexagon rotation
    gsap.to(hexagonRef.current, {
      rotation: "+=360",
      duration: 60,
      repeat: -1,
      ease: "none"
    });

  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#050505'
      }}
    >
      {/* Hexagon SVG Background */}
      <svg
        ref={hexagonRef}
        viewBox="0 0 400 460"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vmin',
          height: '80vmin',
          zIndex: 1
        }}
      >
        <defs>
          <path
            id="rounded-hex"
            d="M 210.4 36 
               L 362.8 124 Q 373.2 130 373.2 142 
               L 373.2 318 Q 373.2 330 362.8 336 
               L 210.4 424 Q 200 430 189.6 424 
               L 37.2 336 Q 26.8 330 26.8 318 
               L 26.8 142 Q 26.8 130 37.2 124 
               L 189.6 36 Q 200 30 210.4 36 Z"
          />
        </defs>

        {/* Outer hexagon */}
        <use
          href="#rounded-hex"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.5"
        />

        {/* Inner hexagon - Scaled down */}
        <use
          href="#rounded-hex"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.5"
          transform="scale(0.65)"
          transform-origin="200 230"
        />
      </svg>

      {/* Text container */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
        gap: '0.3vw',
        textAlign: 'center'
      }}>
        {/* GUTIERREZ - smaller top text */}
        <div
          ref={nameTopRef}
          style={{
            fontSize: 'clamp(2rem, 5.5vw, 5rem)',
            fontWeight: '700',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#ffffff',
            fontFamily: '"export", sans-serif'
          }}
        >
          GUTIERREZ
        </div>

        {/* RODRIGO - large center text */}
        <div
          ref={nameMiddleRef}
          style={{
            fontSize: 'clamp(5rem, 24vw, 22rem)',
            fontWeight: '900',
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            lineHeight: 0.85,
            color: '#ffffff',
            fontFamily: '"export", sans-serif'
          }}
        >
          RODRIGO
        </div>

        {/* PEÑA - smaller bottom text */}
        <div
          ref={nameBottomRef}
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 6rem)',
            fontWeight: '700',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#ffffff',
            fontFamily: '"export", sans-serif',
            marginTop: '0.8vw'
          }}
        >
          PEÑA
        </div>
      </div>
    </div>
  );
};

export default Hero;
