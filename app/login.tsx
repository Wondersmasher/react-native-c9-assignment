import { Link } from "expo-router";
import { Text, View } from "react-native";
const Login = () => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Link href='/dashboard'>
        <Text>Go to dashboard</Text>
      </Link>
    </View>
  );
};
export default Login;
