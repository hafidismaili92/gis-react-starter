const GS_URL = import.meta.env.VITE_GEOSERVER_URL;

export const geoserverService = {
  wmsUrl: () => `${GS_URL}/wms`,

  wfsUrl: (workspace: string, layerName: string, outputFormat = 'application/json') =>
    `${GS_URL}/wfs?service=WFS&version=2.0.0&request=GetFeature` +
    `&typeNames=${workspace}:${layerName}&outputFormat=${encodeURIComponent(outputFormat)}`,

  vectorTileUrl: (workspace: string, layerName: string) =>
    `${GS_URL}/gwc/service/tms/1.0.0/${workspace}:${layerName}` +
    `@EPSG:3857@pbf/{z}/{x}/{-y}.pbf`,

  wmsGetFeatureInfoUrl: (
    workspace: string,
    layerName: string,
    bbox: string,
    width: number,
    height: number,
    x: number,
    y: number,
  ) =>
    `${GS_URL}/wms?service=WMS&version=1.1.1&request=GetFeatureInfo` +
    `&layers=${workspace}:${layerName}&query_layers=${workspace}:${layerName}` +
    `&info_format=application/json&bbox=${bbox}&width=${width}&height=${height}` +
    `&x=${x}&y=${y}&srs=EPSG:3857`,
};
