import { Link } from "expo-router";
import { View, Text } from "react-native";
const Dashboard = () => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Link href='/profile'>
        <Text>Go to profile</Text>
      </Link>
    </View>
  );
};
export default Dashboard;
