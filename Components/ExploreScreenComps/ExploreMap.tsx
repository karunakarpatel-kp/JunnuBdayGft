import { View } from "react-native";
import { GoogleMaps } from "expo-maps";
import GetUserLocation from "Components/Common/GetUserLocation";

const ExploreMap = () => {
  return (
    <View className="flex-1">
      <GetUserLocation />
      <GoogleMaps.View
        style={{ flex: 1 }}
        markers={[
          {
            coordinates: { latitude: 17.922822, longitude: 79.888264 },
          },
        ]}
        cameraPosition={{
          coordinates: { latitude: 17.922822, longitude: 79.888264 },
          zoom: 16,
        }}
      />
    </View>
  );
};

export default ExploreMap;
