import { Link } from "expo-router";
import { View, Text } from "react-native";
const Profile = () => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Link href='/settings'>
        <Text>Go to settings</Text>
      </Link>
    </View>
  );
};
export default Profile;
