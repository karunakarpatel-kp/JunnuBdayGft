import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { View, TextInput } from "react-native";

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
    <View className="bg-white">
      <View className="flex-row mx-2 mb-2 ">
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
