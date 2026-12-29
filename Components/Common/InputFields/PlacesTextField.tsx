import { Ionicons } from "@expo/vector-icons";
import { BottomSheetTextInput } from "@gorhom/bottom-sheet";
import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { GooglePlacesAutocomplete, GooglePlacesAutocompleteRef } from "react-native-google-places-autocomplete";
import Animated from "react-native-reanimated";

interface SelectedOrigin {
  formattedAddress: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

interface incomingProps {
  onPress: any;
  onFocus?: () => void;
  onComplete?: () => void;
}

const PlacesTextField = (props: incomingProps) => {
  const { onPress, onFocus, onComplete } = props;
  const [userSelectedOrigin, setUserSelectedOrigin] = useState<SelectedOrigin | null>(null);
  const googlePlacesRef = useRef<GooglePlacesAutocompleteRef>(null);

  const onPressInputField = ({ data, detail }: any) => {
    const formattedAddress = detail.formattedAddress;
    const coordinates = detail.location;
    const userOriginData = { formattedAddress, coordinates };
    setUserSelectedOrigin(userOriginData);
    onComplete?.();
  };

  const onclearBtnPrsHandler = () => {
    googlePlacesRef.current?.clear();
    googlePlacesRef.current?.focus();
    setUserSelectedOrigin(null);
  };

  useEffect(() => {
    if (userSelectedOrigin !== null) {
      onPress(userSelectedOrigin);
    }
    if (userSelectedOrigin === null) {
      onPress({
        coordinates: {
          latitude: null,
          longitude: null,
        },
        formattedAddress: null,
      });
    }
  }, [onPress, userSelectedOrigin]);

  return (
    <Animated.View className="px-5 py-2 ">
      <GooglePlacesAutocomplete
        ref={googlePlacesRef}
        isNewPlacesAPI={true}
        isRowScrollable={true}
        fetchDetails={true}
        debounce={300}
        minLength={3}
        keyboardShouldPersistTaps="handled"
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
          InputComp: BottomSheetTextInput,
          onFocus,
          onSubmitEditing: onComplete,
          returnKeyType: "done",
          placeholder: "Where are you going?",
          placeholderTextColor: "black",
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

export default PlacesTextField;

const styles = StyleSheet.create({
  container: {
    flex: 0,
    width: "100%",
  },
  textInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 48,
    backgroundColor: "#F1F5F9",
    borderRadius: 5,
    // backgroundColor: "#F8FAFC",
  },
  textInput: {
    height: 48,
    marginBottom: 0,
    fontSize: 15,
    flex: 1,
    color: "black",
    // backgroundColor: "#F1F5F9",
    backgroundColor: "#F8FAFC",
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  poweredContainer: {
    justifyContent: "flex-end",
    alignItems: "center",
    // borderColor: "#c8c7cc",
  },
  listView: {
    flexGrow: 0,
    maxHeight: 240,
    marginTop: 6,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderLeftWidth: 1,
    borderLeftColor: "#F1F5F9",
    borderRightColor: "#F1F5F9",
  },
  row: {
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  powered: {
    display: "none",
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
