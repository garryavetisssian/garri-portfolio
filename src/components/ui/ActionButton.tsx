import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./ActionButton.module.css";
import ViceIcon from "./ViceIcon";

export type ActionVariant = "primary" | "secondary" | "accent" | "text";

type Common = {
  variant?: ActionVariant;
  children: ReactNode;
  className?: string;
  trailing?: ReactNode;
  onImage?: boolean;
};

type ActionButtonProps = Common & ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
};

function classes(variant: ActionVariant, onImage: boolean, className = "") {
  return [styles.action, styles[variant], onImage ? styles.onImage : "", className].filter(Boolean).join(" ");
}

function Contents({ children, trailing, loading }: Pick<Common, "children" | "trailing"> & { loading?: boolean }) {
  return <>
    <span className={styles.label}>{children}</span>
    {loading ? <span className={styles.spinner} aria-hidden="true" /> : trailing && <span className={styles.trailing} aria-hidden="true">{trailing}</span>}
  </>;
}

export function ActionButton({ variant = "primary", children, className, trailing = <ViceIcon name="arrow" size={18} />, onImage = false, loading = false, disabled, type = "button", ...rest }: ActionButtonProps) {
  return <button
    {...rest}
    type={type}
    className={classes(variant, onImage, className)}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
  ><Contents trailing={trailing} loading={loading}>{children}</Contents></button>;
}

type ActionLinkProps = Common & {
  href: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
  "aria-current"?: "page" | "step" | "location" | "date" | "time" | "true" | "false";
};

export function ActionLink({ variant = "primary", children, className, trailing = <ViceIcon name="arrow" size={18} />, onImage = false, href, target, rel, ...rest }: ActionLinkProps) {
  return <Link
    {...rest}
    href={href}
    target={target}
    rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
    className={classes(variant, onImage, className)}
  ><Contents trailing={trailing}>{children}</Contents></Link>;
}
