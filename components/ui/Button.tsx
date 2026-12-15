import React from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary";
type ButtonTone = "dark" | "light";
type ButtonSize = "sm" | "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
};

type AnchorButtonProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

const variantToneClasses: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: {
    dark: "rounded-lg bg-sky-500 text-white",
    light: "rounded-lg bg-sky-300 text-charcoal",
  },
  secondary: {
    dark: "rounded-lg border border-charcoal bg-transparent text-charcoal",
    light:
      "rounded-lg border border-white/40 bg-transparent text-white hover:border-white/70",
  },
  tertiary: {
    dark: "relative bg-transparent pb-2 text-charcoal after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-gold",
    light:
      "relative bg-transparent pb-2 text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-gold-light",
  },
};

const sizeClasses: Record<ButtonVariant, Record<ButtonSize, string>> = {
  primary: {
    sm: "px-4 py-2.5 text-xs",
    md: "px-6 py-3.5 text-sm",
    lg: "px-8 py-4 text-sm",
  },
  secondary: {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-sm",
  },
  tertiary: {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  },
};

export function Button({
  variant = "primary",
  tone = "dark",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = [
    "group inline-flex items-center justify-center font-bold transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
    variantToneClasses[variant][tone],
    sizeClasses[variant][size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <span className="relative inline-flex overflow-hidden">
      <span className="inline-flex items-center justify-center gap-2.5 transition-transform duration-300 ease-out group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-flex translate-y-full items-center justify-center gap-2.5 transition-transform duration-300 ease-out group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props as AnchorButtonProps;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = props as NativeButtonProps;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
