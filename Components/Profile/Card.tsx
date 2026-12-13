import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "react-native";

interface itemProps {
  onPress: () => void;
  iconLeft: string | undefined | any;
  iconRight: string | undefined | any;
  routeName: string;
  routeSubName: string;
  textLeft?: boolean;
  textIn?: string;
  iconPrsnt?: boolean;
  rightIcon?: boolean;
}

const Card = (item: itemProps) => {
  return (
    <Pressable
      className="border border-slate-100 bg-white flex flex-row items-center justify-center gap-2 mx-2 rounded-lg"
      onPress={item.onPress}
    >
      <View className="flex-0 p-4 bg-[#EEE9F8] rounded-2xl ml-3 ">
        {item.iconPrsnt && <Ionicons name={item.iconLeft} size={24} color={"#392475"} />}
        {item.textLeft && !item.iconPrsnt && <Text className="font-semibold text-lg">{item.textIn}</Text>}
      </View>
      <View className="flex-1 pl-5 py-3">
        <Text className="text-brandColor text-xl font-semibold">{item.routeName}</Text>
        <Text className="text-[#605a74] text-base">{item.routeSubName}</Text>
      </View>
      {item.rightIcon && (
        <View className="flex-0  p-5">
          <Ionicons name={item.iconRight} size={24} color={"#716A7E"} />
        </View>
      )}
    </Pressable>
  );
};

export default Card;
