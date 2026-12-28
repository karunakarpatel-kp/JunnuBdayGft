import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { GooglePlacesAutocomplete, GooglePlacesAutocompleteRef } from "react-native-google-places-autocomplete";
import Animated from "react-native-reanimated";

const OriginTextField = () => {
  const [userSelectedOrigin, setUserSelectedOrigin] = useState<any>(undefined);
  const googlePlacesRef = useRef<GooglePlacesAutocompleteRef>(null);

  const onPressInputField = ({ data, detail }: any) => {
    const formattedAddress = detail.formattedAddress;
    const coordinates = detail.location;
    const userOriginData = { formattedAddress, coordinates };
    setUserSelectedOrigin(userOriginData);
  };

  const onclearBtnPrsHandler = () => {
    googlePlacesRef.current?.clear();
    googlePlacesRef.current?.focus();
    setUserSelectedOrigin(undefined);
  };

  console.log(userSelectedOrigin);

  return (
    <Animated.View className="border border-red-500 p-5">
      <GooglePlacesAutocomplete
        ref={googlePlacesRef}
        isNewPlacesAPI={true}
        isRowScrollable={true}
        fetchDetails={true}
        debounce={300}
        minLength={3}
        requestUrl={{
          useOnPlatform: "all",
          url: "https://places.googleapis.com",
          headers: { "Content-Type": "application/json" },
        }}
        fields="id,location,formattedAddress"
        // fields="*"
        query={{
          key: process.env.EXPO_PUBLIC_GOOGLE_PLACES_API_KEY,
          language: "en",
        }}
        onPress={(data, detail) => onPressInputField({ data, detail })}
        onFail={(error) => {
          console.log(error);
        }}
        textInputProps={{
          placeholder: "Where are you going?",
          placeholderTextColor: "black",
          className: "my-1",
        }}
        renderLeftButton={() => {
          return (
            <View className="bg-slate-100 justify-center align-middle pl-2 pr-3 rounded-l-lg ">
              <Ionicons name="search-circle-outline" size={28} color="#666968" />
            </View>
          );
        }}
        renderRightButton={() => {
          return (
            <Pressable
              className="bg-slate-100 justify-center align-middle pl-2 pr-3 rounded-r-lg "
              onPress={onclearBtnPrsHandler}
            >
              <Ionicons name="close-circle-outline" size={28} color="#666968" />
            </Pressable>
          );
        }}
        styles={styles}
      />
    </Animated.View>
  );
};

export default OriginTextField;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  textInputContainer: {
    flexDirection: "row",
    backgroundColor: "#F1F5F9",
    borderRadius: 5,
    // backgroundColor: "#F8FAFC",
  },
  textInput: {
    fontSize: 15,
    flex: 1,
    color: "black",
    // backgroundColor: "#F1F5F9",
    backgroundColor: "#F8FAFC",
    paddingVertical: 8,
  },
  poweredContainer: {
    justifyContent: "flex-end",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "green",
    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,
    // borderColor: "#c8c7cc",
  },
  powered: {},
  listView: {},
  row: {
    backgroundColor: "#FFFFFF",
    padding: 13,
    height: 44,
    flexDirection: "row",
  },
  separator: {
    height: 0.5,
    backgroundColor: "#c8c7cc",
  },
  description: {},
  loader: {
    flexDirection: "row",
    justifyContent: "flex-end",
    height: 20,
    borderWidth: 2,
  },
});
