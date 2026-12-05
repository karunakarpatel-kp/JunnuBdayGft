import { View } from "react-native";
import { GoogleMaps } from "expo-maps";

const HYDERABAD_COORDINATE = {
  latitude: 17.385,
  longitude: 78.4867,
};

const ExploreScreen = () => {
  return (
    <View className="flex flex-1">
      <View className="flex-1">
        <GoogleMaps.View
          style={{ flex: 1 }}
          cameraPosition={{
            coordinates: HYDERABAD_COORDINATE,
            zoom: 14,
          }}
          markers={[
            {
              id: "hyderabad",
              coordinates: HYDERABAD_COORDINATE,
              title: "Hyderabad",
              snippet: "Initial map location",
            },
          ]}
          uiSettings={{
            compassEnabled: true,
            zoomControlsEnabled: true,
            myLocationButtonEnabled: true,
          }}
        />
      </View>
    </View>
  );
};

export default ExploreScreen;
