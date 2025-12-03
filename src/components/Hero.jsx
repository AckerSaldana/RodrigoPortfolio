import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const sectionRef = useRef(null);
  const hexagonRef = useRef(null);
  const noiseRef = useRef(null);
  const nameTopRef = useRef(null);
  const nameMiddleRef = useRef(null);
  const nameBottomRef = useRef(null);
  const textContainerRef = useRef(null);

  useEffect(() => {
    // LOCK SCROLL IMMEDIATELY - prevent scrolling during intro
    document.body.style.overflow = 'hidden';

    const tl = gsap.timeline({ delay: 0.2 });

    // Initial states
    gsap.set(nameMiddleRef.current, { scale: 0.8, opacity: 0 });
    gsap.set(nameTopRef.current, { y: 50, opacity: 0 });
    gsap.set(nameBottomRef.current, { y: -50, opacity: 0 });
    gsap.set(hexagonRef.current, { scale: 0.8, opacity: 0, rotation: 0, xPercent: -50, yPercent: -50 });
    gsap.set(noiseRef.current, { opacity: 0 });

    // Intro Animation Sequence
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
    }, "-=0.4")
    .to(noiseRef.current, {
      opacity: 0.025,
      duration: 1.5,
      ease: "power2.out"
    }, "-=0.3");

    // Variables for rotation management
    let slowRotation = null;
    let baseRotation = 360; // After intro animation completes
    let scrollTl = null;

    // Animated noise
    gsap.to(noiseRef.current, {
      backgroundPosition: '100% 100%',
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "steps(4)"
    });

    // Start slow rotation and create scroll animations AFTER intro animation finishes
    tl.call(() => {
      // UNLOCK SCROLL - now ScrollTrigger will handle it
      document.body.style.overflow = '';

      // Start slow rotation
      slowRotation = gsap.to(hexagonRef.current, {
        rotation: "+=360",
        duration: 60,
        repeat: -1,
        ease: "none"
      });

      // Create scrubbed timeline for scale and text (smooth scrolling)
      scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 2, // Higher value = smoother scroll
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            // Handle rotation manually for smooth handoff from slow rotation
            if (self.progress > 0.005) {
              if (slowRotation) {
                baseRotation = gsap.getProperty(hexagonRef.current, "rotation");
                slowRotation.kill();
                slowRotation = null;
              }
              // Smoothly tween rotation based on scroll progress
              const scrollRotation = baseRotation + (self.progress * 1080);
              gsap.to(hexagonRef.current, {
                rotation: scrollRotation,
                duration: 0.5,
                ease: "power1.out",
                overwrite: "auto"
              });
            } else if (self.progress <= 0.005 && !slowRotation) {
              // Back at top - restart slow rotation
              baseRotation = gsap.getProperty(hexagonRef.current, "rotation");
              slowRotation = gsap.to(hexagonRef.current, {
                rotation: "+=360",
                duration: 60,
                repeat: -1,
                ease: "none"
              });
            }
          }
        }
      });

      // Hexagon zoom on scroll (smooth via scrub)
      scrollTl.to(hexagonRef.current, {
        scale: 50,
        duration: 1,
        ease: "power2.in"
      }, 0);

      // Fade out text early (smooth via scrub)
      scrollTl.to(textContainerRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        ease: "power2.in"
      }, 0);
    });

    return () => {
      // IMPORTANT: Also unlock scroll on cleanup
      document.body.style.overflow = '';
      tl.kill();
      if (slowRotation) slowRotation.kill();
      if (scrollTl) scrollTl.kill();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} style={{ height: '200vh' }}>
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
        {/* Noise overlay */}
        <div
          ref={noiseRef}
          style={{
            position: 'absolute',
            top: '-50%',
            left: '-50%',
            width: '200%',
            height: '200%',
            opacity: 0,
            pointerEvents: 'none',
            zIndex: 10,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundPosition: '0% 0%'
          }}
        />

        {/* Hexagon SVG Background */}
        <svg
          ref={hexagonRef}
          viewBox="0 0 400 460"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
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
        <div
          ref={textContainerRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
            gap: '0.3vw',
            textAlign: 'center'
          }}
        >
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
    </section>
  );
};

export default Hero;
