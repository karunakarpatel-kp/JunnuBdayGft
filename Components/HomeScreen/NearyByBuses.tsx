import { View, Text, Image } from "react-native";

const ordinaryBusImg = require("../../assets/BusIcons/ordinaryBus.png");
const deluxeBusImg = require("../../assets/BusIcons/deluxeBus.png");

const NearyByBuses = () => {
  return (
    <View className="flex flex-row gap-3 overflow-x-scroll ">
      <View className=" flex justify-center items-center gap-2 border-2 border-green-400 rounded-lg py-6 w-2/5 bg-white">
        <View>
          <Image
            source={ordinaryBusImg}
            className="w-47 h-16"
            resizeMode="contain"
          />
        </View>
        <View>
          <Text className="text-black font-semibold text-lg">Ordinary</Text>
        </View>
        <View>
          <Text className="text-green-500 font-semibold text-xl">4 min</Text>
        </View>
        <View>
          <Text className="font-semibold text-base ">~ 5km away</Text>
        </View>
      </View>
      <View className=" flex justify-center items-center gap-2 border-2 border-gray-400 rounded-lg py-6 w-2/5  bg-white">
        <View>
          <Image
            source={deluxeBusImg}
            className="w-47 h-16"
            resizeMode="contain"
          />
        </View>
        <View>
          <Text className="text-black font-semibold text-lg">Ordinary</Text>
        </View>
        <View>
          <Text className="text-green-500 font-semibold text-xl">4 min</Text>
        </View>
        <View>
          <Text className="font-semibold text-base ">~ 5km away</Text>
        </View>
      </View>
    </View>
  );
};

export default NearyByBuses;
