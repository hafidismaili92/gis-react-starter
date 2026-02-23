import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/constants/queryKeys';
import { geoserverApi } from '@/api/geoserver.api';
import type { LayerConfig } from '@/types/map.types';

export function useGeoServerLayers() {
  return useQuery({
    queryKey: queryKeys.layers.capabilities,
    queryFn: async (): Promise<LayerConfig[]> => {
      const { data } = await geoserverApi.getLayers();
      const layers = data.layers?.layer ?? [];
      return layers.map((l) => ({
        id: l.name,
        name: l.name.split(':').pop() ?? l.name,
        workspace: l.name.split(':')[0] ?? 'default',
        type: 'wms' as const,
        visible: true,
        opacity: 1,
      }));
    },
    staleTime: 10 * 60 * 1000,
  });
}
