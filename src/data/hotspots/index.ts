import type { HotspotData } from "@/types";
import transporteCarga from "@/data/hotspots/transporte-carga.json";
import transportePasajeros from "@/data/hotspots/transporte-pasajeros.json";
import vehiculosLigeros from "@/data/hotspots/vehiculos-ligeros.json";
import maquinariaPesada from "@/data/hotspots/maquinaria-pesada.json";
import equiposManejo from "@/data/hotspots/equipos-manejo.json";
import motocicletas from "@/data/hotspots/motocicletas.json";
import unidadesEspecializadas from "@/data/hotspots/unidades-especializadas.json";
import activosSinMotor from "@/data/hotspots/activos-sin-motor.json";
import solucionesEspeciales from "@/data/hotspots/soluciones-especiales.json";

const hotspotMap: Record<string, HotspotData> = {
  "transporte-carga": transporteCarga as HotspotData,
  "transporte-pasajeros": transportePasajeros as HotspotData,
  "vehiculos-ligeros": vehiculosLigeros as HotspotData,
  "maquinaria-pesada": maquinariaPesada as HotspotData,
  "equipos-manejo": equiposManejo as HotspotData,
  motocicletas: motocicletas as HotspotData,
  "unidades-especializadas": unidadesEspecializadas as HotspotData,
  "activos-sin-motor": activosSinMotor as HotspotData,
  "soluciones-especiales": solucionesEspeciales as HotspotData,
};

export function getHotspots(vehicleId: string): HotspotData {
  return hotspotMap[vehicleId] ?? { hotspots: [] };
}
