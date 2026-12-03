import type { SVGProps } from "react";

/** Original compact sunset-and-palm mark for the portfolio's menu chrome. */
export default function SignatureMark(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 48 48" width="42" height="42" fill="none" aria-hidden="true" focusable="false" {...props}>
    <circle cx="24" cy="24" r="22" fill="#ffa4d8" />
    <path d="M8 31c7-6 23-6 32 0" stroke="#302538" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M25 36c1-6 2-11 1-17" stroke="#302538" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M26 20c-5-7-11-6-15-2 6-1 10 0 15 2Zm0 0c1-8 6-10 12-8-5 3-7 6-12 8Zm0 0c5-5 11-3 14 2-5-2-9-2-14-2Z" fill="#29b875" stroke="#302538" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="16" cy="28" r="2" fill="#fff5ee" />
    <circle cx="33" cy="28" r="2" fill="#fff5ee" />
  </svg>;
}
