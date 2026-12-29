import { GoogleMaps } from "expo-maps";
import {
  GoogleMapsColorScheme,
  GoogleMapsViewType,
} from "./../../node_modules/expo-maps/build/google/GoogleMaps.types";
import { View, StyleSheet, Pressable } from "react-native";
import { customMapStyling } from "../Common/customMapStyling";
import { useImage } from "expo-image";
import { useEffect, useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useAppDispatch, useAppSelector } from "@Store/CentralStore";
import { callUserLocationAccessService } from "@Store/Slices/userLocationSlice";

interface MapViewProps {
  coordinates: {
    latitude: number | undefined;
    longitude: number | undefined;
  };
  zoom: number | 0;
}

const MapView = (props: MapViewProps) => {
  const { zoom, coordinates } = props;
  const dispatch = useAppDispatch();
  const latestUserCoordinates = useAppSelector((state) => state.userLocation.coordinates);
  const latestUserLocationServiceStatus = useAppSelector((state) => state.userLocation.userLocationAccess);
  const userMasterData = useAppSelector((state) => state.userMasterSlice.userMasterData);
  const nearByBusesList = useAppSelector((state) => state.nearByBusSlice.data);

  const mapRef = useRef<GoogleMapsViewType>(null);

  const customMapIcon = useImage(require("../../assets/BusIcons/dotMarker.svg"), {
    maxHeight: 35,
    maxWidth: 35,
  });

  const busIcon = useImage(require("../../assets/BusIcons/deluxeBus.png"), {
    maxHeight: 45,
    maxWidth: 45,
  });

  const onLocationPressHandler = () => {
    dispatch(callUserLocationAccessService());
    if (latestUserLocationServiceStatus.status === "FULFILLED") {
      const getUserOnMap = mapRef.current?.setCameraPosition({
        coordinates: {
          latitude: latestUserCoordinates.latitude,
          longitude: latestUserCoordinates.longitude,
        },
        duration: 120,
        zoom: 15,
      });
      return getUserOnMap;
    }
  };

  const polyLineData = [
    {
      id: "Origin_Destination_PolyLine",
      coordinates: [
        {
          latitude: userMasterData.userOriginLatitude ? userMasterData.userOriginLatitude : undefined,
          longitude: userMasterData.userOriginLongitude ? userMasterData.userOriginLongitude : undefined,
        },
        {
          latitude: userMasterData.userDestinationLatitude ? userMasterData.userDestinationLatitude : undefined,
          longitude: userMasterData.userDestinationLongitude ? userMasterData.userDestinationLongitude : undefined,
        },
      ],
      color: "red",
      width: 2,
    },
  ];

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
            id: "user-location",
            coordinates: coordinates,
            icon: customMapIcon ?? undefined,
            anchor: { x: 0.5, y: 0.5 },
          },
          ...nearByBusesList.map((singleBus) => ({
            id: `bus-${singleBus.id} || singleBus.bus`,
            coordinates: {
              latitude: singleBus.lat,
              longitude: singleBus.lon,
            },
            icon: busIcon ?? undefined,
            anchor: { x: 0.5, y: 0.5 },
          })),
        ]}

        polylines={polyLineData}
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

      <View className="absolute  right-10 bottom-10 z-50 ">
        <Pressable onPress={onLocationPressHandler} className="bg-white p-2 rounded-full mb-5">
          {latestUserLocationServiceStatus.status === "PENDING" ? (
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
