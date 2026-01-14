import { Link } from "expo-router";
import { View, Text } from "react-native";
const Settings = () => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Link href='/about'>
        <Text>Go to about</Text>
      </Link>
    </View>
  );
};
export default Settings;
