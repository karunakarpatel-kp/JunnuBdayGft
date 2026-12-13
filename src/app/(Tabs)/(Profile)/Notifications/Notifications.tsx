import { View, Text } from "react-native";
import { Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const previewNotifications = [
  { title: "Bus arrival alerts", description: "Know when your bus is approaching your stop." },
  { title: "Saved route updates", description: "Stay informed about the routes you travel." },
  { title: "Service announcements", description: "See important updates for your journeys." },
];

const Notifications = () => {
  return (
    <View className="flex-1 bg-slate-100">
      <Stack.Screen options={{ headerRight: () => null }} />
      <View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className="p-4 gap-3"
        style={{ opacity: 0.2 }}
      >
        <Text className="text-brandColor text-sm font-semibold">NOTIFICATIONS PREVIEW</Text>
        {previewNotifications.map((notification) => (
          <View key={notification.title} className="flex-row items-center gap-3 bg-white rounded-2xl p-4">
            <View className="bg-[#E8E3EF] rounded-full p-3">
              <Ionicons name="notifications-outline" size={24} color="#392475" />
            </View>
            <View className="flex-1">
              <Text className="text-brandColor text-base font-semibold">{notification.title}</Text>
              <Text className="text-slate-600 mt-1">{notification.description}</Text>
            </View>
          </View>
        ))}
      </View>
      <View className="absolute inset-0 items-center justify-center px-6">
        <View className="w-full max-w-sm items-center rounded-2xl border border-slate-200 bg-white p-6">
          <View className="bg-[#E8E3EF] rounded-full p-4 mb-4">
            <Ionicons name="notifications-outline" size={32} color="#392475" />
          </View>
          <Text accessibilityRole="header" className="text-brandColor text-2xl font-bold italic">
            Coming soon
          </Text>
          <Text className="text-brandColor text-base font-semibold text-center mt-3">
            Stay in the loop on your journeys
          </Text>
          <Text className="text-slate-600 text-center mt-2">Notifications are planned for a future app update.</Text>
          <Text className="text-slate-500 text-xs text-center mt-4">Preview only — alerts are not active yet.</Text>
        </View>
      </View>
    </View>
  );
};

export default Notifications;
