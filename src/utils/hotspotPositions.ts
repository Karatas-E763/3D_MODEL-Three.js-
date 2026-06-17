import * as THREE from "three";
import type { Hotspot } from "@/types";

export interface HotspotInput {
  id: string;
  label: string;
  description: string;
  relativePosition: [number, number, number];
  productId: string;
  installationNotes: string;
  /** Screen-pixel offset from dot to label for the flexible leader line */
  labelOffset?: [number, number];
}

const SURFACE_OFFSET = 0.06;

/** Map normalized bbox coords (0–1) to world position on the fitted model surface. */
export function relativeToWorld(
  scene: THREE.Object3D,
  relative: [number, number, number],
  surfaceOffset = SURFACE_OFFSET
): THREE.Vector3 {
  const box = new THREE.Box3().setFromObject(scene);
  const size = box.getSize(new THREE.Vector3());

  const x = box.min.x + relative[0] * size.x;
  const y = box.min.y + relative[1] * size.y;
  const z = box.min.z + relative[2] * size.z;

  const pos = new THREE.Vector3(x, y, z);

  if (surfaceOffset > 0) {
    const center = box.getCenter(new THREE.Vector3());
    const outward = pos.clone().sub(center);
    if (outward.lengthSq() > 0.0001) {
      outward.normalize().multiplyScalar(surfaceOffset);
      pos.add(outward);
    }
  }

  return pos;
}

export function getModelExtent(scene: THREE.Object3D): number {
  const box = new THREE.Box3().setFromObject(scene);
  const size = box.getSize(new THREE.Vector3());
  return Math.max(size.x, size.y, size.z);
}

export function resolveHotspotPositions(
  scene: THREE.Object3D,
  hotspots: HotspotInput[]
): Hotspot[] {
  return hotspots.map((h) => {
    const world = relativeToWorld(scene, h.relativePosition);
    return {
      id: h.id,
      label: h.label,
      description: h.description,
      productId: h.productId,
      installationNotes: h.installationNotes,
      relativePosition: h.relativePosition,
      labelOffset: h.labelOffset,
      position: [world.x, world.y, world.z] as [number, number, number],
    };
  });
}
