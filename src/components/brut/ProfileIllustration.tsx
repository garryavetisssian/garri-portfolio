import Image from "next/image";
import styles from "./ProfileIllustration.module.css";

/** Original portrait for the portfolio's sunset-city direction. */
export default function ProfileIllustration({ animated = false, eager = false, className = "" }: { animated?: boolean; eager?: boolean; className?: string }) {
  return <div className={`${styles.art} ${animated ? styles.animated : ""} ${className}`} aria-hidden="true">
    <Image src="/illustrations/profile/garri-sunset-city-v2.webp" width={1199} height={1312} alt="" className={styles.portrait} sizes="(max-width: 700px) 320px, 650px" loading={eager ? "eager" : "lazy"} unoptimized />
  </div>;
}
