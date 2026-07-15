import type { ReactNode, SVGProps } from "react";

export type IconProps = {
  size?: number;
  strokeWidth?: number;
  decorative?: boolean;
  title?: string;
  className?: string;
};

type IconDefinition = {
  name: string;
  paths: ReactNode;
  compactPaths?: ReactNode;
  emphasized?: boolean;
  directional?: boolean;
};

export type ApplyJetIcon = (props: IconProps) => React.JSX.Element;

export function IconBase({
  size = 24,
  strokeWidth = 1.75,
  decorative = true,
  title,
  className,
  children,
  compact = false,
  directional = false,
  emphasized = false,
  ...rest
}: IconProps &
  Omit<SVGProps<SVGSVGElement>, "title"> & {
    children: ReactNode;
    compact?: boolean;
    directional?: boolean;
    emphasized?: boolean;
  }) {
  const classes = [
    "aj-icon",
    directional ? "aj-icon-directional" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={compact ? "0 0 16 16" : "0 0 24 24"}
      fill="none"
      stroke="currentColor"
      strokeWidth={emphasized ? 2 : compact ? 1.5 : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={classes}
      aria-hidden={decorative ? "true" : undefined}
      aria-label={!decorative && title ? title : undefined}
      role={!decorative && title ? "img" : undefined}
      focusable="false"
      data-directional={directional ? "logical" : undefined}
      {...rest}
    >
      {!decorative && title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function createIcon({
  name,
  paths,
  compactPaths,
  emphasized,
  directional,
}: IconDefinition): ApplyJetIcon {
  const Icon = ({ size = 24, ...props }: IconProps) => {
    const compact = size <= 16 && Boolean(compactPaths);
    return (
      <IconBase
        {...props}
        size={size}
        compact={compact}
        directional={directional}
        emphasized={emphasized}
      >
        {compact ? compactPaths : paths}
      </IconBase>
    );
  };
  Icon.displayName = `${name}Icon`;
  return Icon;
}

