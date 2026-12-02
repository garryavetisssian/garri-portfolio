interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  from?: "up" | "left" | "right" | "fade";
}

/** Static wrapper retained so the About page keeps its layout. */
export default function Reveal({ children, className = "" }: RevealProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
