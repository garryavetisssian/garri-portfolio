"use client";

import { useState, type ButtonHTMLAttributes, type HTMLAttributes, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";

export function ViceSurface({ children, className = "", ...props }: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return <div className={`vice-surface ${className}`} {...props}>{children}</div>;
}

export function ViceKicker({ children }: { children: ReactNode }) {
  return <p className="vice-kicker">{children}</p>;
}

export function VicePill({ children, tone = "pink" }: { children: ReactNode; tone?: "pink" | "green" }) {
  return <span className="vice-pill" data-tone={tone}>{children}</span>;
}

export function ViceMenuRow({ children, value, active = false, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; value?: ReactNode; active?: boolean }) {
  return <button type="button" {...props} className={`vice-menu-row ${props.className ?? ""}`} data-active={active} aria-pressed={active}>
    <span>{children}</span>{value !== undefined && <small>{value}</small>}
  </button>;
}

export function ViceMenuDemo({ labels = ["Products", "Entertainment", "AI engineering"] }: { labels?: string[] }) {
  const [selected, setSelected] = useState(1);
  return <div aria-label="Menu selection preview">
    {labels.map((label, index) => <ViceMenuRow key={label} value={`0${index + 1}`} active={selected === index} onClick={() => setSelected(index)}>{label}</ViceMenuRow>)}
  </div>;
}

export function ViceInput({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`vice-field ${className}`} {...props} />;
}

export function ViceTextarea({ className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`vice-field ${className}`} {...props} />;
}
