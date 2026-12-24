import React from 'react';

type LightColor = 'R' | 'G' | 'W' | 'Y';

interface LightDot {
  x: number;
  y: number;
  c: LightColor;
  flash?: boolean;
}

interface NightSpec {
  wide?: boolean;
  lights: LightDot[];
  flashLabel?: 'single' | 'plural';
  flashLabelPos?: { x: number; y: number };
}

const LIGHT_HEX: Record<LightColor, { fill: string; glow: string; stroke: string }> = {
  R: { fill: '#EF4444', glow: 'rgba(239,68,68,0.55)', stroke: '#FCA5A5' },
  G: { fill: '#22C55E', glow: 'rgba(34,197,94,0.55)', stroke: '#86EFAC' },
  W: { fill: '#F8FAFC', glow: 'rgba(248,250,252,0.5)', stroke: '#CBD5E1' },
  Y: { fill: '#FACC15', glow: 'rgba(250,204,21,0.55)', stroke: '#FEF08A' },
};

export const NIGHT_LIGHT_SPECS: Record<number, NightSpec> = {
  1: { lights: [{ x: 30, y: 50, c: 'G' }, { x: 70, y: 50, c: 'R' }] },
  2: { lights: [{ x: 50, y: 12, c: 'W' }, { x: 50, y: 26, c: 'W' }, { x: 50, y: 40, c: 'R' }, { x: 50, y: 54, c: 'R' }, { x: 50, y: 68, c: 'R' }, { x: 18, y: 84, c: 'G' }, { x: 82, y: 84, c: 'R' }] },
  3: { lights: [{ x: 50, y: 12, c: 'R' }, { x: 50, y: 28, c: 'W' }, { x: 50, y: 44, c: 'R' }, { x: 50, y: 82, c: 'W' }, { x: 18, y: 52, c: 'G' }, { x: 18, y: 68, c: 'G' }, { x: 82, y: 52, c: 'R' }, { x: 82, y: 68, c: 'R' }] },
  4: { lights: [{ x: 50, y: 16, c: 'R' }, { x: 50, y: 34, c: 'W' }, { x: 68, y: 52, c: 'W' }, { x: 50, y: 82, c: 'W' }] },
  5: { lights: [{ x: 50, y: 14, c: 'W' }, { x: 22, y: 44, c: 'G' }, { x: 78, y: 44, c: 'R' }, { x: 50, y: 80, c: 'W' }] },
  6: { lights: [{ x: 18, y: 22, c: 'W' }, { x: 18, y: 40, c: 'W' }, { x: 38, y: 80, c: 'R' }, { x: 82, y: 80, c: 'R' }] },
  7: { lights: [{ x: 76, y: 26, c: 'R' }, { x: 76, y: 42, c: 'R' }, { x: 30, y: 76, c: 'W' }] },
  8: { lights: [{ x: 50, y: 16, c: 'R' }, { x: 50, y: 34, c: 'W' }, { x: 20, y: 68, c: 'G' }, { x: 80, y: 68, c: 'R' }] },
  9: { lights: [{ x: 50, y: 14, c: 'G' }, { x: 36, y: 28, c: 'G' }, { x: 64, y: 28, c: 'G' }, { x: 50, y: 46, c: 'W' }, { x: 18, y: 82, c: 'G' }, { x: 82, y: 82, c: 'R' }] },
  10: { lights: [{ x: 50, y: 16, c: 'W' }, { x: 50, y: 34, c: 'R' }, { x: 22, y: 66, c: 'G' }, { x: 78, y: 66, c: 'R' }] },
  11: { wide: true, lights: [{ x: 16, y: 18, c: 'W' }, { x: 16, y: 36, c: 'W' }, { x: 36, y: 20, c: 'R' }, { x: 36, y: 38, c: 'W' }, { x: 36, y: 56, c: 'R' }, { x: 66, y: 14, c: 'W' }, { x: 54, y: 82, c: 'R' }, { x: 180, y: 82, c: 'R' }] },
  12: { lights: [{ x: 18, y: 44, c: 'W' }, { x: 84, y: 18, c: 'W' }, { x: 58, y: 76, c: 'R' }] },
  13: { lights: [{ x: 50, y: 72, c: 'R' }] },
  14: { lights: [{ x: 56, y: 16, c: 'R' }, { x: 56, y: 32, c: 'G' }, { x: 22, y: 74, c: 'G' }] },
  15: { lights: [{ x: 50, y: 24, c: 'W' }, { x: 32, y: 66, c: 'G' }, { x: 68, y: 66, c: 'R' }] },
  16: { lights: [{ x: 50, y: 14, c: 'W' }, { x: 50, y: 32, c: 'Y', flash: true }, { x: 18, y: 78, c: 'G' }, { x: 82, y: 78, c: 'R' }], flashLabel: 'single', flashLabelPos: { x: 76, y: 34 } },
  17: { lights: [{ x: 30, y: 36, c: 'Y' }, { x: 30, y: 56, c: 'W' }, { x: 72, y: 82, c: 'W' }] },
  18: { lights: [{ x: 36, y: 18, c: 'W' }, { x: 36, y: 42, c: 'Y', flash: true }, { x: 36, y: 78, c: 'W' }], flashLabel: 'single', flashLabelPos: { x: 70, y: 44 } },
  19: { lights: [{ x: 16, y: 20, c: 'W' }, { x: 80, y: 34, c: 'G' }, { x: 80, y: 52, c: 'W' }, { x: 56, y: 78, c: 'G' }] },
  20: { lights: [{ x: 50, y: 18, c: 'R' }, { x: 50, y: 34, c: 'R' }, { x: 50, y: 80, c: 'W' }] },
  21: { lights: [{ x: 50, y: 18, c: 'W' }, { x: 50, y: 34, c: 'R' }, { x: 50, y: 80, c: 'W' }] },
  22: { lights: [{ x: 18, y: 30, c: 'W' }, { x: 82, y: 16, c: 'W' }, { x: 50, y: 42, c: 'R' }, { x: 50, y: 58, c: 'W' }, { x: 50, y: 74, c: 'R' }, { x: 66, y: 86, c: 'R' }] },
  23: { lights: [{ x: 50, y: 12, c: 'R' }, { x: 50, y: 28, c: 'W' }, { x: 50, y: 44, c: 'R' }, { x: 50, y: 62, c: 'Y' }, { x: 50, y: 80, c: 'W' }, { x: 82, y: 84, c: 'W' }] },
  24: { lights: [{ x: 26, y: 22, c: 'R' }, { x: 26, y: 38, c: 'G' }, { x: 74, y: 76, c: 'R' }] },
  25: { lights: [{ x: 16, y: 14, c: 'W' }, { x: 84, y: 22, c: 'W' }, { x: 38, y: 30, c: 'R' }, { x: 38, y: 46, c: 'R' }, { x: 38, y: 62, c: 'R' }, { x: 38, y: 84, c: 'G' }] },
  26: { lights: [{ x: 50, y: 16, c: 'R' }, { x: 50, y: 32, c: 'W' }, { x: 50, y: 48, c: 'R' }, { x: 18, y: 66, c: 'G' }, { x: 18, y: 84, c: 'G' }, { x: 82, y: 66, c: 'R' }, { x: 82, y: 84, c: 'R' }] },
  27: { lights: [{ x: 50, y: 74, c: 'W' }] },
  28: { lights: [{ x: 50, y: 20, c: 'W' }, { x: 50, y: 36, c: 'W' }, { x: 50, y: 52, c: 'W' }, { x: 18, y: 82, c: 'G' }, { x: 82, y: 82, c: 'R' }] },
  29: { lights: [{ x: 72, y: 14, c: 'G' }, { x: 72, y: 32, c: 'W' }, { x: 44, y: 44, c: 'W' }, { x: 44, y: 62, c: 'W' }, { x: 72, y: 82, c: 'W' }] },
  30: { lights: [{ x: 26, y: 22, c: 'W' }, { x: 58, y: 64, c: 'R' }] },
  31: { lights: [{ x: 62, y: 14, c: 'G' }, { x: 58, y: 30, c: 'G' }, { x: 68, y: 30, c: 'G' }, { x: 62, y: 46, c: 'W' }, { x: 24, y: 82, c: 'G' }] },
  32: { lights: [{ x: 50, y: 16, c: 'G' }, { x: 34, y: 32, c: 'G' }, { x: 66, y: 32, c: 'G' }, { x: 50, y: 66, c: 'W' }] },
  33: { lights: [{ x: 34, y: 16, c: 'R' }, { x: 34, y: 32, c: 'R' }, { x: 68, y: 66, c: 'R' }] },
  34: { lights: [{ x: 50, y: 16, c: 'W' }, { x: 50, y: 34, c: 'R' }, { x: 22, y: 74, c: 'G' }] },
  35: { lights: [{ x: 50, y: 14, c: 'W' }, { x: 50, y: 30, c: 'R' }, { x: 50, y: 46, c: 'W' }, { x: 50, y: 62, c: 'R' }, { x: 20, y: 82, c: 'G' }, { x: 80, y: 82, c: 'R' }] },
  36: { lights: [{ x: 50, y: 18, c: 'W' }, { x: 50, y: 36, c: 'W' }, { x: 20, y: 80, c: 'G' }, { x: 80, y: 80, c: 'R' }] },
  37: { lights: [{ x: 50, y: 16, c: 'R' }, { x: 50, y: 32, c: 'G' }, { x: 50, y: 78, c: 'W' }] },
  38: { lights: [{ x: 50, y: 14, c: 'R' }, { x: 50, y: 30, c: 'R' }, { x: 50, y: 46, c: 'R' }, { x: 50, y: 82, c: 'W' }] },
  39: { lights: [{ x: 50, y: 24, c: 'R' }, { x: 50, y: 42, c: 'R' }, { x: 82, y: 38, c: 'W' }, { x: 18, y: 66, c: 'W' }] },
  40: { lights: [{ x: 72, y: 14, c: 'W' }, { x: 72, y: 32, c: 'Y', flash: true }, { x: 26, y: 74, c: 'G' }], flashLabel: 'single', flashLabelPos: { x: 38, y: 34 } },
  41: { lights: [{ x: 20, y: 24, c: 'W' }, { x: 36, y: 38, c: 'G' }, { x: 82, y: 64, c: 'W' }] },
  42: { lights: [{ x: 50, y: 16, c: 'R' }, { x: 50, y: 32, c: 'W' }, { x: 50, y: 48, c: 'R' }, { x: 50, y: 82, c: 'W' }] },
  43: { lights: [{ x: 70, y: 22, c: 'W' }, { x: 26, y: 74, c: 'G' }] },
  44: { lights: [{ x: 82, y: 16, c: 'W' }, { x: 18, y: 36, c: 'G' }, { x: 18, y: 54, c: 'W' }, { x: 50, y: 78, c: 'R' }] },
  45: { lights: [{ x: 56, y: 18, c: 'R' }, { x: 56, y: 34, c: 'R' }, { x: 24, y: 74, c: 'G' }] },
  46: { lights: [{ x: 26, y: 18, c: 'W' }, { x: 26, y: 36, c: 'R' }, { x: 62, y: 72, c: 'R' }] },
  47: { lights: [{ x: 28, y: 22, c: 'R' }, { x: 28, y: 38, c: 'W' }, { x: 28, y: 54, c: 'R' }, { x: 50, y: 12, c: 'W' }, { x: 50, y: 26, c: 'W' }, { x: 50, y: 40, c: 'W' }, { x: 50, y: 54, c: 'W' }, { x: 16, y: 84, c: 'G' }, { x: 84, y: 84, c: 'R' }] },
  48: { lights: [{ x: 50, y: 70, c: 'G' }] },
  49: { lights: [{ x: 20, y: 30, c: 'W' }, { x: 84, y: 16, c: 'W' }, { x: 42, y: 20, c: 'R' }, { x: 42, y: 36, c: 'R' }, { x: 42, y: 52, c: 'R' }, { x: 42, y: 80, c: 'R' }] },
  50: { lights: [{ x: 50, y: 12, c: 'W' }, { x: 50, y: 28, c: 'R' }, { x: 50, y: 44, c: 'W' }, { x: 50, y: 60, c: 'R' }, { x: 30, y: 66, c: 'R' }, { x: 30, y: 80, c: 'R' }, { x: 70, y: 66, c: 'G' }, { x: 70, y: 80, c: 'G' }, { x: 14, y: 90, c: 'G' }, { x: 86, y: 90, c: 'R' }] },
  51: { lights: [{ x: 60, y: 22, c: 'R' }, { x: 60, y: 40, c: 'W' }, { x: 22, y: 74, c: 'G' }] },
  52: { lights: [{ x: 16, y: 44, c: 'W' }, { x: 84, y: 18, c: 'W' }, { x: 70, y: 38, c: 'R' }] },
  53: { wide: true, lights: [{ x: 120, y: 16, c: 'W' }, { x: 180, y: 26, c: 'W' }, { x: 180, y: 44, c: 'W' }, { x: 50, y: 76, c: 'G' }, { x: 162, y: 76, c: 'G' }] },
  54: { lights: [{ x: 68, y: 14, c: 'W' }, { x: 68, y: 30, c: 'R' }, { x: 68, y: 46, c: 'W' }, { x: 68, y: 62, c: 'R' }, { x: 38, y: 42, c: 'R' }, { x: 38, y: 58, c: 'R' }, { x: 16, y: 84, c: 'G' }] },
  55: { lights: [{ x: 34, y: 16, c: 'R' }, { x: 34, y: 34, c: 'W' }, { x: 68, y: 72, c: 'R' }] },
  56: { lights: [{ x: 26, y: 14, c: 'G' }, { x: 26, y: 30, c: 'G' }, { x: 36, y: 30, c: 'G' }, { x: 26, y: 46, c: 'W' }, { x: 64, y: 74, c: 'R' }] },
  57: { lights: [{ x: 20, y: 14, c: 'W' }, { x: 20, y: 32, c: 'R' }, { x: 48, y: 50, c: 'R' }, { x: 48, y: 66, c: 'R' }, { x: 78, y: 82, c: 'R' }] },
  58: { lights: [{ x: 50, y: 14, c: 'R' }, { x: 50, y: 30, c: 'G' }, { x: 20, y: 76, c: 'G' }, { x: 80, y: 76, c: 'R' }] },
  59: { wide: true, lights: [{ x: 118, y: 16, c: 'W' }, { x: 160, y: 34, c: 'R' }, { x: 160, y: 50, c: 'W' }, { x: 160, y: 66, c: 'R' }, { x: 184, y: 26, c: 'W' }, { x: 184, y: 42, c: 'W' }, { x: 46, y: 78, c: 'G' }, { x: 150, y: 78, c: 'G' }] },
  60: { wide: true, lights: [{ x: 16, y: 22, c: 'W' }, { x: 16, y: 38, c: 'W' }, { x: 16, y: 54, c: 'W' }, { x: 54, y: 14, c: 'W' }, { x: 30, y: 80, c: 'R' }, { x: 134, y: 80, c: 'R' }] },
  61: { lights: [{ x: 18, y: 74, c: 'W' }, { x: 82, y: 30, c: 'W' }] },
  62: { lights: [{ x: 20, y: 20, c: 'W' }, { x: 20, y: 42, c: 'Y', flash: true }, { x: 60, y: 78, c: 'R' }], flashLabel: 'single', flashLabelPos: { x: 56, y: 44 } },
  63: { wide: true, lights: [{ x: 44, y: 18, c: 'W' }, { x: 44, y: 36, c: 'W' }, { x: 18, y: 74, c: 'G' }, { x: 66, y: 74, c: 'R' }, { x: 112, y: 82, c: 'G' }, { x: 180, y: 82, c: 'R' }] },
  64: { lights: [{ x: 50, y: 16, c: 'G' }, { x: 50, y: 34, c: 'W' }, { x: 18, y: 74, c: 'G' }, { x: 82, y: 74, c: 'R' }] },
  65: { lights: [{ x: 24, y: 14, c: 'W' }, { x: 24, y: 30, c: 'R' }, { x: 24, y: 46, c: 'W' }, { x: 24, y: 62, c: 'R' }, { x: 56, y: 50, c: 'G' }, { x: 56, y: 66, c: 'G' }, { x: 84, y: 84, c: 'R' }] },
  66: { lights: [{ x: 50, y: 18, c: 'R' }, { x: 50, y: 36, c: 'R' }, { x: 22, y: 74, c: 'G' }, { x: 78, y: 74, c: 'R' }] },
  67: { lights: [{ x: 16, y: 12, c: 'W' }, { x: 84, y: 24, c: 'W' }, { x: 50, y: 32, c: 'R' }, { x: 50, y: 48, c: 'W' }, { x: 50, y: 64, c: 'R' }, { x: 50, y: 84, c: 'G' }] },
  68: { lights: [{ x: 50, y: 14, c: 'G' }, { x: 62, y: 28, c: 'G' }, { x: 50, y: 46, c: 'W' }, { x: 18, y: 78, c: 'G' }, { x: 82, y: 78, c: 'R' }] },
  69: { lights: [{ x: 20, y: 22, c: 'W' }, { x: 20, y: 76, c: 'G' }, { x: 82, y: 76, c: 'W' }] },
  70: { lights: [{ x: 50, y: 20, c: 'R' }, { x: 50, y: 46, c: 'W' }, { x: 50, y: 72, c: 'R' }] },
  71: { lights: [{ x: 22, y: 44, c: 'R', flash: true }, { x: 78, y: 44, c: 'G', flash: true }], flashLabel: 'plural', flashLabelPos: { x: 50, y: 78 } },
  72: { wide: true, lights: [{ x: 114, y: 14, c: 'W' }, { x: 164, y: 22, c: 'W' }, { x: 164, y: 38, c: 'W' }, { x: 164, y: 54, c: 'W' }, { x: 34, y: 80, c: 'G' }, { x: 150, y: 80, c: 'G' }] },
  73: { lights: [{ x: 50, y: 24, c: 'W' }, { x: 50, y: 54, c: 'G' }] },
  74: { lights: [{ x: 22, y: 44, c: 'G', flash: true }, { x: 78, y: 44, c: 'R', flash: true }], flashLabel: 'plural', flashLabelPos: { x: 50, y: 78 } },
};

export const SOUND_SIGNAL_SPECS: Record<number, Array<'short' | 'long' | 'continuous'>> = {
  111: ['short'],
  112: ['long'],
  113: ['short', 'short', 'short'],
  114: ['short', 'short'],
  115: ['short', 'short', 'short', 'short', 'short'],
  116: ['long', 'long', 'short', 'short'],
  117: ['long', 'short', 'long', 'short'],
  118: ['long', 'long'],
  119: ['continuous'],
  120: ['long', 'short', 'short', 'short'],
  121: ['long', 'long', 'short'],
  122: ['long', 'short', 'short'],
  123: ['long', 'short', 'long'],
  124: ['long', 'long', 'long'],
  125: ['short', 'long', 'long'],
  126: ['short', 'long'],
};

function renderDayShape(num: number): React.ReactNode {
  const diamond = (cx: number, cy: number, rx = 9, ry = 14) => (
    <polygon
      points={`${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`}
      fill="#0f172a"
    />
  );
  const ball = (cx: number, cy: number, r = 8) => <circle cx={cx} cy={cy} r={r} fill="#0f172a" />;
  const mast = (x: number, y1 = 10, y2 = 90) => (
    <line x1={x} y1={y1} x2={x} y2={y2} stroke="#0f172a" strokeWidth="2.2" />
  );

  switch (num) {
    case 75:
      return (
        <>
          {mast(50, 14, 88)}
          <rect x="40" y="26" width="20" height="46" rx="4" fill="#0f172a" />
          <ellipse cx="50" cy="26" rx="10" ry="4" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
          <ellipse cx="50" cy="72" rx="10" ry="4" fill="#0f172a" />
        </>
      );
    case 76:
      return (
        <>
          {mast(50, 12, 86)}
          <line x1="28" y1="38" x2="72" y2="54" stroke="#0f172a" strokeWidth="2" />
          {ball(50, 20, 8)}
          {ball(30, 38, 8)}
          {ball(70, 54, 8)}
        </>
      );
    case 77:
      return (
        <>
          {mast(50, 16, 84)}
          {ball(50, 44, 10)}
        </>
      );
    case 78:
      return (
        <>
          {mast(58, 12, 88)}
          {ball(58, 22, 8)}
          {diamond(58, 50, 10, 14)}
          {ball(58, 78, 8)}
          {diamond(28, 50, 10, 14)}
        </>
      );
    case 79:
      return (
        <>
          {mast(50, 12, 88)}
          {ball(50, 22, 8)}
          {diamond(50, 50, 10, 14)}
          {ball(50, 78, 8)}
        </>
      );
    case 80:
      return (
        <>
          {mast(50, 14, 72)}
          {ball(50, 28, 9)}
          {ball(50, 54, 9)}
        </>
      );
    case 81:
      return (
        <>
          {mast(50, 10, 90)}
          {ball(50, 24, 8.5)}
          {ball(50, 50, 8.5)}
          {ball(50, 76, 8.5)}
        </>
      );
    case 82:
      return <polygon points="36,34 64,34 50,68" fill="#0f172a" />;
    case 83:
      return (
        <>
          {mast(42, 16, 86)}
          <rect x="42" y="20" width="34" height="24" fill="#0f172a" />
          {ball(42, 62, 9)}
        </>
      );
    case 84:
      return (
        <>
          <polygon points="36,24 64,24 50,50" fill="#0f172a" />
          <polygon points="50,50 36,76 64,76" fill="#0f172a" />
        </>
      );
    case 85:
      return <polygon points="50,32 36,68 64,68" fill="#0f172a" />;
    case 86:
      return diamond(50, 50, 13, 20);
    case 87:
      return (
        <>
          {mast(50, 10, 90)}
          {ball(50, 20, 7.5)}
          {diamond(50, 50, 9, 13)}
          {ball(50, 80, 7.5)}
          {mast(22, 24, 80)}
          {ball(22, 42, 7.5)}
          {ball(22, 66, 7.5)}
          {mast(78, 22, 82)}
          {diamond(78, 38, 8.5, 12)}
          {diamond(78, 66, 8.5, 12)}
        </>
      );
    case 88:
      return (
        <>
          {mast(60, 10, 90)}
          {ball(60, 20, 7.5)}
          {diamond(60, 50, 9, 13)}
          {ball(60, 80, 7.5)}
          {mast(34, 22, 82)}
          {diamond(34, 38, 8.5, 12)}
          {diamond(34, 66, 8.5, 12)}
        </>
      );
    case 89:
      return (
        <>
          {mast(60, 10, 90)}
          {ball(60, 20, 7.5)}
          {diamond(60, 50, 9, 13)}
          {ball(60, 80, 7.5)}
          {mast(34, 26, 80)}
          {ball(34, 42, 7.5)}
          {ball(34, 66, 7.5)}
        </>
      );
    case 90:
      return (
        <>
          {mast(40, 10, 90)}
          {ball(40, 20, 7.5)}
          {diamond(40, 50, 9, 13)}
          {ball(40, 80, 7.5)}
          {mast(66, 26, 80)}
          {ball(66, 42, 7.5)}
          {ball(66, 66, 7.5)}
        </>
      );
    default:
      return null;
  }
}

function renderFlag(num: number): React.ReactNode {
  // Flag area: x=24..84 (w=60), y=20..62 (h=42), pole at x=24, y=18..86
  const pole = <line x1="24" y1="18" x2="24" y2="86" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />;
  const x = 25;
  const y = 20;
  const w = 58;
  const h = 42;

  let content: React.ReactNode = null;
  switch (num) {
    case 91: // U - 2x2 red/white
      content = (
        <>
          <rect x={x} y={y} width={w / 2} height={h / 2} fill="#DC2626" />
          <rect x={x + w / 2} y={y} width={w / 2} height={h / 2} fill="#FFFFFF" />
          <rect x={x} y={y + h / 2} width={w / 2} height={h / 2} fill="#FFFFFF" />
          <rect x={x + w / 2} y={y + h / 2} width={w / 2} height={h / 2} fill="#DC2626" />
        </>
      );
      break;
    case 92: { // N - 4x4 blue/white checker
      const cw = w / 4;
      const ch = h / 4;
      const cells: React.ReactNode[] = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          cells.push(
            <rect
              key={`${r}-${c}`}
              x={x + c * cw}
              y={y + r * ch}
              width={cw + 0.3}
              height={ch + 0.3}
              fill={(r + c) % 2 === 0 ? '#1D4ED8' : '#FFFFFF'}
            />
          );
        }
      }
      content = <>{cells}</>;
      break;
    }
    case 93: { // C - 5 horizontal stripes B-W-R-W-B
      const sh = h / 5;
      const cols = ['#1D4ED8', '#FFFFFF', '#DC2626', '#FFFFFF', '#1D4ED8'];
      content = (
        <>
          {cols.map((col, idx) => (
            <rect key={idx} x={x} y={y + idx * sh} width={w} height={sh + 0.3} fill={col} />
          ))}
        </>
      );
      break;
    }
    case 94: // T - 3 vertical R-W-B
      content = (
        <>
          <rect x={x} y={y} width={w / 3} height={h} fill="#DC2626" />
          <rect x={x + w / 3} y={y} width={w / 3} height={h} fill="#FFFFFF" />
          <rect x={x + (2 * w) / 3} y={y} width={w / 3} height={h} fill="#1D4ED8" />
        </>
      );
      break;
    case 95: // B - Red swallowtail
      content = (
        <polygon
          points={`${x},${y} ${x + w},${y} ${x + w - 16},${y + h / 2} ${x + w},${y + h} ${x},${y + h}`}
          fill="#DC2626"
        />
      );
      break;
    case 96: // S - White with centered blue square
      content = (
        <>
          <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" />
          <rect x={x + w * 0.33} y={y + h * 0.28} width={w * 0.34} height={h * 0.44} fill="#1D4ED8" />
        </>
      );
      break;
    case 97: { // G - 6 vertical yellow/blue
      const sw = w / 6;
      content = (
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={x + i * sw} y={y} width={sw + 0.3} height={h} fill={i % 2 === 0 ? '#FACC15' : '#1D4ED8'} />
          ))}
        </>
      );
      break;
    }
    case 98: // A - White hoist, blue swallowtail fly
      content = (
        <>
          <rect x={x} y={y} width={w / 2} height={h} fill="#FFFFFF" />
          <polygon
            points={`${x + w / 2},${y} ${x + w},${y} ${x + w - 16},${y + h / 2} ${x + w},${y + h} ${x + w / 2},${y + h}`}
            fill="#1D4ED8"
          />
        </>
      );
      break;
    case 99: // K - Yellow hoist, blue fly
      content = (
        <>
          <rect x={x} y={y} width={w / 2} height={h} fill="#FACC15" />
          <rect x={x + w / 2} y={y} width={w / 2} height={h} fill="#1D4ED8" />
        </>
      );
      break;
    case 100: // H - White hoist, red fly
      content = (
        <>
          <rect x={x} y={y} width={w / 2} height={h} fill="#FFFFFF" />
          <rect x={x + w / 2} y={y} width={w / 2} height={h} fill="#DC2626" />
        </>
      );
      break;
    case 101: // L - 2x2 yellow/blue
      content = (
        <>
          <rect x={x} y={y} width={w / 2} height={h / 2} fill="#FACC15" />
          <rect x={x + w / 2} y={y} width={w / 2} height={h / 2} fill="#1D4ED8" />
          <rect x={x} y={y + h / 2} width={w / 2} height={h / 2} fill="#1D4ED8" />
          <rect x={x + w / 2} y={y + h / 2} width={w / 2} height={h / 2} fill="#FACC15" />
        </>
      );
      break;
    case 102: // D - Horizontal yellow-blue-yellow
      content = (
        <>
          <rect x={x} y={y} width={w} height={h * 0.25} fill="#FACC15" />
          <rect x={x} y={y + h * 0.25} width={w} height={h * 0.5} fill="#1D4ED8" />
          <rect x={x} y={y + h * 0.75} width={w} height={h * 0.25} fill="#FACC15" />
        </>
      );
      break;
    case 103: // I - Yellow with blue/black circle
      content = (
        <>
          <rect x={x} y={y} width={w} height={h} fill="#FACC15" />
          <circle cx={x + w / 2} cy={y + h / 2} r={10} fill="#1D4ED8" />
        </>
      );
      break;
    case 104: // O - Diagonal yellow bottom-left / red top-right
      content = (
        <>
          <polygon points={`${x},${y} ${x + w},${y} ${x + w},${y + h}`} fill="#DC2626" />
          <polygon points={`${x},${y} ${x},${y + h} ${x + w},${y + h}`} fill="#FACC15" />
        </>
      );
      break;
    case 105: // E - Horizontal blue top, red bottom
      content = (
        <>
          <rect x={x} y={y} width={w} height={h / 2} fill="#1D4ED8" />
          <rect x={x} y={y + h / 2} width={w} height={h / 2} fill="#DC2626" />
        </>
      );
      break;
    case 106: // Q - Solid yellow
      content = <rect x={x} y={y} width={w} height={h} fill="#FACC15" />;
      break;
    case 107: // X - White with blue cross
      content = (
        <>
          <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" />
          <rect x={x + w * 0.42} y={y} width={w * 0.16} height={h} fill="#1D4ED8" />
          <rect x={x} y={y + h * 0.38} width={w} height={h * 0.24} fill="#1D4ED8" />
        </>
      );
      break;
    case 108: // P - Blue with centered white square
      content = (
        <>
          <rect x={x} y={y} width={w} height={h} fill="#1D4ED8" />
          <rect x={x + w * 0.33} y={y + h * 0.28} width={w * 0.34} height={h * 0.44} fill="#FFFFFF" />
        </>
      );
      break;
    case 109: // F - White with red diamond
      content = (
        <>
          <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" />
          <polygon
            points={`${x + w / 2},${y + 3} ${x + w - 4},${y + h / 2} ${x + w / 2},${y + h - 3} ${x + 4},${y + h / 2}`}
            fill="#DC2626"
          />
        </>
      );
      break;
    case 110: // V - White with red X
      content = (
        <>
          <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" />
          <line x1={x + 2} y1={y + 2} x2={x + w - 2} y2={y + h - 2} stroke="#DC2626" strokeWidth="6" />
          <line x1={x + w - 2} y1={y + 2} x2={x + 2} y2={y + h - 2} stroke="#DC2626" strokeWidth="6" />
        </>
      );
      break;
  }

  return (
    <>
      {content}
      {num !== 95 && num !== 98 && (
        <rect x={x} y={y} width={w} height={h} fill="none" stroke="#334155" strokeWidth="1" />
      )}
      {pole}
    </>
  );
}

function renderSoundSignal(num: number): React.ReactNode {
  const tokens = SOUND_SIGNAL_SPECS[num] ?? [];
  const itemWidths = tokens.map((t) => (t === 'continuous' ? 110 : t === 'long' ? 24 : 9));
  const gap = 8;
  const totalW = itemWidths.reduce((acc, w) => acc + w, 0) + Math.max(0, tokens.length - 1) * gap;
  let curX = (150 - totalW) / 2;

  return (
    <g>
      {tokens.map((t, idx) => {
        const w = itemWidths[idx];
        const el =
          t === 'short' ? (
            <circle key={idx} cx={curX + w / 2} cy={46} r={5} fill="#0f172a" />
          ) : (
            <rect key={idx} x={curX} y={42} width={w} height={8} rx={2} fill="#0f172a" />
          );
        curX += w + gap;
        return el;
      })}
      <text x="75" y="78" textAnchor="middle" fontSize="9.5" fill="#475569" fontFamily="Heebo, sans-serif">
        שמיעה משמאל לימין
      </text>
    </g>
  );
}

interface OfficialImageSvgProps {
  imageNumber: number;
  size?: 'sm' | 'md' | 'lg';
  showCaption?: boolean;
}

export const OfficialImageSvg: React.FC<OfficialImageSvgProps> = ({
  imageNumber,
  size = 'md',
  showCaption = true,
}) => {
  const isNight = imageNumber >= 1 && imageNumber <= 74;
  const isDay = imageNumber >= 75 && imageNumber <= 90;
  const isFlag = imageNumber >= 91 && imageNumber <= 110;
  const isSound = imageNumber >= 111 && imageNumber <= 126;

  const nightSpec = isNight ? NIGHT_LIGHT_SPECS[imageNumber] : undefined;
  const isWide = Boolean(nightSpec?.wide) || isSound;

  const sizeClass =
    size === 'sm'
      ? isWide
        ? 'w-44 h-24'
        : 'w-24 h-24'
      : size === 'lg'
        ? isWide
          ? 'w-80 h-44'
          : 'w-48 h-48'
        : isWide
          ? 'w-64 h-36'
          : 'w-36 h-36';

  return (
    <figure className="inline-flex flex-col items-center gap-1.5 avoid-break">
      {isNight && nightSpec && (
        <svg
          viewBox={nightSpec.wide ? '0 0 200 100' : '0 0 100 100'}
          className={`${sizeClass} rounded-lg border border-slate-700 bg-[#05070B] shadow-inner`}
          role="img"
          aria-label={`תמונה ${imageNumber} – אורות ניווט בלילה`}
        >
          {nightSpec.lights.map((l, idx) => {
            const palette = LIGHT_HEX[l.c];
            return (
              <g key={idx}>
                <circle cx={l.x} cy={l.y} r={9.5} fill={palette.glow} />
                <circle
                  cx={l.x}
                  cy={l.y}
                  r={5.8}
                  fill={palette.fill}
                  stroke={palette.stroke}
                  strokeWidth="0.9"
                />
              </g>
            );
          })}
          {nightSpec.flashLabel && nightSpec.flashLabelPos && (
            <g>
              <rect
                x={nightSpec.flashLabelPos.x - 20}
                y={nightSpec.flashLabelPos.y - 8}
                width="40"
                height="14"
                rx="2.5"
                fill="#1E293B"
                stroke="#FACC15"
                strokeWidth="0.8"
              />
              <text
                x={nightSpec.flashLabelPos.x}
                y={nightSpec.flashLabelPos.y + 2}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fill="#FACC15"
                fontFamily="Heebo, sans-serif"
              >
                {nightSpec.flashLabel === 'plural' ? 'מנצנצים' : 'מנצנץ'}
              </text>
            </g>
          )}
        </svg>
      )}

      {(isDay || isFlag) && (
        <svg
          viewBox="0 0 100 100"
          className={`${sizeClass} rounded-lg border border-slate-400/70 bg-[#CBD5E1]`}
          role="img"
          aria-label={`תמונה ${imageNumber} – ${isDay ? 'סימן יום' : 'דגל קוד בינלאומי'}`}
        >
          {isDay ? renderDayShape(imageNumber) : renderFlag(imageNumber)}
        </svg>
      )}

      {isSound && (
        <svg
          viewBox="0 0 150 90"
          className={`${sizeClass} rounded-lg border border-slate-400/70 bg-[#CBD5E1]`}
          role="img"
          aria-label={`תמונה ${imageNumber} – אות קולי`}
        >
          {renderSoundSignal(imageNumber)}
        </svg>
      )}

      {showCaption && (
        <figcaption className="text-xs font-medium text-[var(--text-muted)] font-mono-num">
          תמונה {imageNumber}
        </figcaption>
      )}
    </figure>
  );
};
