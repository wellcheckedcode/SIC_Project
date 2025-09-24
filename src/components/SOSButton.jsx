import React from 'react';
import './SOSButton.css'; // Import our new styles

const SOSButton = () => {

  const handleSOSClick = () => {
    // For now, this will just show an alert.
    // Later, we can make it send a location or call a number.
    alert('SOS Activated! Sending location to emergency contacts.');
  };

  return (
    <div className="sos-button-container">
      <button className="sos-button" onClick={handleSOSClick}>
        SOS
      </button>
    </div>
  );
};

export default SOSButton;