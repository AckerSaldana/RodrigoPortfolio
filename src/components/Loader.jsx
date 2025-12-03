import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Loader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const lettersRef = useRef(null);
  const rRef = useRef(null);
  const gRef = useRef(null);
  const pContainerRef = useRef(null);
  const circleRef = useRef(null);
  const pLetterRef = useRef(null);
  const blackOverlayRef = useRef(null);

  useEffect(() => {
    const masterTL = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });

    // Initial states
    gsap.set(rRef.current, { scale: 0, opacity: 0 });
    gsap.set(gRef.current, { y: -300, opacity: 0 });
    gsap.set(pContainerRef.current, { x: 300, opacity: 0 });
    gsap.set(circleRef.current, { scale: 1, opacity: 1 });
    gsap.set(pLetterRef.current, { scale: 0, opacity: 0 });
    gsap.set(blackOverlayRef.current, { opacity: 0 });

    // ===== R POPS UP FIRST =====
    masterTL.to(rRef.current, {
      scale: 1.2,
      opacity: 1,
      duration: 0.3,
      ease: "power4.out"
    })
    .to(rRef.current, {
      scale: 1,
      duration: 0.4,
      ease: "elastic.out(1, 0.5)"
    });

    // ===== G FALLS FROM ABOVE (after R) =====
    masterTL.to(gRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power4.in"
    })
    // G squash on landing
    .to(gRef.current, {
      scaleY: 0.85,
      scaleX: 1.15,
      duration: 0.08,
      ease: "power2.out"
    })
    .to(gRef.current, {
      scaleY: 1,
      scaleX: 1,
      duration: 0.25,
      ease: "elastic.out(1, 0.4)"
    });

    // ===== P ROLLS IN (after G) =====
    masterTL.to(pContainerRef.current, {
      x: 0,
      opacity: 1,
      rotation: 720,
      duration: 0.7,
      ease: "power2.out"
    })
    // Circle shrinks, P appears
    .to(circleRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.3,
      ease: "power3.in"
    })
    .to(pLetterRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.4,
      ease: "elastic.out(1, 0.5)"
    }, "-=0.2");

    // ===== BRIEF SETTLE =====
    masterTL.to({}, { duration: 0.3 });

    // ===== ZOOM INTO BLACK =====
    masterTL.to(lettersRef.current, {
      scale: 300,
      duration: 2.5,
      ease: "expo.in",
      transformOrigin: "55% 55%"
    })
    // Black overlay fades in as we zoom
    .to(blackOverlayRef.current, {
      opacity: 1,
      duration: 1.2,
      ease: "power2.in"
    }, "-=1.5");

    return () => masterTL.kill();
  }, [onComplete]);

  const letterStyle = {
    fontSize: '12vw',
    fontWeight: '900',
    color: '#000000',
    lineHeight: 1,
    display: 'inline-block',
    fontFamily: '"export", sans-serif'
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        backgroundColor: '#ffffff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
        overflow: 'hidden'
      }}
    >
      {/* Black overlay */}
      <div
        ref={blackOverlayRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: '#050505',
          pointerEvents: 'none',
          zIndex: 2
        }}
      />

      {/* Letters container */}
      <div
        ref={lettersRef}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5vw',
          zIndex: 1
        }}
      >
        {/* R - Popup */}
        <span ref={rRef} style={letterStyle}>R</span>

        {/* G - Falls from above */}
        <span ref={gRef} style={letterStyle}>G</span>

        {/* P - Circle transforms to P */}
        <div
          ref={pContainerRef}
          style={{
            position: 'relative',
            width: '8.5vw',
            height: '12vw',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {/* Rolling circle */}
          <div
            ref={circleRef}
            style={{
              position: 'absolute',
              width: '8vw',
              height: '8vw',
              borderRadius: '50%',
              backgroundColor: '#000000'
            }}
          />
          {/* P letter */}
          <span
            ref={pLetterRef}
            style={{
              ...letterStyle,
              position: 'absolute'
            }}
          >
            P
          </span>
        </div>
      </div>
    </div>
  );
};

export default Loader;
