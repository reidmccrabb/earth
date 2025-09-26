"use client";
if (typeof window !== "undefined") {
  (window as any).CESIUM_BASE_URL = "/static/cesium/";
}

import "cesium/Build/Cesium/Widgets/widgets.css";
import {
  Cartesian3,
  createGooglePhotorealistic3DTileset,
  Ion,
  Math as CesiumMath,
  Terrain,
  Viewer as CesiumViewer,
} from "cesium";
import { useEffect, useRef } from "react";
import { Viewer, Cesium3DTileset } from "resium";

// Your API key should be provided as an environment variable
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
if (GOOGLE_MAPS_API_KEY) {
  Ion.defaultAccessToken = GOOGLE_MAPS_API_KEY;
}
export default function CesiumMap() {
  const viewerRef = useRef<CesiumViewer | null>(null);

  useEffect(() => {
    const loadTileset = async () => {
      if (viewerRef.current) {
        try {
          const tileset = await createGooglePhotorealistic3DTileset();
          viewerRef.current.scene.primitives.add(tileset);
        } catch (error) {
          console.error(`Failed to load tileset: ${error}`);
        }
      }
    };
    loadTileset();
  }, []);

  const handleReady = (tileset: Cesium.Cesium3DTileset) => {
    if (viewerRef.current) {
      viewerRef.current.zoomTo(tileset);
    }
  };

  return (
    <Viewer
      full
      ref={(e) => {
        if (e?.viewer) {
          viewerRef.current = e.viewer;
        }
      }}
    >
      {/* The Cesium3DTileset is added in the useEffect hook */}
    </Viewer>
  );
}
