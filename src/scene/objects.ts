/**
 * Each project's object: how it stands on a shelf or on Home's desk, and on
 * the project's own page, where the cat may be up to something with it. A new
 * project needs one here.
 */
import type { CatSpot } from '@/utils/cats';
import {
  CRANE_CAT_BOX,
  CRANE_H,
  CRANE_W,
  craneAndCat,
  paperCrane,
} from './crane';
import type { Box, SceneFactory } from './engine';
import {
  DISK_AND_CAT_W,
  DISK_CAT_BOX,
  DISK_H,
  DISK_W,
  diskAndCat,
  hardDisk,
} from './hardDisk';
import { MONITOR_H, MONITOR_W, monitor } from './monitor';
import {
  TOASTER_AND_CAT_W,
  TOASTER_CAT_BOX,
  TOASTER_H,
  TOASTER_W,
  toaster,
  toasterAndCat,
} from './toaster';

export interface SceneObject {
  scene: SceneFactory;
  w: number;
  h: number;
}

interface PageObject extends SceneObject {
  /** CSS pixels per scene pixel, on phones and from md. */
  scale: [number, number];
  cat?: { spot: CatSpot; box: Box };
}

export const OBJECTS: Record<string, SceneObject & { page: PageObject }> = {
  iqbank: {
    scene: monitor,
    w: MONITOR_W,
    h: MONITOR_H,
    page: { scene: monitor, w: MONITOR_W, h: MONITOR_H, scale: [4, 6] },
  },
  ctws: {
    scene: toaster,
    w: TOASTER_W,
    h: TOASTER_H,
    page: {
      scene: toasterAndCat,
      w: TOASTER_AND_CAT_W,
      h: TOASTER_H,
      scale: [6, 8],
      cat: { spot: 'ctws', box: TOASTER_CAT_BOX },
    },
  },
  kidneyos: {
    scene: hardDisk,
    w: DISK_W,
    h: DISK_H,
    page: {
      scene: diskAndCat,
      w: DISK_AND_CAT_W,
      h: DISK_H,
      scale: [5, 7],
      cat: { spot: 'kidneyos', box: DISK_CAT_BOX },
    },
  },
  evogami: {
    scene: paperCrane,
    w: CRANE_W,
    h: CRANE_H,
    page: {
      scene: craneAndCat,
      w: CRANE_W,
      h: CRANE_H,
      scale: [4, 6],
      cat: { spot: 'evogami', box: CRANE_CAT_BOX },
    },
  },
};
