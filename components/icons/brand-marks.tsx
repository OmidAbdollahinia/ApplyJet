import type { IconProps } from "./core";
import { IconBase } from "./core";

function RouteMark({
  size = 24,
  className,
  title,
  decorative = true,
  tile = false,
  color,
}: IconProps & { tile?: boolean; color?: string }) {
  return (
    <IconBase
      size={size}
      strokeWidth={2}
      emphasized
      className={className}
      title={title}
      decorative={decorative}
      style={color ? { color } : undefined}
    >
      {tile ? (
        <rect x="1" y="1" width="22" height="22" rx="6" fill="currentColor" stroke="none" />
      ) : null}
      <g stroke={tile ? "white" : "currentColor"}>
        <path d="M4.5 17.5c3 0 3.25-5.5 7.25-5.5 4.25 0 3.5-5.5 7.75-5.5" />
        <path d="m15.5 5.5 4-.5-1 4" />
        <path d="m7.5 15.5-2.5-3" />
        <circle cx="8" cy="15" r="1.4" fill={tile ? "white" : "currentColor"} stroke="none" />
        <circle cx="13.5" cy="11" r="1.4" fill={tile ? "white" : "currentColor"} stroke="none" />
      </g>
    </IconBase>
  );
}

export function BrandMarkMonochrome(props: IconProps) {
  return <RouteMark {...props} />;
}

export function BrandMarkCobalt(props: IconProps) {
  return <RouteMark {...props} color="#2D5BFF" />;
}

export function BrandMarkReversed(props: IconProps) {
  return <RouteMark {...props} color="#FFFFFF" />;
}

export function BrandMarkTile(props: IconProps) {
  return <RouteMark {...props} tile />;
}

export const BrandMark = BrandMarkMonochrome;

