import MapView from "Components/Common/MapView";
import { View } from "react-native";

import { useAppSelector } from "Store/CentralStore";

const HomeScreenMapUI = () => {
  const PrsntUserLocation = useAppSelector(
    (state) => state.userLocation.PrsntUserLocation,
  );

  return (
    <View className="flex-1">
      <MapView
        zoom={16}
        coordinates={{
          latitude: PrsntUserLocation.latitude,
          longitude: PrsntUserLocation.longitude,
        }}
      />
    </View>
  );
};

export default HomeScreenMapUI;
