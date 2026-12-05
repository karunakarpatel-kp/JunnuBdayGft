import { View, Platform, Pressable, StyleSheet } from "react-native";
import { GoogleMaps, useLocationPermissions } from "expo-maps";
import { useImage } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { lightMapStyle } from "Theme/mapStyle";

export type MarkerType = "user" | "bus_stop" | "landmark" | "city";

interface BaseMarker {
  id?: string;
  coordinates?: { latitude: number; longitude: number };
  title?: string;
  snippet?: string;
  draggable?: boolean;
  showCallout?: boolean;
  type?: MarkerType;
}

interface MapViewProps {
  initialRegion?: {
    latitude: number;
    longitude: number;
    zoom?: number;
  };
  markers?: BaseMarker[];
  onMapPress?: (coordinates: { latitude: number; longitude: number }) => void;
  onMarkerPress?: (marker: GoogleMaps.Marker) => void;
  style?: any;
  showUserLocation?: boolean;
  followUserLocation?: boolean;
}

export default function MapView({
  initialRegion = { latitude: 17.385, longitude: 78.4867, zoom: 16 },
  markers = [],
  onMapPress,
  onMarkerPress,
  style,
  showUserLocation = false,
  followUserLocation = false,
}: MapViewProps) {
  const [permission, requestPermission] = useLocationPermissions();
  const isLocationGranted = showUserLocation && permission?.granted === true;

  // Load custom marker icons
  const userIcon = useImage(require("../../assets/BusIcons/dotMarker.svg"), {
    maxWidth: 32,
    maxHeight: 32,
  });

  const busStopIcon = useImage(
    require("../../assets/BusIcons/busStopMarker.svg"),
    { maxWidth: 36, maxHeight: 36 },
  );

  const landmarkIcon = useImage(
    require("../../assets/BusIcons/landmarkMarker.svg"),
    { maxWidth: 36, maxHeight: 36 },
  );

  const cityIcon = useImage(require("../../assets/BusIcons/cityMarker.svg"), {
    maxWidth: 40,
    maxHeight: 40,
  });

  // Map marker types to their respective icons
  const getIconForType = (type?: MarkerType) => {
    switch (type) {
      case "bus_stop":
        return busStopIcon;
      case "landmark":
        return landmarkIcon;
      case "city":
        return cityIcon;
      case "user":
      default:
        return userIcon;
    }
  };

  const formattedMarkers: GoogleMaps.Marker[] = markers.map((m) => ({
    ...m,
    icon: getIconForType(m.type) ?? undefined,
    anchor: { x: 0.5, y: 0.5 },
  }));

  if (Platform.OS === "android") {
    return (
      <View style={[{ flex: 1 }, style] as any}>
        <GoogleMaps.View
          style={{ flex: 1 }}
          cameraPosition={{
            coordinates: {
              latitude: initialRegion.latitude,
              longitude: initialRegion.longitude,
            },
            zoom: initialRegion.zoom,
          }}
          markers={formattedMarkers}
          onMapClick={
            onMapPress
              ? (event: any) => onMapPress(event.coordinates)
              : undefined
          }
          onMarkerClick={onMarkerPress}
          properties={{
            mapStyleOptions: {
              json: JSON.stringify(lightMapStyle),
            },
            isMyLocationEnabled: isLocationGranted,
          }}
          uiSettings={{
            compassEnabled: true,
            zoomControlsEnabled: false,
            mapToolbarEnabled: false,
            myLocationButtonEnabled: false,
            scrollGesturesEnabled: true,
            zoomGesturesEnabled: true,
            rotationGesturesEnabled: true,
            tiltGesturesEnabled: true,
          }}
        />

        {showUserLocation && !isLocationGranted && (
          <Pressable
            style={styles.locationButton}
            onPress={requestPermission}
            accessibilityRole="button"
            accessibilityLabel="Enable my location"
          >
            <Ionicons name="locate-outline" size={22} color="#392474" />
          </Pressable>
        )}
      </View>
    );
  }

  // iOS fallback using Apple Maps
  return (
    <View style={[{ flex: 1 }, style] as any}>
      <GoogleMaps.View
        style={{ flex: 1 }}
        cameraPosition={{
          coordinates: {
            latitude: initialRegion.latitude,
            longitude: initialRegion.longitude,
          },
          zoom: initialRegion.zoom,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  locationButton: {
    position: "absolute",
    right: 16,
    bottom: 24,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 6,
  },
});
