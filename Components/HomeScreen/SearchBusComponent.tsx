import { Ionicons } from "@expo/vector-icons";
import { View, TextInput } from "react-native";

const onMicPressHandler = () => {
  alert("Mic Pressed");
};

const onSearchIconPressHandler = () => {
  alert("Search Icon Pressed");
};

const SearchBusComponent = () => {
  return (
    <View className="bg-brandColor ">
      <View className="flex-row mx-5 mt-2 mb-3">
        <View className="bg-white justify-center align-middle pl-2 pr-3 rounded-l-lg">
          <Ionicons
            name="search-circle-outline"
            size={28}
            color="#666968"
            onPress={onSearchIconPressHandler}
          />
        </View>

        <View className="flex-1">
          <TextInput
            className="bg-white text-base "
            placeholder="Search Bus, route or stop ..."
          />
        </View>
        <View className="bg-white justify-center align-middle pl-2 pr-3 rounded-r-lg">
          <Ionicons
            name="mic-circle-outline"
            size={28}
            color="#666968"
            onPress={onMicPressHandler}
          />
        </View>
      </View>
    </View>
  );
};

export default SearchBusComponent;
