import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text } from "react-native";

interface BtnProps {
  text: string;
  onPress?: () => void;
  isLoading?: boolean;
}

const FullWidthBtn = (props: BtnProps) => {
  const { text, onPress, isLoading } = props;
  return (
    <Pressable className=" bg-brandColor border rounded-lg m-2 " onPress={onPress}>
      {!isLoading && text && <Text className="text-white text-center text-lg font-semibold py-4">{text}</Text>}
      {isLoading && (
        <Ionicons
          name="refresh"
          className="text-white text-center text-lg font-semibold py-4 animate-spin"
          size={34}
          color="white"
        />
      )}
    </Pressable>
  );
};

export default FullWidthBtn;
