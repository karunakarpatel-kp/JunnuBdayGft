import { GoogleMaps } from "expo-maps";
import {
  GoogleMapsColorScheme,
  GoogleMapsViewType,
} from "./../../node_modules/expo-maps/build/google/GoogleMaps.types";
import { View, StyleSheet, Pressable } from "react-native";
import { customMapStyling } from "../Common/customMapStyling";
import { useImage } from "expo-image";
import { useRef } from "react";
import { Ionicons } from "@expo/vector-icons";

interface MapViewProps {
  coordinates: {
    latitude: number | undefined;
    longitude: number | undefined;
  };
  zoom: number | 0;
}

const MapView = (props: MapViewProps) => {
  const mapRef = useRef<GoogleMapsViewType>(null);
  const { zoom, coordinates } = props;

  const customMapIcon = useImage(require("../../assets/BusIcons/dotMarker.svg"), {
    maxHeight: 35,
    maxWidth: 35,
  });

  const onLocationPressHandler = () => {
    const getToUserLocation = mapRef.current?.setCameraPosition({
      coordinates: coordinates,
      zoom: zoom,
    });
    return getToUserLocation;
  };

  return (
    <View className="flex-1 relative">
      <GoogleMaps.View
        ref={mapRef}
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
        uiSettings={{
          // compassEnabled: true,
          // myLocationButtonEnabled: true,
          // mapToolbarEnabled: true,
          zoomControlsEnabled: false,
          // tiltGesturesEnabled: false,
        }}
        properties={{
          mapType: GoogleMaps.MapType.NORMAL,
          isMyLocationEnabled: false,
          mapStyleOptions: {
            json: JSON.stringify(customMapStyling),
          },
        }}
        contentPadding={{
          bottom: 0,
        }}
      />

      <View className="absolute top-[45%] right-10 z-50 ">
        <Pressable onPress={onLocationPressHandler} className="bg-white p-2 rounded-full mb-5">
          <Ionicons name="locate-outline" size={24} color="#392475" aria-label="Your location" />
        </Pressable>
        <Pressable onPress={onLocationPressHandler} className="bg-white p-2 rounded-full hidden">
          <Ionicons name="compass-outline" size={24} color="#392475" aria-label="Your location" />
        </Pressable>
      </View>
    </View>
  );
};

export default MapView;

const styles = StyleSheet.create({
  mapContainer: {
    flex: 1,
  },
});
