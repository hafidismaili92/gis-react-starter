import { transform } from 'ol/proj';
import type { Coordinate } from 'ol/coordinate';
import type { Extent } from 'ol/extent';

export function toLonLat(coord: Coordinate): Coordinate {
  return transform(coord, 'EPSG:3857', 'EPSG:4326');
}

export function toMercator(coord: Coordinate): Coordinate {
  return transform(coord, 'EPSG:4326', 'EPSG:3857');
}

export function formatCoordinate(coord: Coordinate, decimals = 6): string {
  return `${coord[0].toFixed(decimals)}, ${coord[1].toFixed(decimals)}`;
}

export function extentToWkt(extent: Extent): string {
  const [minX, minY, maxX, maxY] = extent;
  return `POLYGON((${minX} ${minY},${maxX} ${minY},${maxX} ${maxY},${minX} ${maxY},${minX} ${minY}))`;
}
