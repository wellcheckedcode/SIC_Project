import React from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import crimeDataRaw from '../crime-data.geojson?raw';
import L from 'leaflet'; // Import L for L.circleMarker
import Routing from './Routing';

const crimeData = JSON.parse(crimeDataRaw);

const SafetyMap = () => {
  const mapCenter = [26.8467, 80.9462];

  const pointToLayer = (feature, latlng) => {
    const { severity } = feature.properties;
    const radius = severity * 2;
    const color = severity > 7 ? '#d90429' : (severity > 5 ? '#f77f00' : '#fca311');

    return L.circleMarker(latlng, {
      radius: radius,
      fillColor: color,
      color: '#fff',
      weight: 1,
      opacity: 1,
      fillOpacity: 0.7
    });
  };

  const onEachFeature = (feature, layer) => {
    if (feature.properties) {
      const { areaName, crimeType, description } = feature.properties;
      layer.bindPopup(`
        <h3>${areaName}</h3>
        <p><strong>Crime Type:</strong> ${crimeType}</p>
        <p>${description}</p>
      `);
    }
  };

  return (
    <MapContainer center={mapCenter} zoom={13} style={{ height: '100vh', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <GeoJSON 
        data={crimeData} 
        pointToLayer={pointToLayer} 
        onEachFeature={onEachFeature} 
      />
      <Routing/>
    </MapContainer>
  );
};

export default SafetyMap;