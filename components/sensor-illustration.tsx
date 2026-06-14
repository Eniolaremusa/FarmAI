"use client";

import Image from "next/image";

export function SensorIllustration() {
  return (
    <Image
      src="/images/sensor-illustration.svg"
      alt=""
      width={48}
      height={76}
      aria-hidden
      style={{ display: "block", flexShrink: 0 }}
    />
  );
}
