import React, { useEffect, useRef, useState } from 'react';
import { useAccess, ColorBlindPalette } from '../context/AccessibilityContext';

/**
 * Large resizable scrollbar (Sonja's SOP, 2026-12-12; reference:
 * Deviant Pink Scrollbars v2.6). Default on, user can turn it off and
 * resize it in the Sensory Suite. Reserves a gutter so the strip never
 * covers text or controls. Drag runs at half native speed (readable).
 */
const THUMB_COLORS: Record<ColorBlindPalette, string> = {
  none: '#d6336c',
  deuteranomaly: '#0072b2',
  protanomaly: '#e69f00',
  deuteranopia: '#0072b2',
  protanopia: '#e69f00',
  tritanomaly: '#d6336c',
  tritanopia: '#d55e00',
  achromatopsia: '#e8e8e8',
};

const SPEED = 0.5;

export default function LargeScrollbar() {
  const { largeScrollbar, scrollbarWidth, colorBlindPalette } = useAccess();
  const [visible, setVisible] = useState(false);
  const [thumb, setThumb] = useState({ top: 0, height: 56 });
  const drag = useRef<{ startY: number; startTop: number; ratio: number } | null>(null);
  const arrow = Math.max(40, scrollbarWidth);

  useEffect(() => {
    if (!largeScrollbar) {
      setVisible(false);
      return;
    }
    const doc = document.scrollingElement || document.documentElement;
    const prevPad = document.body.style.paddingRight;
    const prevBox = document.body.style.boxSizing;
    const style = document.createElement('style');
    style.textContent =
      'html{scrollbar-width:none}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none;width:0;height:0}';
    document.head.appendChild(style);
    document.body.style.boxSizing = 'border-box';
    document.body.style.paddingRight = `${scrollbarWidth + 4}px`;

    const sync = () => {
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setVisible(false);
        return;
      }
      const trackH = window.innerHeight - 2 * arrow;
      const thumbH = Math.min(trackH, Math.max(56, (trackH * doc.clientHeight) / doc.scrollHeight));
      const frac = Math.min(1, Math.max(0, doc.scrollTop / max));
      setThumb({ top: arrow + frac * (trackH - thumbH), height: thumbH });
      setVisible(true);
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    const iv = window.setInterval(sync, 1000);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      window.clearInterval(iv);
      style.remove();
      document.body.style.paddingRight = prevPad;
      document.body.style.boxSizing = prevBox;
    };
  }, [largeScrollbar, scrollbarWidth, arrow]);

  if (!largeScrollbar || !visible) return null;

  const doc = () => document.scrollingElement || document.documentElement;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    const d = doc();
    if (e.clientY < arrow) {
      d.scrollTop -= 120;
      return;
    }
    if (e.clientY > window.innerHeight - arrow) {
      d.scrollTop += 120;
      return;
    }
    const max = Math.max(0, d.scrollHeight - d.clientHeight);
    const trackH = window.innerHeight - 2 * arrow;
    drag.current = {
      startY: e.clientY,
      startTop: d.scrollTop,
      ratio: (SPEED * max) / Math.max(1, trackH - thumb.height),
    };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    e.preventDefault();
    const y = Math.min(window.innerHeight, Math.max(0, e.clientY));
    doc().scrollTop = drag.current.startTop + (y - drag.current.startY) * drag.current.ratio;
  };
  const end = () => {
    drag.current = null;
  };

  const arrowStyle = (top: boolean): React.CSSProperties => ({
    position: 'absolute',
    left: 0,
    width: scrollbarWidth,
    height: arrow,
    ...(top ? { top: 0 } : { bottom: 0 }),
    background: '#2a2a2a',
    color: '#fff',
    fontSize: 24,
    lineHeight: `${arrow}px`,
    textAlign: 'center',
  });

  return (
    <div
      role="scrollbar"
      aria-label="Page scrollbar"
      aria-orientation="vertical"
      data-no-cover="scrollbar-gutter-reserved"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: scrollbarWidth,
        height: '100%',
        zIndex: 2147483000,
        background: '#1a1a1a',
        touchAction: 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 4,
          width: scrollbarWidth - 8,
          top: thumb.top,
          height: thumb.height,
          background: THUMB_COLORS[colorBlindPalette],
          border: colorBlindPalette === 'achromatopsia' ? '2px solid #111' : undefined,
          borderRadius: 10,
          minHeight: 56,
        }}
      />
      <div style={arrowStyle(true)} aria-hidden="true">▲</div>
      <div style={arrowStyle(false)} aria-hidden="true">▼</div>
    </div>
  );
}
