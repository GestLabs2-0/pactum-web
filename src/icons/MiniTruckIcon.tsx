import type { IconProps } from "@/types/freight";

export function MiniTruckIcon({ className }: IconProps) {
  return (
    <svg
      width="50"
      height="72"
      viewBox="0 0 50 72"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="11"
        y="4"
        width="28"
        height="40"
        rx="3"
        fill="#FFFFFF"
        stroke="#0F3D2E"
        strokeWidth="2"
      />
      <rect x="13" y="46" width="24" height="20" rx="4" fill="#0F3D2E" />
      <rect x="16" y="54" width="18" height="6" rx="1" fill="#B5892E" />
    </svg>
  );
}
