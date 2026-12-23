import { useEffect, useState, useCallback, useRef } from 'react';

type GatePhase = 'closed' | 'draw' | 'open' | 'done';

interface HorizonGateIntroProps {
  onPhaseChange?: (phase: GatePhase) => void;
}

export function shouldPlayHorizonGate(): boolean {
  return typeof window !== 'undefined';
}

export const HorizonGateIntro: React.FC<HorizonGateIntroProps> = ({
  onPhaseChange,
}) => {
  const [phase, setPhase] = useState<GatePhase>(() =>
    shouldPlayHorizonGate() ? 'closed' : 'done',
  );
  const timersRef = useRef<number[]>([]);
  const finishedRef = useRef(phase === 'done');
  const prevOverflowRef = useRef<string | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const restoreScroll = useCallback(() => {
    if (prevOverflowRef.current !== null) {
      document.body.style.overflow = prevOverflowRef.current;
      prevOverflowRef.current = null;
    }
  }, []);

  const finishImmediately = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearTimers();
    restoreScroll();
    setPhase('done');
    onPhaseChange?.('done');
  }, [clearTimers, restoreScroll, onPhaseChange]);

  useEffect(() => {
    if (phase === 'done') {
      onPhaseChange?.('done');
      return;
    }

    // Lock body scroll while gate is active
    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    onPhaseChange?.('closed');

    // 20ms: Draw-In Phase
    const tDraw = window.setTimeout(() => {
      if (finishedRef.current) return;
      setPhase('draw');
      onPhaseChange?.('draw');
    }, 20);

    // 780ms: Gate Opening Phase
    const tOpen = window.setTimeout(() => {
      if (finishedRef.current) return;
      setPhase('open');
      onPhaseChange?.('open');
    }, 780);

    // 1760ms: Complete Cleanup
    const tDone = window.setTimeout(() => {
      finishImmediately();
    }, 1760);

    timersRef.current = [tDraw, tOpen, tDone];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishImmediately();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimers();
      restoreScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
    // Run strictly once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === 'done') {
    return null;
  }

  const isDrawn = phase === 'draw' || phase === 'open';
  const isOpening = phase === 'open';

  return (
    <div
      onClick={finishImmediately}
      role="presentation"
      aria-hidden={false}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      {/* Top Letterbox Door */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50.5%',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: '18px',
          backgroundColor: '#161513',
          transform: isOpening ? 'translateY(-102%)' : 'translateY(0)',
          transition: isOpening
            ? 'transform 880ms cubic-bezier(0.77, 0, 0.175, 1)'
            : 'none',
          willChange: 'transform',
        }}
      >
        <span
          className="font-display font-normal"
          style={{
            fontSize: 'clamp(1.9rem, 4.5vw, 3rem)',
            letterSpacing: '-0.015em',
            lineHeight: 1.05,
            color: '#f6f3ed',
            opacity: isDrawn ? 1 : 0,
            transform: isDrawn ? 'translateY(0)' : 'translateY(8px)',
            transition: isDrawn
              ? 'opacity 380ms ease 160ms, transform 460ms cubic-bezier(0.16, 1, 0.3, 1) 160ms'
              : 'none',
            willChange: 'opacity, transform',
          }}
        >
          Shebin <em className="italic">T R</em>
        </span>
      </div>

      {/* Bottom Letterbox Door */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50.5%',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: '18px',
          backgroundColor: '#161513',
          transform: isOpening ? 'translateY(102%)' : 'translateY(0)',
          transition: isOpening
            ? 'transform 880ms cubic-bezier(0.77, 0, 0.175, 1)'
            : 'none',
          willChange: 'transform',
        }}
      >
        <span
          className="font-sans"
          style={{
            fontSize: '11px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#a49e93',
            opacity: isDrawn ? 1 : 0,
            transform: isDrawn ? 'translateY(0)' : 'translateY(-8px)',
            transition: isDrawn
              ? 'opacity 380ms ease 190ms, transform 460ms cubic-bezier(0.16, 1, 0.3, 1) 190ms'
              : 'none',
            willChange: 'opacity, transform',
          }}
        >
          Selected Works · 2026
        </span>
      </div>

      {/* Center Horizontal Seam Line */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          height: '1px',
          backgroundColor: '#8fb8a2',
          transformOrigin: 'center',
          transform: isDrawn ? 'scaleX(1)' : 'scaleX(0)',
          opacity: isOpening ? 0 : 1,
          transition: isOpening
            ? 'opacity 220ms ease'
            : isDrawn
              ? 'transform 520ms cubic-bezier(0.77, 0, 0.175, 1)'
              : 'none',
          willChange: 'transform, opacity',
        }}
      />
    </div>
  );
};

export default HorizonGateIntro;
