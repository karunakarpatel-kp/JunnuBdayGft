import { View, Text, Image, Pressable } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { useAppSelector } from "@Store/CentralStore";
import type { ImageSourcePropType } from "react-native";
import { useMemo } from "react";

// React Native Image expects bundled asset sources, not expo-image ImageRefs.
const palleVeluguBusImg: ImageSourcePropType = require("../../assets/BusIcons/palleVelugu.png");
const deluxeBusImg: ImageSourcePropType = require("../../assets/BusIcons/deluxeBus.png");
const loginScreenImg: ImageSourcePropType = require("../../assets/BusIcons/loginScreen.png");

const serviceIcons: { names: string[]; image: any }[] = [
  { names: ["pallevelugu", "ordinary"], image: palleVeluguBusImg },
  { names: ["deluxe"], image: deluxeBusImg },
  { names: ["superluxury"], image: loginScreenImg },
];

const normalizeService = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

const NearyByBuses = () => {
  const nearByBusService = useAppSelector((state) => state.nearByBusSlice);

  const onBusCardPressHandler = (item: any) => {
    console.log(item);
  };

  // Data with less Ping and Has Speed
  const incomingBusData = useMemo(() => {
    const data = nearByBusService.data;
    const busWithSpeedLessPing = data.filter((singleBus) => {
      return singleBus.fix_age_s < 500 && singleBus.speed_kmh > 10;
    });
    return busWithSpeedLessPing;
  }, [nearByBusService.data]);

  if (nearByBusService.status === "PENDING") {
    return (
      <View className="border border-slate-200">
        <Text className="text-center text-lg color-black p-5">Loading Neary By Buses</Text>
      </View>
    );
  }

  if (nearByBusService.status === "REJECTED") {
    return (
      <View className="border border-slate-200">
        <Text className="text-center text-lg color-black">
          Loading Neary By Buses Failed please try again sometime.
        </Text>
      </View>
    );
  }
  type Bus = (typeof nearByBusService.data)[number];

  const renderItem = ({ item }: { item: Bus }) => {
    const serviceName = normalizeService(item?.route_id?.trim() || item.route_id || "");
    const imageSource =
      serviceIcons.find(({ names }) => names.some((name) => serviceName.includes(normalizeService(name))))?.image ??
      palleVeluguBusImg;

    return (
      <Pressable
        className="items-center gap-2 border-2 border-green-400 rounded-lg py-6 bg-white px-1"
        style={{ width: 180 }}
        onPress={() => onBusCardPressHandler(item)}
      >
        <Image source={imageSource} style={{ width: 150, height: 64 }} resizeMode="contain" />
        <Text className="text-black font-semibold text-lg">Bus No: {item.bus}</Text>
        <Text className="text-green-500 font-semibold text-xl">Speed: {item.speed_kmh} km/hr</Text>
        <Text className="text-black font-semibold text-xs">Last Update: {item.fix_age_s} seconds ago</Text>
      </Pressable>
    );
  };

  return (
    <FlatList
      horizontal
      style={{ flexGrow: 0 }}
      data={incomingBusData}
      renderItem={renderItem}
      keyExtractor={(item) => String(item.bus)}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 5 }}
      ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
      ListEmptyComponent={nearByBusService.status === "FULFILLED" ? <Text>No nearby buses found.</Text> : undefined}
    />
  );
};

export default NearyByBuses;
