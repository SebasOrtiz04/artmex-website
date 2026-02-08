import React from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';

function Map({ latitude, longitude }) {
  const mapStyle = {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  };

  const containerStyle = {
    width: '500px',
    height: '400px',
    border: '1px solid black',
    position: 'relative',
    overflow: 'hidden',
  };

  return (
    <div style={containerStyle}>
      <MapContainer center={[latitude, longitude]} zoom={13} style={mapStyle}>
        <TileLayer
          attribution="Map data &copy; <a href='https://www.openstreetmap.org/'>OpenStreetMap</a> contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[latitude, longitude]} />
      </MapContainer>
    </div>
  );
}

export default Map;
