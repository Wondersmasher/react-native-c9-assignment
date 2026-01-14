import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View, Text } from "react-native";
const About = () => {
  return (
  <View style={{flex:1 , justifyContent:"center", alignItems:"center"}}>
      <Link href='/'>
        <Text>Go back home</Text>
      </Link>
      <StatusBar style="dark"/>
    </View>
  );
};
export default About;
