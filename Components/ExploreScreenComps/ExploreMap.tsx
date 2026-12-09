import MapView from "Components/Common/MapView";
import { View } from "react-native";
import { useAppSelector } from "Store/CentralStore";

const ExploreMap = () => {
  const userLocation = useAppSelector(
    (state) => state.userLocation.PrsntUserLocation,
  );
  return (
    <View className="flex-1">
      <MapView zoom={17} coordinates={userLocation} />
    </View>
  );
};

export default ExploreMap;
