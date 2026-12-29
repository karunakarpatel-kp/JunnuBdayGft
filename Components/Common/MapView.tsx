import { GoogleMaps } from "expo-maps";
import { View, StyleSheet, Pressable } from "react-native";
import { useImage } from "expo-image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useAppDispatch, useAppSelector } from "@Store/CentralStore";
import { callUserLocationAccessService } from "@Store/Slices/userLocationSlice";

interface MapViewProps {
  coordinates: {
    latitude: number | undefined;
    longitude: number | undefined;
  };
  zoom: number;
}

function validCoordinates(point: {
  latitude: unknown;
  longitude: unknown;
}): point is { latitude: number; longitude: number } {
  return (
    typeof point.latitude === "number" &&
    Number.isFinite(point.latitude) &&
    Math.abs(point.latitude) <= 90 &&
    typeof point.longitude === "number" &&
    Number.isFinite(point.longitude) &&
    Math.abs(point.longitude) <= 180
  );
}

const MapView = (props: MapViewProps) => {
  const { zoom, coordinates } = props;
  const mapRef = useRef<GoogleMaps.MapView>(null);
  const [mapReady, setMapReady] = useState(false);
  const { latitude, longitude } = coordinates;

  useEffect(() => {
    const point = { latitude, longitude };
    if (!mapReady || !validCoordinates(point)) return;
    void mapRef.current
      ?.setCameraPosition({ coordinates: point, zoom, duration: 300 })
      .catch((error) => console.warn("Could not center map", error));
  }, [mapReady, latitude, longitude, zoom]);

  const dispatch = useAppDispatch();
  const latestUserLocationServiceStatus = useAppSelector((state) => state.userLocation.userLocationAccess);
  const latestUserLocationServiceCoords = useAppSelector((state) => state.userLocation.coordinates);
  const nearbyBusList = useAppSelector((state) => state.nearByBusSlice.data);

  const customMapIcon = useImage(require("../../assets/BusIcons/dotMarker.svg"), {
    maxHeight: 35,
    maxWidth: 35,
  });

  // Map markers require a native image reference, not a React element.
  const busIcon = useImage(require("../../assets/BusIcons/busIcon.svg"), {
    maxHeight: 55,
    maxWidth: 55,
  });

  const busMarkers = useMemo<GoogleMaps.Marker[]>(
    () =>
      nearbyBusList
        .filter((bus) => validCoordinates({ latitude: bus.lat, longitude: bus.lon }))
        .map((bus) => ({
          id: `bus-${bus.bus}`,
          coordinates: {
            latitude: bus.lat,
            longitude: bus.lon,
          },
          icon: busIcon ?? undefined,
          anchor: { x: 0.5, y: 0.5 },
          title: bus.bus,
        })),
    [nearbyBusList, busIcon],
  );

  const onLocationPressHandler = async () => {
    try {
      const point = await dispatch(callUserLocationAccessService()).unwrap();
      if (mapReady && validCoordinates(point)) {
        await mapRef.current?.setCameraPosition({ coordinates: point, duration: 300, zoom });
      }
    } catch (error) {
      console.warn("Could not show current location", error);
    }
  };

  return (
    <View className="flex-1 relative">
      <GoogleMaps.View
        ref={mapRef}
        onMapLoaded={() => setMapReady(true)}
        style={styles.mapContainer}
        cameraPosition={
          validCoordinates(coordinates)
            ? {
                coordinates: coordinates,
                zoom: zoom,
              }
            : undefined
        }
        markers={[
          ...busMarkers,
          ...(validCoordinates(coordinates)
            ? [
                {
                  id: "user-location",
                  coordinates: coordinates,
                  icon: customMapIcon ?? undefined,
                  anchor: { x: 0.5, y: 0.5 },
                },
              ]
            : []),
        ]}

        colorScheme={GoogleMaps.MapColorScheme.LIGHT}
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
          // mapStyleOptions: {
          //    json: JSON.stringify(customMapStyling),
          // },
        }}
        contentPadding={{
          bottom: 0,
        }}
      />

      <View className="absolute  right-10 bottom-10 z-50 ">
        <Pressable onPress={onLocationPressHandler} className="bg-white p-2 rounded-full mb-5">
          {latestUserLocationServiceCoords.latitude !== undefined &&
          latestUserLocationServiceStatus.status === "PENDING" ? (
            <Ionicons
              name="refresh-circle-outline"
              className="animate-spin"
              size={24}
              color="green"
              aria-label="Fetching your location"
            />
          ) : (
            <Ionicons name="locate-outline" size={24} color="#392475" aria-label="Your location" />
          )}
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
