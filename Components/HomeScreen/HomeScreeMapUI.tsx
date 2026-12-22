import MapView from "@Components/Common/MapView";
import { TextInput, View } from "react-native";

import { useAppSelector } from "@Store/CentralStore";
import { Ionicons } from "@expo/vector-icons";

const HomeScreenMapUI = () => {
  const PrsntUserLocation = useAppSelector((state) => state.userLocation.PrsntUserLocation);

  return (
    <View className="flex-1">
      <MapView
        zoom={16}
        coordinates={{
          latitude: PrsntUserLocation.latitude,
          longitude: PrsntUserLocation.longitude,
        }}
      />
      <View className="flex-row bg-white absolute top-20 right-0 left-0 w-[220px]  ml-4 rounded-xl">
        <View className=" justify-center align-middle pl-2 pr-3 rounded-l-lg">
          <Ionicons name="location-outline" size={24} color="green" />
        </View>
        <View className="flex-1">
          <TextInput
            className="text-base "
            placeholder="Narsampet, Telangana"
            placeholderTextColor="black"
            style={{ color: "black" }}
          />
        </View>
        <View className="justify-center align-middle pl-2 pr-3 rounded-r-lg">
          <Ionicons name="pin-sharp" size={20} color="#392475" />
        </View>
      </View>
    </View>
  );
};

export default HomeScreenMapUI;
