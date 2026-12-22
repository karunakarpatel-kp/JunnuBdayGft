import { View, Text, Image, Pressable } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { useAppDispatch } from "@Store/CentralStore";
import { sendUserLocation } from "@Store/Slices/userLocationSlice";

const ordinaryBusImg = require("../../assets/BusIcons/ordinaryBus.png");
const deluxeBusImg = require("../../assets/BusIcons/deluxeBus.png");

const coordts = [
  {
    latitude: 17.9674,
    longitude: 79.5889,
    accuracy: 100,
    altitude: 23,
    altitudeAccuracy: 22,
    heading: 0,
    speed: 0,
  },
  {
    latitude: 17.972366,
    longitude: 79.502448,
    accuracy: 100,
    altitude: 23,
    altitudeAccuracy: 22,
    heading: 0,
    speed: 0,
  },
  {
    latitude: 17.972366,
    longitude: 79.504448,
    accuracy: 100,
    altitude: 23,
    altitudeAccuracy: 22,
    heading: 0,
    speed: 0,
  },
];

const NearyByBuses = () => {
  const dispatch = useAppDispatch();

  const onBusCardPressHandler = (item: any) => {
    dispatch(sendUserLocation(coordts[item.id]));
  };

  const data = [
    { id: 0, source: ordinaryBusImg, name: "Ordinary" },
    { id: 1, source: deluxeBusImg, name: "Deluxe" },
    { id: 2, source: ordinaryBusImg, name: "Ordinary" },
  ];

  const renderItem = ({ item }: { item: (typeof data)[number] }) => (
    <Pressable
      className="items-center gap-2 border-2 border-green-400 rounded-lg py-6 bg-white"
      style={{ width: 180 }}
      onPress={() => onBusCardPressHandler(item)}
    >
      <Image source={item.source} style={{ width: 150, height: 64 }} resizeMode="contain" />
      <Text className="text-black font-semibold text-lg">{item.name}</Text>
      <Text className="text-green-500 font-semibold text-xl">4 min</Text>
      <Text className="text-black font-semibold text-base">~ 5km away</Text>
    </Pressable>
  );

  return (
    <FlatList
      horizontal
      style={{ flexGrow: 0 }}
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => String(item.id)}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 12 }}
      ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
    />
  );
};

export default NearyByBuses;
