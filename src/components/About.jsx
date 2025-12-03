import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const aboutCharsRef = useRef([]);
  const descriptionRef = useRef(null);
  const wordsRef = useRef([]);

  const descriptionText = "THIS PORTFOLIO HIGHLIGHTS MY WORK IN ENGINEERING DESIGN, ROBOTICS, DRONE, AND AUTOMATION, ALONGSIDE MY LANGUAGE SKILLS IN GERMAN AND FRENCH, LEADERSHIP AS A PEER MENTOR, AND AN AUTOMOTIVE ENGINEERING COURSE AT THE STEINBEIS TRANSFER CENTER. EACH PROJECT REFLECTS MY PROBLEM-SOLVING, INNOVATION, AND COMMITMENT TO IMPACTFUL ENGINEERING.";

  const words = descriptionText.split(' ');

  useEffect(() => {
    // Initial state - fixed at viewport center, invisible, scaled to 0
    gsap.set(containerRef.current, {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      scale: 0,
      opacity: 0,
      transformOrigin: 'center center',
      zIndex: 100
    });

    // Set initial state for ABOUT characters - slide up from below mask
    gsap.set(aboutCharsRef.current, {
      yPercent: 100,
      opacity: 0
    });

    // Set initial state for description words
    gsap.set(wordsRef.current, {
      yPercent: 120,
      opacity: 0
    });

    // Reveal animation - scales up from center of viewport
    const revealTl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top 80%",
        end: "top 20%",
        scrub: 1
      }
    });

    revealTl.to(containerRef.current, {
      scale: 1,
      opacity: 1,
      duration: 1,
      ease: "power2.out"
    });

    // Content animations after reveal - SplitText style with mask
    const contentTl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top 40%",
        end: "top -30%",
        scrub: 0.8
      }
    });

    // Animate "ABOUT" characters sliding up from mask
    contentTl.to(aboutCharsRef.current, {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.1,
      ease: "power4.out"
    });

    // Animate description words with stagger
    contentTl.to(wordsRef.current, {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.015,
      ease: "power4.out"
    }, "-=0.5");

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <>
      {/* Trigger element in normal document flow */}
      <div ref={triggerRef} style={{ height: '100vh', width: '100%' }} />

      {/* Fixed About section that scales from center */}
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          backgroundColor: '#050505'
        }}
      >
      {/* Background image */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url("/images/aboutbackground.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%) brightness(0.5) blur(8px)',
          zIndex: 1
        }}
      />

      {/* Content container */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '90%',
          maxWidth: '1600px',
          zIndex: 3,
          gap: '6vw',
          padding: '2rem'
        }}
      >
        {/* ABOUT text - split into characters with mask */}
        <div
          style={{
            fontSize: 'clamp(4rem, 10vw, 9rem)',
            fontWeight: '900',
            color: '#ffffff',
            fontFamily: '"export", sans-serif',
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
            lineHeight: 0.9,
            flexShrink: 0,
            display: 'flex'
          }}
        >
          {'ABOUT'.split('').map((char, i) => (
            <div
              key={i}
              style={{
                overflow: 'hidden', // Mask
                display: 'inline-block'
              }}
            >
              <span
                ref={el => aboutCharsRef.current[i] = el}
                style={{ display: 'inline-block' }}
              >
                {char}
              </span>
            </div>
          ))}
        </div>

        {/* Description text - flowing paragraph */}
        <div
          ref={descriptionRef}
          style={{
            fontSize: 'clamp(1.6rem, 2.4vw, 2.4rem)',
            fontWeight: '700',
            color: '#ffffff',
            fontFamily: '"export", sans-serif',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            lineHeight: 1.6,
            textAlign: 'center',
            maxWidth: '650px',
            textShadow: '0 2px 4px rgba(0,0,0,0.5)',
            flex: 1
          }}
        >
          {words.map((word, i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                overflow: 'hidden',
                marginRight: '0.35em',
                marginBottom: '0.15em',
                verticalAlign: 'top'
              }}
            >
              <span
                ref={el => wordsRef.current[i] = el}
                style={{ display: 'inline-block' }}
              >
                {word}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Top-left hexagon decoration */}
      <svg
        viewBox="0 0 400 460"
        style={{
          position: 'absolute',
          top: '-15%',
          left: '-10%',
          width: '35vmin',
          height: '40vmin',
          zIndex: 2,
          opacity: 0.3
        }}
      >
        <path
          d="M 210.4 36
             L 362.8 124 Q 373.2 130 373.2 142
             L 373.2 318 Q 373.2 330 362.8 336
             L 210.4 424 Q 200 430 189.6 424
             L 37.2 336 Q 26.8 330 26.8 318
             L 26.8 142 Q 26.8 130 37.2 124
             L 189.6 36 Q 200 30 210.4 36 Z"
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Bottom-right hexagon decoration */}
      <svg
        viewBox="0 0 400 460"
        style={{
          position: 'absolute',
          bottom: '-15%',
          right: '-10%',
          width: '35vmin',
          height: '40vmin',
          zIndex: 2,
          opacity: 0.3
        }}
      >
        <path
          d="M 210.4 36
             L 362.8 124 Q 373.2 130 373.2 142
             L 373.2 318 Q 373.2 330 362.8 336
             L 210.4 424 Q 200 430 189.6 424
             L 37.2 336 Q 26.8 330 26.8 318
             L 26.8 142 Q 26.8 130 37.2 124
             L 189.6 36 Q 200 30 210.4 36 Z"
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Noise overlay */}
      <div
        style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          opacity: 0.03,
          pointerEvents: 'none',
          zIndex: 10,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
    </>
  );
};

export default About;
