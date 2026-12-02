/** `outline` is the secondary action on top of a glass pane, where a glass pill would stack a second blur. */
export type ActionVariant = "solid" | "glass" | "outline";
export type ActionSize = "md" | "sm";

const variantStyles: Record<ActionVariant, string> = {
  solid: "bg-foreground text-on-solid hover:bg-foreground/90",
  glass: "glass rounded-full text-foreground hover:bg-glass-edge",
  outline: "border border-glass-edge text-foreground hover:bg-glass-edge",
};

const sizeStyles: Record<ActionSize, string> = {
  md: "h-12 px-6 text-base",
  sm: "h-9 px-4 text-sm",
};

/** The glass world's pill action, shared by links (ActionLink) and buttons (ActionButton). */
export function actionClassName(variant: ActionVariant, size: ActionSize): string {
  return `inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium transition-colors duration-300 ${sizeStyles[size]} ${variantStyles[variant]}`;
}
