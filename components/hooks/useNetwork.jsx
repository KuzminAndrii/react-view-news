import { useEffect } from "react";
import NetInfo from "@react-native-community/netinfo";
import Toast from "react-native-toast-message";

export const useNetwork = () => {
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (!state.isConnected) {
        Toast.show({
          type: "error",
          text2: "Пожалуйста, проверьте ваше подключение.",
          position: "top",
          topOffset: 400,
          visibilityTime: 4000,
        });
      }
    });

    return () => unsubscribe();
  }, []);
};
