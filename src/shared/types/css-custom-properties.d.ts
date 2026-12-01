import "react";

// Lets components pass CSS custom properties (`--from`, `--to`...) through the `style` prop with real types.
declare module "react" {
  interface CSSProperties {
    [customProperty: `--${string}`]: string | number | undefined;
  }
}
