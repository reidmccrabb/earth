"use client";

import dynamic from "next/dynamic";

const CesiumMap = dynamic(() => import("@/components/cesium-map"), {
  ssr: false,
});

export default function Home() {
  return (
    <main style={{ width: "100vw", height: "100vh" }}>
      <CesiumMap />
    </main>
  );
}
