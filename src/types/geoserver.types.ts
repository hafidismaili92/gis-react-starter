export interface GeoServerLayer {
  name: string;
  href: string;
}

export interface WMSCapabilitiesLayer {
  Name: string;
  Title: string;
  Abstract?: string;
  BoundingBox: number[];
}
