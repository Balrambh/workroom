export const MAP_COLS = 36;
export const MAP_ROWS = 24;
export const TILE_SIZE = 36;
export const PROXIMITY_RADIUS = 4.5;

export interface MapZone {
  id: string;
  label: string;
  private: boolean;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  floorColor: string;
}

export type PropKind =
  | 'wall'
  | 'desk'
  | 'table'
  | 'sofa'
  | 'counter'
  | 'chair'
  | 'plant'
  | 'rug'
  | 'mission-board'
  | 'task-terminal'
  | 'whiteboard'
  | 'repo-rack'
  | 'activity-screen';

export type InteractiveObjectId =
  | 'mission-board'
  | 'task-terminal'
  | 'whiteboard'
  | 'repo-rack'
  | 'activity-screen';

export interface MapProp {
  id: string;
  kind: PropKind;
  x: number;
  y: number;
  w: number;
  h: number;
  solid: boolean;
  sittable?: boolean;
  interactiveId?: InteractiveObjectId;
  label?: string;
  hint?: string;
  tint?: string;
}

export const MAP_ZONES: MapZone[] = [
  {
    id: 'lobby',
    label: 'Main Lobby',
    private: false,
    x1: 1,
    y1: 1,
    x2: 13,
    y2: 11,
    floorColor: '#111923',
  },
  {
    id: 'dev-pods',
    label: 'Engineering Pods',
    private: false,
    x1: 14,
    y1: 1,
    x2: 24,
    y2: 11,
    floorColor: '#0e1620',
  },
  {
    id: 'meeting-room',
    label: 'Meeting Room',
    private: true,
    x1: 25,
    y1: 1,
    x2: 34,
    y2: 11,
    floorColor: '#121b26',
  },
  {
    id: 'focus-1',
    label: 'Focus Booth A',
    private: true,
    x1: 1,
    y1: 14,
    x2: 6,
    y2: 22,
    floorColor: '#121824',
  },
  {
    id: 'focus-2',
    label: 'Focus Booth B',
    private: true,
    x1: 8,
    y1: 14,
    x2: 13,
    y2: 22,
    floorColor: '#121824',
  },
  {
    id: 'lounge',
    label: 'Commons Lounge',
    private: false,
    x1: 15,
    y1: 14,
    x2: 34,
    y2: 22,
    floorColor: '#101820',
  },
];

export const DEV_WORKSTATIONS: { x: number; y: number; dir: 'up' | 'down'; zone: string }[] = [
  { x: 16, y: 4, dir: 'up', zone: 'dev-pods' },
  { x: 21, y: 4, dir: 'up', zone: 'dev-pods' },
  { x: 16, y: 8, dir: 'up', zone: 'dev-pods' },
  { x: 21, y: 8, dir: 'up', zone: 'dev-pods' },
];

export const MEETING_SEATS: { x: number; y: number; dir: 'up' | 'down'; zone: string }[] = [
  { x: 28, y: 4, dir: 'down', zone: 'meeting-room' },
  { x: 29, y: 4, dir: 'down', zone: 'meeting-room' },
  { x: 30, y: 4, dir: 'down', zone: 'meeting-room' },
  { x: 31, y: 4, dir: 'down', zone: 'meeting-room' },
  { x: 28, y: 7, dir: 'up', zone: 'meeting-room' },
  { x: 29, y: 7, dir: 'up', zone: 'meeting-room' },
];

export const MAP_PROPS: MapProp[] = [
  // Outer walls
  { id: 'w-top', kind: 'wall', x: 0, y: 0, w: 36, h: 1, solid: true },
  { id: 'w-bot', kind: 'wall', x: 0, y: 23, w: 36, h: 1, solid: true },
  { id: 'w-left', kind: 'wall', x: 0, y: 1, w: 1, h: 22, solid: true },
  { id: 'w-right', kind: 'wall', x: 35, y: 1, w: 1, h: 22, solid: true },

  // Meeting room walls (private zone x=25..34, y=1..11) with 2 doorways
  { id: 'mr-w1', kind: 'wall', x: 25, y: 1, w: 1, h: 4, solid: true },
  { id: 'mr-w2', kind: 'wall', x: 25, y: 7, w: 1, h: 5, solid: true },
  { id: 'mr-b1', kind: 'wall', x: 26, y: 11, w: 3, h: 1, solid: true },
  { id: 'mr-b2', kind: 'wall', x: 31, y: 11, w: 4, h: 1, solid: true },

  // Focus Booths walls (y=14..22) with doorways at x=4 and x=10
  { id: 'fb1-t1', kind: 'wall', x: 1, y: 14, w: 3, h: 1, solid: true },
  { id: 'fb1-t2', kind: 'wall', x: 5, y: 14, w: 2, h: 1, solid: true },
  { id: 'fb-mid', kind: 'wall', x: 7, y: 14, w: 1, h: 9, solid: true },
  { id: 'fb2-t1', kind: 'wall', x: 8, y: 14, w: 2, h: 1, solid: true },
  { id: 'fb2-t2', kind: 'wall', x: 11, y: 14, w: 3, h: 1, solid: true },
  { id: 'fb2-r', kind: 'wall', x: 14, y: 14, w: 1, h: 9, solid: true },

  // Lobby rugs & furniture
  { id: 'lobby-rug', kind: 'rug', x: 3, y: 4, w: 7, h: 5, solid: false, tint: 'rgba(94, 234, 212, 0.08)' },
  {
    id: 'mission-board',
    kind: 'mission-board',
    x: 5,
    y: 1,
    w: 3,
    h: 1,
    solid: true,
    interactiveId: 'mission-board',
    label: 'Mission Board',
    hint: 'Inspect room objective, phase & open questions',
  },
  { id: 'lobby-sofa', kind: 'sofa', x: 3, y: 5, w: 1, h: 3, solid: true },
  { id: 'lobby-table', kind: 'table', x: 5, y: 5, w: 2, h: 2, solid: true },
  { id: 'lobby-ch1', kind: 'chair', x: 8, y: 5, w: 1, h: 1, solid: false, sittable: true },
  { id: 'lobby-ch2', kind: 'chair', x: 8, y: 7, w: 1, h: 1, solid: false, sittable: true },
  { id: 'p-1', kind: 'plant', x: 1, y: 1, w: 1, h: 1, solid: true },
  { id: 'p-2', kind: 'plant', x: 12, y: 1, w: 1, h: 1, solid: true },
  { id: 'p-3', kind: 'plant', x: 1, y: 10, w: 1, h: 1, solid: true },

  // Engineering Pods (x=14..24, y=1..11)
  {
    id: 'task-terminal',
    kind: 'task-terminal',
    x: 18,
    y: 1,
    w: 2,
    h: 1,
    solid: true,
    interactiveId: 'task-terminal',
    label: 'Task Terminal',
    hint: 'View live agent tasks & step progress',
  },
  {
    id: 'repo-rack',
    kind: 'repo-rack',
    x: 23,
    y: 2,
    w: 1,
    h: 2,
    solid: true,
    interactiveId: 'repo-rack',
    label: 'Repo Rack',
    hint: 'Inspect linked code repositories & branches',
  },
  // Pod 1
  { id: 'desk-1', kind: 'desk', x: 15, y: 3, w: 3, h: 1, solid: true },
  { id: 'chair-1', kind: 'chair', x: 16, y: 4, w: 1, h: 1, solid: false, sittable: true },
  // Pod 2
  { id: 'desk-2', kind: 'desk', x: 20, y: 3, w: 3, h: 1, solid: true },
  { id: 'chair-2', kind: 'chair', x: 21, y: 4, w: 1, h: 1, solid: false, sittable: true },
  // Pod 3
  { id: 'desk-3', kind: 'desk', x: 15, y: 7, w: 3, h: 1, solid: true },
  { id: 'chair-3', kind: 'chair', x: 16, y: 8, w: 1, h: 1, solid: false, sittable: true },
  // Pod 4
  { id: 'desk-4', kind: 'desk', x: 20, y: 7, w: 3, h: 1, solid: true },
  { id: 'chair-4', kind: 'chair', x: 21, y: 8, w: 1, h: 1, solid: false, sittable: true },

  // Meeting Room (x=25..34, y=1..11)
  {
    id: 'whiteboard',
    kind: 'whiteboard',
    x: 28,
    y: 1,
    w: 4,
    h: 1,
    solid: true,
    interactiveId: 'whiteboard',
    label: 'Decision Whiteboard',
    hint: 'Review & vote on open room decisions',
  },
  { id: 'mr-rug', kind: 'rug', x: 27, y: 3, w: 6, h: 6, solid: false, tint: 'rgba(167, 139, 250, 0.08)' },
  { id: 'mr-table', kind: 'table', x: 28, y: 5, w: 4, h: 2, solid: true },
  { id: 'mr-c1', kind: 'chair', x: 28, y: 4, w: 1, h: 1, solid: false, sittable: true },
  { id: 'mr-c2', kind: 'chair', x: 29, y: 4, w: 1, h: 1, solid: false, sittable: true },
  { id: 'mr-c3', kind: 'chair', x: 30, y: 4, w: 1, h: 1, solid: false, sittable: true },
  { id: 'mr-c4', kind: 'chair', x: 31, y: 4, w: 1, h: 1, solid: false, sittable: true },
  { id: 'mr-c5', kind: 'chair', x: 28, y: 7, w: 1, h: 1, solid: false, sittable: true },
  { id: 'mr-c6', kind: 'chair', x: 29, y: 7, w: 1, h: 1, solid: false, sittable: true },
  { id: 'mr-c7', kind: 'chair', x: 30, y: 7, w: 1, h: 1, solid: false, sittable: true },
  { id: 'mr-c8', kind: 'chair', x: 31, y: 7, w: 1, h: 1, solid: false, sittable: true },
  { id: 'p-4', kind: 'plant', x: 34, y: 1, w: 1, h: 1, solid: true },

  // Focus Booth A
  { id: 'fb1-rug', kind: 'rug', x: 2, y: 16, w: 4, h: 5, solid: false, tint: 'rgba(96, 165, 250, 0.08)' },
  { id: 'fb1-tbl', kind: 'table', x: 3, y: 18, w: 2, h: 1, solid: true },
  { id: 'fb1-c1', kind: 'chair', x: 3, y: 17, w: 1, h: 1, solid: false, sittable: true },
  { id: 'fb1-c2', kind: 'chair', x: 4, y: 19, w: 1, h: 1, solid: false, sittable: true },
  { id: 'p-5', kind: 'plant', x: 1, y: 22, w: 1, h: 1, solid: true },

  // Focus Booth B
  { id: 'fb2-rug', kind: 'rug', x: 9, y: 16, w: 4, h: 5, solid: false, tint: 'rgba(96, 165, 250, 0.08)' },
  { id: 'fb2-tbl', kind: 'table', x: 10, y: 18, w: 2, h: 1, solid: true },
  { id: 'fb2-c1', kind: 'chair', x: 10, y: 17, w: 1, h: 1, solid: false, sittable: true },
  { id: 'fb2-c2', kind: 'chair', x: 11, y: 19, w: 1, h: 1, solid: false, sittable: true },
  { id: 'p-6', kind: 'plant', x: 13, y: 22, w: 1, h: 1, solid: true },

  // Commons Lounge (x=15..34, y=14..22)
  { id: 'coffee-bar', kind: 'counter', x: 16, y: 15, w: 4, h: 1, solid: true },
  { id: 'lounge-c1', kind: 'chair', x: 17, y: 16, w: 1, h: 1, solid: false, sittable: true },
  { id: 'lounge-c2', kind: 'chair', x: 18, y: 16, w: 1, h: 1, solid: false, sittable: true },
  { id: 'ht-1', kind: 'table', x: 22, y: 17, w: 1, h: 1, solid: true },
  { id: 'ht-1a', kind: 'chair', x: 21, y: 17, w: 1, h: 1, solid: false, sittable: true },
  { id: 'ht-1b', kind: 'chair', x: 23, y: 17, w: 1, h: 1, solid: false, sittable: true },
  { id: 'ht-2', kind: 'table', x: 22, y: 20, w: 1, h: 1, solid: true },
  { id: 'ht-2a', kind: 'chair', x: 21, y: 20, w: 1, h: 1, solid: false, sittable: true },
  { id: 'ht-2b', kind: 'chair', x: 23, y: 20, w: 1, h: 1, solid: false, sittable: true },
  { id: 'lounge-rug', kind: 'rug', x: 27, y: 16, w: 6, h: 5, solid: false, tint: 'rgba(61, 220, 151, 0.08)' },
  {
    id: 'activity-screen',
    kind: 'activity-screen',
    x: 28,
    y: 14,
    w: 3,
    h: 1,
    solid: true,
    interactiveId: 'activity-screen',
    label: 'Room Standup Screen',
    hint: 'View recent room activity feed',
  },
  { id: 'lounge-sofa', kind: 'sofa', x: 28, y: 19, w: 4, h: 1, solid: true },
  { id: 'p-7', kind: 'plant', x: 34, y: 15, w: 1, h: 1, solid: true },
  { id: 'p-8', kind: 'plant', x: 34, y: 22, w: 1, h: 1, solid: true },
];

const solidGrid = new Uint8Array(MAP_COLS * MAP_ROWS);
const chairSet = new Set<string>();

for (const prop of MAP_PROPS) {
  for (let py = prop.y; py < prop.y + prop.h; py += 1) {
    for (let px = prop.x; px < prop.x + prop.w; px += 1) {
      if (px < 0 || px >= MAP_COLS || py < 0 || py >= MAP_ROWS) continue;
      if (prop.solid) solidGrid[py * MAP_COLS + px] = 1;
      if (prop.sittable) chairSet.add(`${px},${py}`);
    }
  }
}

export function isWalkable(tx: number, ty: number): boolean {
  const x = Math.round(tx);
  const y = Math.round(ty);
  if (x < 0 || x >= MAP_COLS || y < 0 || y >= MAP_ROWS) return false;
  return solidGrid[y * MAP_COLS + x] === 0;
}

export function isChairTile(tx: number, ty: number): boolean {
  return chairSet.has(`${Math.round(tx)},${Math.round(ty)}`);
}

export function zoneAt(tx: number, ty: number): MapZone | null {
  const x = Math.round(tx);
  const y = Math.round(ty);
  for (const zone of MAP_ZONES) {
    if (x >= zone.x1 && x <= zone.x2 && y >= zone.y1 && y <= zone.y2) {
      return zone;
    }
  }
  return null;
}

export function nearestInteractiveObject(tx: number, ty: number): MapProp | null {
  let best: MapProp | null = null;
  let bestDist = 2.15;
  for (const prop of MAP_PROPS) {
    if (!prop.interactiveId) continue;
    const cx = prop.x + prop.w / 2 - 0.5;
    const cy = prop.y + prop.h / 2 - 0.5;
    const dist = Math.hypot(tx - cx, ty - cy);
    if (dist <= bestDist) {
      bestDist = dist;
      best = prop;
    }
  }
  return best;
}

export function findTilePath(
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
): { x: number; y: number }[] {
  const sx = Math.round(fromX);
  const sy = Math.round(fromY);
  const gx = Math.round(toX);
  const gy = Math.round(toY);
  if (sx === gx && sy === gy) return [];
  if (!isWalkable(gx, gy)) return [];

  const total = MAP_COLS * MAP_ROWS;
  const visited = new Uint8Array(total);
  const parent = new Int32Array(total).fill(-1);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const startIdx = sy * MAP_COLS + sx;
  const goalIdx = gy * MAP_COLS + gx;
  visited[startIdx] = 1;
  queue[tail++] = startIdx;

  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (head < tail) {
    const curr = queue[head++];
    if (curr === goalIdx) {
      const path: { x: number; y: number }[] = [];
      let p = curr;
      while (p !== startIdx && p !== -1) {
        path.push({ x: p % MAP_COLS, y: Math.floor(p / MAP_COLS) });
        p = parent[p];
      }
      path.reverse();
      return path;
    }
    const cx = curr % MAP_COLS;
    const cy = Math.floor(curr / MAP_COLS);
    for (const [dx, dy] of dirs) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx < 0 || nx >= MAP_COLS || ny < 0 || ny >= MAP_ROWS) continue;
      const nIdx = ny * MAP_COLS + nx;
      if (visited[nIdx] || solidGrid[nIdx] === 1) continue;
      visited[nIdx] = 1;
      parent[nIdx] = curr;
      queue[tail++] = nIdx;
    }
  }
  return [];
}

/**
 * Computes Gather-style spatial proximity & audio gain (0..1) between two positions.
 * - If either participant is in a Private Space, only participants in that SAME Private Space hear at 1.0.
 * - Otherwise, distance within PROXIMITY_RADIUS attenuates smoothly from 1.0 down to 0.0.
 */
export function computeSpatialAudio(
  me: { x: number; y: number; zone: string | null },
  other: { x: number; y: number; zone: string | null },
): { inRange: boolean; gain: number; distance: number } {
  const meZone = MAP_ZONES.find((z) => z.id === me.zone) ?? zoneAt(me.x, me.y);
  const otherZone = MAP_ZONES.find((z) => z.id === other.zone) ?? zoneAt(other.x, other.y);
  const distance = Math.hypot(me.x - other.x, me.y - other.y);

  if (meZone?.private || otherZone?.private) {
    const samePrivate = Boolean(meZone?.id && meZone.id === otherZone?.id);
    return {
      inRange: samePrivate,
      gain: samePrivate ? 1 : 0,
      distance,
    };
  }

  if (distance <= 2.2) return { inRange: true, gain: 1, distance };
  if (distance <= PROXIMITY_RADIUS) {
    const ratio = 1 - (distance - 2.2) / (PROXIMITY_RADIUS - 2.2);
    return { inRange: true, gain: Math.max(0.18, Math.min(1, ratio)), distance };
  }
  return { inRange: false, gain: 0, distance };
}
