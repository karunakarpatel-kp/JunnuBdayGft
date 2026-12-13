import { Pressable, Text } from "react-native";

interface BtnProps {
  text: string;
  onPress?: () => void;
}

const FullWidthBtn = (props: BtnProps) => {
  const { text, onPress } = props;
  return (
    <Pressable className=" bg-brandColor border rounded-lg m-2 " onPress={onPress}>
      <Text className="text-white text-center text-lg font-semibold py-4">{text}</Text>
    </Pressable>
  );
};

export default FullWidthBtn;
