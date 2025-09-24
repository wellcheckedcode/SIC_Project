import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

const Routing = () => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(26.8333, 80.9167), // Charbagh
        L.latLng(26.8467, 80.9462)  // Hazratganj
      ],
      routeWhileDragging: true,
      show: false,
      lineOptions: {
        styles: [{ color: '#007bff', opacity: 0.8, weight: 6 }]
      },
      addWaypoints: false,
      draggableWaypoints: false
    }).addTo(map);

    return () => map.removeControl(routingControl);
  }, [map]);

  return null;
};

export default Routing;