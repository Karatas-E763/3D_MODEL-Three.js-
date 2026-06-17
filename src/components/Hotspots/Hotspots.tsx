"use client";

import { useRef, useState, useCallback } from "react";
import { Html } from "@react-three/drei";
import { motion } from "framer-motion";
import type { Hotspot } from "@/types";
import { useAppStore } from "@/store/useAppStore";
import { useProducts } from "@/hooks/useProducts";

interface HotspotMarkerProps {
  hotspot: Hotspot;
  isActive: boolean;
  onSelect: (hotspot: Hotspot) => void;
}

function HotspotMarker({ hotspot, isActive, onSelect }: HotspotMarkerProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={hotspot.position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(hotspot);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial
          color={isActive ? "#1565c0" : "#1e88e5"}
          transparent
          opacity={hovered || isActive ? 1 : 0.9}
        />
      </mesh>

      <mesh>
        <ringGeometry args={[0.14, 0.18, 32]} />
        <meshBasicMaterial color="white" side={2} />
      </mesh>

      {(hovered || isActive) && (
        <Html
          position={[0, 0.35, 0]}
          center
          distanceFactor={8}
          style={{ pointerEvents: "none" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="whitespace-nowrap rounded-lg bg-[#1a3a5c] px-3 py-1.5 text-xs font-semibold text-white shadow-lg"
          >
            {hotspot.label}
            <div className="mt-0.5 max-w-[180px] whitespace-normal text-[10px] font-normal text-gray-200">
              {hotspot.description.slice(0, 60)}...
            </div>
          </motion.div>
        </Html>
      )}

      {isActive && (
        <Html
          position={[0, -0.5, 0]}
          center
          distanceFactor={8}
          style={{ pointerEvents: "auto" }}
        >
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="w-56 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl"
          >
            <div className="bg-[#1e88e5] px-3 py-1.5 text-xs font-bold text-white">
              {hotspot.label}
            </div>
            <div className="px-3 py-2">
              <p className="text-xs leading-relaxed text-gray-600">
                {hotspot.description}
              </p>
              <p className="mt-1 text-[10px] text-gray-400">
                {hotspot.installationNotes}
              </p>
            </div>
          </motion.div>
        </Html>
      )}
    </group>
  );
}

interface HotspotsProps {
  hotspots: Hotspot[];
}

export default function Hotspots({ hotspots }: HotspotsProps) {
  const selectedHotspot = useAppStore((s) => s.selectedHotspot);
  const setSelectedHotspot = useAppStore((s) => s.setSelectedHotspot);
  const setSelectedProduct = useAppStore((s) => s.setSelectedProduct);
  const setShowInfoPanel = useAppStore((s) => s.setShowInfoPanel);
  const { getProduct } = useProducts();

  const handleSelect = useCallback(
    (hotspot: Hotspot) => {
      setSelectedHotspot(hotspot);
      const product = getProduct(hotspot.productId);
      if (product) setSelectedProduct(product);
      setShowInfoPanel(true);
    },
    [setSelectedHotspot, setSelectedProduct, setShowInfoPanel, getProduct]
  );

  return (
    <>
      {hotspots.map((hotspot) => (
        <HotspotMarker
          key={hotspot.id}
          hotspot={hotspot}
          isActive={selectedHotspot?.id === hotspot.id}
          onSelect={handleSelect}
        />
      ))}
    </>
  );
}
