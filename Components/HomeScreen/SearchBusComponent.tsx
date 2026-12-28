import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { View, TextInput } from "react-native";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";

const SearchBusComponent = () => {
  const [inputDestination, setInputDestination] = useState<string>("");
  const onMicPressHandler = () => {
    alert("Mic Icon Pressed");
  };
  const onSearchIconPressHandler = () => {
    alert("Search Icon Pressed");
  };

  const onUserInputHandler = (text: string) => {
    setInputDestination(text);
  };

  // deBounce Login In Here...!
  useEffect(() => {
    const query = inputDestination.trim();

    if (query.length < 2) return;

    const timeOut = setTimeout(() => {
      console.log("Search for", query);
    }, 400);

    return () => clearInterval(timeOut);
  }, [inputDestination]);

  return (
    <View className="bg-white ">
      <GooglePlacesAutocomplete
        currentLocation={true}
        placeholder="Where are you going?"
        textInputProps={{
          placeholderTextColor: "black",
        }}
        isNewPlacesAPI={true}
        fetchDetails={true}
        fields="id,location,formattedAddress"
        minLength={3}
        debounce={300}
        requestUrl={{
          useOnPlatform: "all",
          url: "https://places.googleapis.com",
          headers: {
            "Content-Type": "application/json",
          },
        }}
        query={{
          key: process.env.EXPO_PUBLIC_GOOGLE_PLACES_API_KEY,
          language: "en",
          locationRestriction: {
            rectangle: {
              low: {
                latitude: 15.8,
                longitude: 77.2,
              },
              high: {
                latitude: 19.95,
                longitude: 81.35,
              },
            },
          },
        }}
        onPress={(suggestion, details) => {
          console.log("Place suggestions:", suggestion);
          console.log("Place details:", details);
        }}
        onFail={(error) => {
          console.warn("Google Places error:", error);
        }}
        nearbyPlacesAPI="GoogleReverseGeocoding"
        styles={{
          textInputContainer: {
            borderWidth: 1,
            borderColor: "lightgrey",
            borderRadius: 5,
            marginHorizontal: 8,
          },
        }}
        renderLeftButton={() => {
          return (
            <View className="bg-slate-100 justify-center align-middle pl-2 pr-3 rounded-r-lg ">
              <Ionicons name="search-circle-outline" size={28} color="#666968" />
            </View>
          );
        }}
        renderRightButton={() => {
          return (
            <View className="bg-slate-100 justify-center align-middle pl-2 pr-3 rounded-r-lg ">
              <Ionicons name="close-circle-outline" size={28} color="#666968" />
            </View>
          );
        }}
      />

      <View className="flex-row mx-2 mb-2 hidden">
        <View className="bg-slate-100 justify-center align-middle pl-2 pr-3 rounded-l-lg">
          <Ionicons name="search-circle-outline" size={28} color="#666968" onPress={onSearchIconPressHandler} />
        </View>
        <View className="flex-1">
          <TextInput
            className="bg-slate-100 text-base py-4"
            placeholder="Where are you going?"
            placeholderTextColor="black"
            style={{ color: "black" }}
            onChangeText={onUserInputHandler}
          />
        </View>
        <View className="bg-slate-100 justify-center align-middle pl-2 pr-3 rounded-r-lg ">
          <Ionicons name="navigate-circle-outline" size={28} color="#666968" onPress={onMicPressHandler} />
        </View>
      </View>
    </View>
  );
};

export default SearchBusComponent;
