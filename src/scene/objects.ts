/**
 * Each project's object: how it stands on a shelf or on Home's desk, and on
 * the project's own page, where the cat may be up to something with it. A new
 * project needs one here.
 */
import type { CatSpot } from '@/utils/cats';
import {
  CRANE_ALONE_W,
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

interface ProjectObject extends SceneObject {
  /** What its compartment in the cabinet is lined with, to set it off. */
  lining: string;
  page: PageObject;
}

export const OBJECTS: Record<string, ProjectObject> = {
  iqbank: {
    scene: monitor,
    w: MONITOR_W,
    h: MONITOR_H,
    lining: 'bg-lining-blue',
    page: { scene: monitor, w: MONITOR_W, h: MONITOR_H, scale: [4, 6] },
  },
  ctws: {
    scene: toaster,
    w: TOASTER_W,
    h: TOASTER_H,
    lining: 'bg-lining-yellow',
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
    lining: 'bg-lining-coral',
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
    w: CRANE_ALONE_W,
    h: CRANE_H,
    lining: 'bg-lining-teal',
    page: {
      scene: craneAndCat,
      w: CRANE_W,
      h: CRANE_H,
      scale: [4, 6],
      cat: { spot: 'evogami', box: CRANE_CAT_BOX },
    },
  },
};
