import { GoogleMaps } from "expo-maps";
import { GoogleMapsColorScheme } from "node_modules/expo-maps/build/google/GoogleMaps.types";
import { View, StyleSheet } from "react-native";
import { customMapStyling } from "../Common/customMapStyling";
import { useImage } from "expo-image";

interface MapViewProps {
  coordinates: {
    latitude: number | undefined;
    longitude: number | undefined;
  };
  zoom: number | 0;
}

const MapView = (props: MapViewProps) => {
  const { zoom, coordinates } = props;
  const customMapIcon = useImage(
    require("../../assets/BusIcons/dotMarker.svg"),
    {
      maxHeight: 35,
      maxWidth: 35,
    },
  );
  return (
    <View className="flex-1">
      <GoogleMaps.View
        style={styles.mapContainer}
        cameraPosition={{
          coordinates: coordinates,
          zoom: zoom,
        }}
        markers={[
          {
            coordinates: coordinates,
            icon: customMapIcon ?? undefined,
            anchor: { x: 0.5, y: 0.5 },
          },
        ]}
        colorScheme={GoogleMapsColorScheme.LIGHT}
        uiSettings={
          {
            // compassEnabled: true,
            // myLocationButtonEnabled: true,
            // mapToolbarEnabled: true,
            // zoomControlsEnabled: false,
            // tiltGesturesEnabled: false,
          }
        }
        properties={{
          mapType: GoogleMaps.MapType.NORMAL,
          isMyLocationEnabled: true,
          mapStyleOptions: {
            json: JSON.stringify(customMapStyling),
          },
        }}
      />
    </View>
  );
};

export default MapView;

const styles = StyleSheet.create({
  mapContainer: {
    flex: 1,
  },
});
