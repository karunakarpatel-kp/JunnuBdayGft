import { View } from "react-native";
import { useAppSelector } from "@Store/CentralStore";
import MapView from "@Components/Common/MapView";

const ExploreMap = () => {
  const userLocation = useAppSelector((state) => state.userLocation.PrsntUserLocation);
  return (
    <View className="flex-1">
      <MapView zoom={17} coordinates={userLocation} />
    </View>
  );
};

export default ExploreMap;
