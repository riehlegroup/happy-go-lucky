import { useId } from "react";
import { cn } from "@/lib/utils";

interface AppLogoProps {
  className?: string;
}

export function AppLogo({ className }: AppLogoProps) {
  const id = useId();
  const bgGradientId = `${id}-bg`;
  const smileGradientId = `${id}-smile`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient
          id={bgGradientId}
          x1="2"
          y1="2"
          x2="30"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient
          id={smileGradientId}
          x1="10"
          y1="19"
          x2="22"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      <rect width="32" height="32" rx="8" fill={`url(#${bgGradientId})`} />
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="7.5"
        stroke="#FFFFFF"
        strokeOpacity="0.1"
      />

      <path
        d="M10.75 9.25L6.75 12.75L10.75 16.25"
        stroke="#F8FAFC"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.25 9.25L25.25 12.75L21.25 16.25"
        stroke="#F8FAFC"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M16 8.6C16 11.4 17.35 12.75 20.15 12.75C17.35 12.75 16 14.1 16 16.9C16 14.1 14.65 12.75 11.85 12.75C14.65 12.75 16 11.4 16 8.6Z"
        fill="#FBBF24"
      />

      <path
        d="M10.5 19.75C12.2 23.85 19.8 23.85 21.5 19.75"
        stroke={`url(#${smileGradientId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
