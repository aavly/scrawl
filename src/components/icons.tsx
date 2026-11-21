import Svg, { Circle, Path } from 'react-native-svg';

export type IconName =
  | 'check'
  | 'x'
  | 'repeat'
  | 'up'
  | 'down'
  | 'gear'
  | 'trophy'
  | 'person'
  | 'pencil'
  | 'play'
  | 'arrow'
  | 'info'
  | 'alert';

// Simple stroked icons in a 24×24 box, drawn in the sticker style's thick line.
const PATHS: Record<IconName, string> = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6L6 18',
  repeat: 'M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4',
  up: 'M3 17L12 5l9 12z',
  down: 'M3 7l9 12 9-12z',
  gear: 'M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6',
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  pencil: 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',
  play: 'M7 4l13 8-13 8z',
  arrow: 'M4 12h15M13 6l6 6-6 6',
  info: 'M12 11v6M12 7.5v.5',
  alert: 'M12 4L2 20h20zM12 10v4M12 17v.5',
};

const FILLED = new Set<IconName>(['up', 'down', 'play']);

export function Icon({ name, size = 20, color, strokeWidth = 3 }: { name: IconName; size?: number; color: string; strokeWidth?: number }) {
  const filled = FILLED.has(name);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'gear' && <Circle cx={12} cy={12} r={4} fill="none" stroke={color} strokeWidth={strokeWidth} />}
      {name === 'info' && <Circle cx={12} cy={12} r={10} fill="none" stroke={color} strokeWidth={strokeWidth - 0.5} />}
      <Path
        d={PATHS[name]}
        fill={filled ? color : 'none'}
        stroke={filled ? color : color}
        strokeWidth={filled ? 1 : strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
