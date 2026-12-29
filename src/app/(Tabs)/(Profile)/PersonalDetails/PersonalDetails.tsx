import { useEffect, useState } from "react";
import { View, Text, TextInput } from "react-native";
import { Image, useImage } from "expo-image";
import FullWidthBtn from "@Components/Common/BTN/FullWidthBtn";

const PersonalDetails = () => {
  const image = useImage(require("../../../../../assets/BusIcons/palleVelugu.png"));
  const [inputDestination, setInputDestination] = useState<string>("");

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
    <View className="">
      <View className="border border-slate-100 bg-white flex flex-row items-center justify-center gap-2 mx-2 my-3 rounded-lg">
        <View className="flex-0 p-5 ">
          <Image source={image} style={{ width: 60, height: 60, borderRadius: 100 }} />
        </View>
        <View className="flex-1 pl-2 py-3">
          <Text className="text-brandColor text-2xl font-semibold">Karunakar Patel</Text>
          <Text className="text-[#605a74] text-xl mt-1">Narsampet, Telangana</Text>
        </View>
        <View className="flex-0   bg-[#EEE9F8] mr-4 rounded-md">
          {/* <Ionicons name="" size={24} color={"#392475"} /> */}
          <Text className="text-brandColor px-4 py-2 ">change</Text>
        </View>
      </View>

      <View className="pt-5 pb-9">
        <View className="mb-3">
          <Text className="pl-3 pb-1 text-lg font-semibold">FULL NAME</Text>
          <TextInput
            className="bg-white text-base px-4 py-4 mx-2 rounded-sm"
            placeholder="Enter name"
            placeholderTextColor="black"
            style={{ color: "black" }}
            onChangeText={onUserInputHandler}
          />
        </View>
        <View className="mb-3">
          <Text className="pl-3 pb-1 text-lg font-semibold">MOBILE NUMBER</Text>
          <TextInput
            className="bg-white text-base px-4 py-4 mx-2 rounded-sm"
            placeholder="Enter mobile number"
            placeholderTextColor="black"
            style={{ color: "black" }}
          />
        </View>
        <View className="mb-3">
          <Text className="pl-3 pb-1 text-lg font-semibold">EMAIL ADDRESS</Text>
          <TextInput
            className="bg-white text-base px-4 py-4 mx-2 rounded-sm"
            placeholder="Enter email address"
            placeholderTextColor="black"
            style={{ color: "black" }}
            onChangeText={onUserInputHandler}
          />
        </View>
        <View className="mb-3">
          <Text className="pl-3 pb-1 text-lg font-semibold">CITY</Text>
          <TextInput
            className="bg-white text-base px-4 py-4 mx-2 rounded-sm"
            placeholder="Enter city name"
            placeholderTextColor="black"
            style={{ color: "black" }}
            onChangeText={onUserInputHandler}
          />
        </View>
        <FullWidthBtn text="Save changes" />
      </View>
    </View>
  );
};

export default PersonalDetails;
