import { TextInput, View } from "react-native";
import { useAppDispatch, useAppSelector } from "@Store/CentralStore";
import { Ionicons } from "@expo/vector-icons";
import MapView from "@Components/Common/MapView";
import { sendUserMasterData } from "@Store/Slices/User/userMasterSlice";
import { useEffect } from "react";

const HomeScreenMapUI = () => {
  const userLocationCoordinates = useAppSelector((state) => state.userLocation.coordinates);
  const dispatch = useAppDispatch();

  // Send the user's data to centralStore.
  useEffect(() => {
    dispatch(
      sendUserMasterData({
        userLatitude: userLocationCoordinates.latitude,
        userLongitude: userLocationCoordinates.longitude,
        userAccuracy: userLocationCoordinates.accuracy,
        userAltitude: userLocationCoordinates.altitude,
        userAltitudeAccuracy: userLocationCoordinates.altitudeAccuracy,
        userHeading: userLocationCoordinates.heading,
        userSpeed: userLocationCoordinates.speed,
      }),
    );
  }, [dispatch, userLocationCoordinates]);

  return (
    <View className="flex-1">
      <MapView
        zoom={17}
        coordinates={{
          latitude: userLocationCoordinates.latitude,
          longitude: userLocationCoordinates.longitude,
        }}
      />
      <View className="flex-row bg-white absolute top-20 right-0 left-0 w-[220px]  ml-4 rounded-xl">
        <View className=" justify-center align-middle pl-2 pr-3 rounded-l-lg">
          <Ionicons name="location-outline" size={24} color="green" />
        </View>
        <View className="flex-1">
          <TextInput className="text-base " placeholder="Narsampet, Telangana" placeholderTextColor="black" />
        </View>
        <View className="justify-center align-middle pl-2 pr-3 rounded-r-lg">
          <Ionicons name="pin-sharp" size={20} color="#392475" />
        </View>
      </View>
    </View>
  );
};

export default HomeScreenMapUI;
