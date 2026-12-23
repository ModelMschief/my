import React, { useEffect, useRef } from 'react';

interface SpringState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  pullMaxX: number;
  pullMaxY: number;
  activeStiffness: number;
  activeDamping: number;
  snapStiffness: number;
  snapDamping: number;
}

function createSpring(
  pullMaxX: number,
  pullMaxY: number,
  activeStiffness: number,
  activeDamping: number,
  snapStiffness: number,
  snapDamping: number,
): SpringState {
  return {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    tx: 0,
    ty: 0,
    pullMaxX,
    pullMaxY,
    activeStiffness,
    activeDamping,
    snapStiffness,
    snapDamping,
  };
}

function stepSpring(spring: SpringState, active: boolean) {
  const stiffness = active ? spring.activeStiffness : spring.snapStiffness;
  const damping = active ? spring.activeDamping : spring.snapDamping;

  const fx = (spring.tx - spring.x) * stiffness;
  const fy = (spring.ty - spring.y) * stiffness;

  spring.vx = (spring.vx + fx) * damping;
  spring.vy = (spring.vy + fy) * damping;

  spring.x += spring.vx;
  spring.y += spring.vy;
}

function isSpringSettled(spring: SpringState) {
  return (
    Math.abs(spring.tx - spring.x) < 0.04 &&
    Math.abs(spring.ty - spring.y) < 0.04 &&
    Math.abs(spring.vx) < 0.04 &&
    Math.abs(spring.vy) < 0.04
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  variant?: 'primary' | 'subtle';
  fullWidth?: boolean;
  className?: string;
  anchorClassName?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  title?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  icon,
  iconPosition = 'right',
  variant = 'primary',
  fullWidth = false,
  className = '',
  anchorClassName = '',
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  title,
  onClick,
}) => {
  const anchorRef = useRef<HTMLDivElement>(null);
  const controlRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);
  const ambientShadowRef = useRef<HTMLDivElement>(null);
  const contactShadowRef = useRef<HTMLDivElement>(null);

  const isPrimary = variant === 'primary';

  useEffect(() => {
    const anchor = anchorRef.current;
    const control = controlRef.current;
    const label = labelRef.current;
    const iconEl = iconRef.current;
    const sheen = sheenRef.current;
    const shadowAmbient = ambientShadowRef.current;
    const shadowContact = contactShadowRef.current;

    if (!anchor || !control || !label) return;

    const isCoarsePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches;

    const capturePad = isPrimary ? 14 : 10;
    const breakawayPad = isPrimary ? 44 : 30;

    // 3 independent damped 2D springs
    const shellSpring = isPrimary
      ? createSpring(14, 10, 0.13, 0.78, 0.16, 0.68)
      : createSpring(6, 5, 0.15, 0.78, 0.18, 0.68);
    const labelSpring = isPrimary
      ? createSpring(20, 14, 0.16, 0.75, 0.2, 0.64)
      : createSpring(8.5, 6.5, 0.18, 0.75, 0.22, 0.64);
    const iconSpring = isPrimary
      ? createSpring(24, 17, 0.19, 0.72, 0.23, 0.61)
      : createSpring(10, 8, 0.21, 0.72, 0.25, 0.61);

    let currentScale = 1;
    let targetScale = 1;
    let currentIconAngle = 0;
    let targetIconAngle = 0;
    let isLatched = false;
    let isHovered = false;
    let isPressed = false;
    let rafId: number | null = null;

    const updateSurfaceSheen = (clientX: number, clientY: number) => {
      if (!sheen || disabled) return;
      const rect = control.getBoundingClientRect();
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;
      const intensity = isPrimary ? (isHovered ? 0.24 : 0.14) : isHovered ? 0.18 : 0.1;

      sheen.style.background = `radial-gradient(120px circle at ${localX.toFixed(1)}px ${localY.toFixed(1)}px, rgba(248, 231, 201, ${intensity}), rgba(248, 231, 201, 0) 70%)`;
      sheen.style.opacity = '1';
    };

    const renderFrame = () => {
      stepSpring(shellSpring, isLatched);
      stepSpring(labelSpring, isLatched);
      stepSpring(iconSpring, isLatched);

      currentScale += (targetScale - currentScale) * 0.22;
      currentIconAngle += (targetIconAngle - currentIconAngle) * 0.18;

      const labelRelX = labelSpring.x - shellSpring.x;
      const labelRelY = labelSpring.y - shellSpring.y;
      const iconRelX = iconSpring.x - shellSpring.x;
      const iconRelY = iconSpring.y - shellSpring.y;

      control.style.transform = `translate3d(${shellSpring.x.toFixed(2)}px, ${shellSpring.y.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`;
      label.style.transform = `translate3d(${labelRelX.toFixed(2)}px, ${labelRelY.toFixed(2)}px, 0)`;

      if (iconEl) {
        iconEl.style.transform = `translate3d(${iconRelX.toFixed(2)}px, ${iconRelY.toFixed(2)}px, 0) rotate(${currentIconAngle.toFixed(2)}deg)`;
      }

      if (isPrimary && shadowAmbient && shadowContact) {
        const pullDist = Math.hypot(shellSpring.x, shellSpring.y);
        const liftRatio = Math.min(1, pullDist / 16);
        const pressFactor = isPressed ? 0.65 : 1;

        const ambientX = shellSpring.x * 0.9;
        const ambientY = shellSpring.y * 0.9 + 10 + liftRatio * 5 * pressFactor;
        const ambientScaleX = (1 + liftRatio * 0.08) * (isPressed ? 0.92 : 1);
        const ambientScaleY = (1 + liftRatio * 0.1) * (isPressed ? 0.88 : 1);
        const ambientOpacity = Math.max(0.45, (1 - liftRatio * 0.18) * (isPressed ? 0.8 : 1));

        shadowAmbient.style.transform = `translate3d(${ambientX.toFixed(2)}px, ${ambientY.toFixed(2)}px, 0) scale(${ambientScaleX.toFixed(3)}, ${ambientScaleY.toFixed(3)})`;
        shadowAmbient.style.opacity = ambientOpacity.toFixed(3);

        const contactX = shellSpring.x * 0.96;
        const contactY = shellSpring.y * 0.96 + 13 + liftRatio * 3 * pressFactor - (isPressed ? 3 : 0);
        const contactScaleX = (1 - liftRatio * 0.06) * (isPressed ? 0.96 : 1);
        const contactScaleY = (1 - liftRatio * 0.08) * (isPressed ? 0.9 : 1);
        const contactOpacity = Math.max(0.4, (1 - liftRatio * 0.25) * (isPressed ? 1.15 : 1));

        shadowContact.style.transform = `translate3d(${contactX.toFixed(2)}px, ${contactY.toFixed(2)}px, 0) scale(${contactScaleX.toFixed(3)}, ${contactScaleY.toFixed(3)})`;
        shadowContact.style.opacity = Math.min(1, contactOpacity).toFixed(3);
      }

      const settled =
        !isLatched &&
        isSpringSettled(shellSpring) &&
        isSpringSettled(labelSpring) &&
        isSpringSettled(iconSpring) &&
        Math.abs(targetScale - currentScale) < 0.001 &&
        Math.abs(targetIconAngle - currentIconAngle) < 0.05;

      if (settled) {
        shellSpring.x = shellSpring.y = shellSpring.vx = shellSpring.vy = 0;
        labelSpring.x = labelSpring.y = labelSpring.vx = labelSpring.vy = 0;
        iconSpring.x = iconSpring.y = iconSpring.vx = iconSpring.vy = 0;
        currentScale = targetScale;
        currentIconAngle = 0;

        control.style.transform = `translate3d(0px, 0px, 0) scale(${currentScale.toFixed(4)})`;
        label.style.transform = 'translate3d(0px, 0px, 0)';
        if (iconEl) iconEl.style.transform = 'translate3d(0px, 0px, 0) rotate(0deg)';
        if (shadowAmbient) {
          shadowAmbient.style.transform = 'translate3d(0px, 10px, 0) scale(1, 1)';
          shadowAmbient.style.opacity = '1';
        }
        if (shadowContact) {
          shadowContact.style.transform = 'translate3d(0px, 13px, 0) scale(1, 1)';
          shadowContact.style.opacity = '1';
        }
        rafId = null;
      } else {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const wakeLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const releaseBond = () => {
      if (!isLatched && !isPressed) return;
      isLatched = false;
      shellSpring.tx = shellSpring.ty = 0;
      labelSpring.tx = labelSpring.ty = 0;
      iconSpring.tx = iconSpring.ty = 0;
      targetIconAngle = 0;
      if (!isPressed) targetScale = 1;
      if (sheen) sheen.style.opacity = '0';
      wakeLoop();
    };

    const updateTarget = (clientX: number, clientY: number) => {
      if (disabled || isCoarsePointer) return;
      const rect = anchor.getBoundingClientRect();
      const halfW = rect.width / 2;
      const halfH = rect.height / 2;
      const originX = rect.left + halfW;
      const originY = rect.top + halfH;

      const dx = clientX - originX;
      const dy = clientY - originY;

      const excessX = Math.max(0, Math.abs(dx) - halfW);
      const excessY = Math.max(0, Math.abs(dy) - halfH);
      const edgeDist = Math.hypot(excessX, excessY);

      if (!isLatched) {
        if (edgeDist <= capturePad) {
          isLatched = true;
        } else {
          return;
        }
      } else if (edgeDist > breakawayPad) {
        releaseBond();
        return;
      }

      const fieldX = halfW + breakawayPad;
      const fieldY = halfH + breakawayPad;
      const normX = Math.max(-1, Math.min(1, dx / fieldX));
      const normY = Math.max(-1, Math.min(1, dy / fieldY));
      const rawMag = Math.hypot(normX, normY);
      const easedMag = Math.pow(Math.min(1, rawMag), 0.88);

      const pullX = rawMag > 0.001 ? (normX / rawMag) * easedMag : 0;
      const pullY = rawMag > 0.001 ? (normY / rawMag) * easedMag : 0;

      shellSpring.tx = pullX * shellSpring.pullMaxX;
      shellSpring.ty = pullY * shellSpring.pullMaxY;
      labelSpring.tx = pullX * labelSpring.pullMaxX;
      labelSpring.ty = pullY * labelSpring.pullMaxY;
      iconSpring.tx = pullX * iconSpring.pullMaxX;
      iconSpring.ty = pullY * iconSpring.pullMaxY;

      if (!isPressed) {
        targetScale = 1 + easedMag * (isPrimary ? 0.025 : 0.015);
      }

      const rawAngleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
      targetIconAngle = Math.max(-10, Math.min(10, rawAngleDeg * 0.1)) * easedMag;

      updateSurfaceSheen(clientX, clientY);
      wakeLoop();
    };

    const handlePointerMove = (e: PointerEvent) => updateTarget(e.clientX, e.clientY);
    const handlePointerEnter = (e: PointerEvent) => {
      isHovered = true;
      if (!isCoarsePointer) updateSurfaceSheen(e.clientX, e.clientY);
    };
    const handlePointerLeave = () => {
      isHovered = false;
    };
    const handlePointerDown = () => {
      if (disabled) return;
      isPressed = true;
      targetScale = 0.965;
      wakeLoop();
    };
    const handlePointerUp = () => {
      if (!isPressed) return;
      isPressed = false;
      targetScale = isLatched ? (isPrimary ? 1.025 : 1.015) : 1;
      wakeLoop();
    };

    if (!isCoarsePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('mouseleave', releaseBond);
      window.addEventListener('blur', releaseBond);
    }
    control.addEventListener('pointerenter', handlePointerEnter);
    control.addEventListener('pointerleave', handlePointerLeave);
    control.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (!isCoarsePointer) {
        window.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('mouseleave', releaseBond);
        window.removeEventListener('blur', releaseBond);
      }
      control.removeEventListener('pointerenter', handlePointerEnter);
      control.removeEventListener('pointerleave', handlePointerLeave);
      control.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [disabled, isPrimary]);

  const innerContent = (
    <>
      {/* Clipped cursor-reactive 2.5D specular sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
      >
        <span
          ref={sheenRef}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        />
      </span>

      <span className="relative z-10 inline-flex items-center justify-center gap-2 pointer-events-none">
        {icon && iconPosition === 'left' && (
          <span
            ref={iconRef}
            className="inline-flex items-center justify-center will-change-transform"
          >
            {icon}
          </span>
        )}
        <span ref={labelRef} className="inline-block will-change-transform">
          {children}
        </span>
        {icon && iconPosition === 'right' && (
          <span
            ref={iconRef}
            className="inline-flex items-center justify-center will-change-transform"
          >
            {icon}
          </span>
        )}
      </span>
    </>
  );

  const sharedClasses = `relative inline-flex items-center justify-center select-none will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] focus-visible:ring-offset-2 ${
    fullWidth ? 'w-full' : ''
  } ${className}`;

  return (
    <div
      ref={anchorRef}
      className={`relative ${fullWidth ? 'flex w-full' : 'inline-flex'} items-center justify-center select-none ${anchorClassName}`}
    >
      {/* Dual 2.5D floor shadows (primary variant only) */}
      {isPrimary && (
        <>
          <div
            ref={ambientShadowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 h-[80%] rounded-full bg-[#064E3B]/20 blur-[14px] translate-y-[10px] will-change-transform"
          />
          <div
            ref={contactShadowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 h-[55%] rounded-full bg-[#064E3B]/25 blur-[6px] translate-y-[13px] will-change-transform"
          />
        </>
      )}

      {href ? (
        <a
          ref={controlRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          title={title}
          onClick={onClick}
          className={sharedClasses}
        >
          {innerContent}
        </a>
      ) : (
        <button
          ref={controlRef as React.RefObject<HTMLButtonElement>}
          type={type}
          disabled={disabled}
          title={title}
          onClick={onClick}
          className={sharedClasses}
        >
          {innerContent}
        </button>
      )}
    </div>
  );
};

export default MagneticButton;
