"use client";

import { useState, useCallback } from "react";
import { Billboard, Html } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import type { Hotspot } from "@/types";
import { useAppStore } from "@/store/useAppStore";
import { useProducts } from "@/hooks/useProducts";

const DOT_SIZE = 22;

interface HotspotMarkerProps {
  hotspot: Hotspot & { labelOffset?: [number, number] };
  isActive: boolean;
  onSelect: (hotspot: Hotspot) => void;
}

function HotspotMarker({ hotspot, isActive, onSelect }: HotspotMarkerProps) {
  const [hovered, setHovered] = useState(false);
  const showLabel = hovered || isActive;
  const [ox, oy] = hotspot.labelOffset ?? [72, -48];

  const lineW = Math.max(Math.abs(ox) + DOT_SIZE, DOT_SIZE);
  const lineH = Math.max(Math.abs(oy) + DOT_SIZE, DOT_SIZE);
  const lineX2 = ox + DOT_SIZE / 2;
  const lineY2 = oy + DOT_SIZE / 2;

  return (
    <group position={hotspot.position}>
      <Billboard follow lockX={false} lockY={false} lockZ={false}>
        <Html
          center
          distanceFactor={14}
          zIndexRange={[showLabel ? 200 : 50, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div
            className="relative"
            style={{ width: lineW, height: lineH, pointerEvents: "auto" }}
            onMouseEnter={() => {
              setHovered(true);
              document.body.style.cursor = "pointer";
            }}
            onMouseLeave={() => {
              setHovered(false);
              document.body.style.cursor = "auto";
            }}
          >
            <AnimatePresence>
              {showLabel && (
                <motion.svg
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute left-0 top-0 overflow-visible"
                  width={lineW}
                  height={lineH}
                >
                  <line
                    x1={DOT_SIZE / 2}
                    y1={DOT_SIZE / 2}
                    x2={lineX2}
                    y2={lineY2}
                    stroke="white"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                  <line
                    x1={DOT_SIZE / 2}
                    y1={DOT_SIZE / 2}
                    x2={lineX2}
                    y2={lineY2}
                    stroke="#1e88e5"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                  />
                </motion.svg>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(hotspot);
              }}
              className="absolute left-0 top-0 rounded-full border-[3px] border-white shadow-[0_2px_8px_rgba(0,0,0,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e88e5] focus-visible:ring-offset-2"
              style={{ width: DOT_SIZE, height: DOT_SIZE }}
              animate={{
                scale: isActive ? 1.2 : hovered ? 1.1 : 1,
                backgroundColor: isActive ? "#1565c0" : hovered ? "#2196f3" : "#1e88e5",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              aria-label={hotspot.label}
              aria-pressed={isActive}
            />

            <AnimatePresence>
              {showLabel && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute z-10 whitespace-nowrap rounded-lg bg-[#1a3a5c] px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg"
                  style={{
                    left: lineX2,
                    top: lineY2,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {hotspot.label}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Html>
      </Billboard>
    </group>
  );
}

interface HotspotsProps {
  hotspots: (Hotspot & { labelOffset?: [number, number] })[];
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
