import { Ionicons } from "@expo/vector-icons";
import { View, TextInput } from "react-native";

const SearchBusComponent = () => {
  const onMicPressHandler = () => {
    alert("Mic Icon Pressed");
  };
  const onSearchIconPressHandler = () => {
    alert("Search Icon Pressed");
  };
  return (
    <View className="bg-white">
      <View className="flex-row mx-2 mb-2 ">
        <View className="bg-slate-100 justify-center align-middle pl-2 pr-3 rounded-l-lg">
          <Ionicons name="search-circle-outline" size={28} color="#666968" onPress={onSearchIconPressHandler} />
        </View>
        <View className="flex-1">
          <TextInput
            className="bg-slate-100 text-base "
            placeholder="Search Bus, route or stop ..."
            placeholderTextColor="black"
            style={{ color: "black" }}
          />
        </View>
        <View className="bg-slate-100 justify-center align-middle pl-2 pr-3 rounded-r-lg">
          <Ionicons name="mic-circle-outline" size={28} color="#666968" onPress={onMicPressHandler} />
        </View>
      </View>
    </View>
  );
};

export default SearchBusComponent;
