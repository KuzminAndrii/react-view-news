import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import Toast from "react-native-toast-message";

import { HomeScreens } from "./HomeScreens";
import { FullPost } from "./FullPost";

const Stack = createNativeStackNavigator();

export const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreens}
          options={{ title: "Новости" }}
        />
        <Stack.Screen
          name="FullPost"
          component={FullPost}
          options={{ title: "Статья" }}
        />
      </Stack.Navigator>
      <Toast />
    </NavigationContainer>
  );
};
