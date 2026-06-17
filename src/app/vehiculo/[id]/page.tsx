"use client";

import { use, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import Header from "@/components/Sidebar/Header";
import FeatureBar from "@/components/Sidebar/FeatureBar";
import EquipmentCard from "@/components/EquipmentCard/EquipmentCard";
import QuotePanel from "@/components/QuotePanel/QuotePanel";
import VideoPlayer from "@/components/VideoPlayer/VideoPlayer";
import vehiclesData from "@/data/vehicles/vehicles.json";
import { getHotspots } from "@/data/hotspots";
import { useAppStore } from "@/store/useAppStore";
import type { Vehicle } from "@/types";

const VehicleViewer = dynamic(
  () => import("@/components/VehicleViewer/VehicleViewer"),
  { ssr: false, loading: () => (
    <div className="flex h-full min-h-[400px] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#1e88e5] border-t-transparent" />
    </div>
  )}
);

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function VehiclePage({ params }: PageProps) {
  const { id } = use(params);
  const vehicles = vehiclesData as Vehicle[];
  const vehicle = vehicles.find((v) => v.id === id) ?? vehicles[0];
  const hotspotInputs = getHotspots(vehicle.id).hotspots;

  const showInfoPanel = useAppStore((s) => s.showInfoPanel);
  const showQuotePanel = useAppStore((s) => s.showQuotePanel);
  const selectedHotspot = useAppStore((s) => s.selectedHotspot);
  const selectedProduct = useAppStore((s) => s.selectedProduct);
  const setShowInfoPanel = useAppStore((s) => s.setShowInfoPanel);
  const setShowQuotePanel = useAppStore((s) => s.setShowQuotePanel);
  const setSelectedHotspot = useAppStore((s) => s.setSelectedHotspot);
  const setSelectedProduct = useAppStore((s) => s.setSelectedProduct);
  const addToQuote = useAppStore((s) => s.addToQuote);

  useEffect(() => {
    return () => {
      setShowInfoPanel(false);
      setShowQuotePanel(false);
      setSelectedHotspot(null);
      setSelectedProduct(null);
    };
  }, [id, setShowInfoPanel, setShowQuotePanel, setSelectedHotspot, setSelectedProduct]);

  const handleRequestQuote = () => {
    alert(
      "¡Gracias por tu interés! Un asesor DirectTrack se pondrá en contacto contigo pronto."
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f7fa]">
      <Header />

      <div className="relative flex flex-1 flex-col lg:flex-row">
        {/* Left: Title + 3D Viewer */}
        <div className="flex flex-1 flex-col">
          <div className="px-4 pt-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4"
            >
              <h1 className="text-2xl font-extrabold text-[#1a3a5c] sm:text-3xl lg:text-4xl">
                {vehicle.title}
              </h1>
              <p className="mt-2 text-sm text-[#4a6a8a] sm:text-base">
                {vehicle.subtitle}
              </p>
              <p className="mt-1 max-w-xl text-xs text-gray-500 sm:text-sm">
                {vehicle.description}
              </p>
            </motion.div>
          </div>

          <div className="relative flex-1 px-2 pb-4 lg:px-6">
            <VehicleViewer vehicle={vehicle} hotspotInputs={hotspotInputs} />
          </div>
        </div>

        {/* Right panels - hidden initially, toggled via menu or hotspot */}
        <AnimatePresence>
          {(showInfoPanel || showQuotePanel) && (
            <motion.aside
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              className="fixed inset-y-0 right-0 z-40 flex w-full flex-col gap-4 overflow-y-auto bg-white/95 p-4 pt-20 shadow-2xl backdrop-blur-md sm:w-[420px] lg:static lg:z-auto lg:w-[400px] lg:max-w-[400px] lg:bg-transparent lg:p-4 lg:pt-6 lg:shadow-none xl:w-[440px]"
            >
              {showInfoPanel && selectedProduct && (
                <div className="space-y-4">
                  <EquipmentCard
                    product={selectedProduct}
                    hotspotLabel={selectedHotspot?.label}
                    onAddToQuote={() => {
                      addToQuote(selectedProduct.id);
                      setShowQuotePanel(true);
                    }}
                    onClose={() => setShowInfoPanel(false)}
                  />
                  <VideoPlayer
                    src="/assets/videos/video.mp4"
                    title="¿CÓMO FUNCIONA DIRECTRACK GPS PRO?"
                  />
                </div>
              )}

              {showQuotePanel && (
                <QuotePanel onRequestQuote={handleRequestQuote} />
              )}
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Menu toggle */}
        <button
          type="button"
          onClick={() => setShowQuotePanel(!showQuotePanel)}
          className="fixed right-4 top-20 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#1e88e5] text-white shadow-lg hover:bg-[#1565c0]"
          aria-label={showQuotePanel ? "Cerrar cotización" : "Abrir cotización"}
        >
          {showQuotePanel ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <FeatureBar />
    </div>
  );
}
