import { useMap } from 'react-leaflet';
import { useEffect } from 'react';

interface MarkerScalerProps {
    onZoomChange: (zoom: number) => void;
}

const MarkerScaler = ({ onZoomChange }: MarkerScalerProps) => {
    const map = useMap();

    useEffect(() => {
        const handleZoom = () => {
            onZoomChange(map.getZoom());
        };

        map.on('zoomend', handleZoom);

        return () => {
            map.off('zoomend', handleZoom);
        };
    }, [map, onZoomChange]);

    return null;
};

export default MarkerScaler;