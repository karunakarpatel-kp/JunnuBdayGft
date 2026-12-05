// Uber/Rapido-inspired light map style for expo-maps (Google Maps on Android)
// TRANSIT-FOCUSED: Maximum visibility for bus stations & transit stations
// Uses ONLY valid Google Maps featureType values per official documentation
// Google controls which POI and bus-stop labels appear at each zoom level.
export const lightMapStyle = [
  // Base text styling
  {
    featureType: "all",
    elementType: "labels.text.fill",
    stylers: [{ color: "#4a4a4a" }],
  },
  {
    featureType: "all",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#ffffff" }, { weight: 2 }],
  },

  // Administrative - ONLY cities
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative.locality",
    elementType: "labels",
    stylers: [{ visibility: "on" }, { weight: 0.8 }, { color: "#333333" }],
  },
  {
    featureType: "administrative.neighborhood",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },

  // Landscape - clean
  {
    featureType: "landscape",
    elementType: "all",
    stylers: [{ color: "#fafafa" }],
  },
  {
    featureType: "landscape.man_made",
    elementType: "all",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "landscape.natural",
    elementType: "all",
    stylers: [{ visibility: "off" }],
  },

  // Show Google's built-in places, including attractions, restaurants and shops.
  {
    featureType: "poi",
    elementType: "all",
    stylers: [{ visibility: "on" }],
  },

  // Roads - readable labels
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#e0e0e0" }],
  },
  {
    featureType: "road",
    elementType: "labels",
    stylers: [{ visibility: "on" }, { color: "#5a5a5a" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#5a5a5a" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#ffffff" }, { weight: 3 }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#fff8e1" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#ffe0b2" }],
  },
  {
    featureType: "road.highway",
    elementType: "labels",
    stylers: [{ visibility: "on" }, { color: "#4e342e" }],
  },
  {
    featureType: "road.highway",
    elementType: "labels.text.fill",
    stylers: [{ color: "#4e342e" }],
  },
  {
    featureType: "road.highway",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#ffffff" }, { weight: 3 }],
  },
  {
    featureType: "road.arterial",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "road.arterial",
    elementType: "labels",
    stylers: [{ visibility: "on" }, { color: "#5a5a5a" }],
  },
  {
    featureType: "road.arterial",
    elementType: "labels.text.fill",
    stylers: [{ color: "#5a5a5a" }],
  },
  {
    featureType: "road.arterial",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#ffffff" }, { weight: 3 }],
  },
  {
    featureType: "road.local",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "road.local",
    elementType: "labels",
    stylers: [{ visibility: "on" }, { color: "#757575" }],
  },
  {
    featureType: "road.local",
    elementType: "labels.text.fill",
    stylers: [{ color: "#757575" }],
  },
  {
    featureType: "road.local",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#ffffff" }, { weight: 2.5 }],
  },

  // ===== TRANSIT / BUS STATIONS - MAXIMUM VISIBILITY =====
  // Transit lines
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#e3f2fd" }, { weight: 2 }],
  },
  {
    featureType: "transit.line",
    elementType: "geometry",
    stylers: [{ visibility: "on" }, { color: "#90caf9" }, { weight: 2 }],
  },
  {
    featureType: "transit.line",
    elementType: "labels",
    stylers: [{ visibility: "on" }, { color: "#1565c0" }, { weight: 1.5 }],
  },

  // All transit stations
  {
    featureType: "transit.station",
    elementType: "all",
    stylers: [{ visibility: "on" }],
  },
  {
    featureType: "transit.station",
    elementType: "labels",
    stylers: [{ visibility: "on" }, { color: "#392474" }],
  },
  {
    featureType: "transit.station",
    elementType: "labels.text.fill",
    stylers: [{ color: "#392474" }, { weight: 1.2 }],
  },
  {
    featureType: "transit.station",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#ffffff" }, { weight: 4 }],
  },
  {
    featureType: "transit.station",
    elementType: "labels.icon",
    stylers: [
      { visibility: "on" },
      { saturation: -20 },
      { lightness: -10 },
      { weight: 1.5 },
    ],
  },

  // PRIORITY: Bus stations (major terminals) - MOST PROMINENT
  {
    featureType: "transit.station.bus",
    elementType: "all",
    stylers: [{ visibility: "on" }],
  },
  {
    featureType: "transit.station.bus",
    elementType: "labels",
    stylers: [{ visibility: "on" }, { color: "#392474" }],
  },
  {
    featureType: "transit.station.bus",
    elementType: "labels.text.fill",
    stylers: [{ color: "#392474" }, { weight: 1.5 }],
  },
  {
    featureType: "transit.station.bus",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#ffffff" }, { weight: 5 }],
  },
  {
    featureType: "transit.station.bus",
    elementType: "labels.icon",
    stylers: [
      { visibility: "on" },
      { saturation: -10 },
      { lightness: -15 },
      { weight: 2 },
    ],
  },

  // Water
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#e1f5fe" }],
  },
  {
    featureType: "water",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
];

export type MapStyle = typeof lightMapStyle;
