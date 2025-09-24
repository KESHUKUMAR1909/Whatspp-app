import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

const RootNavigation = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(async () => {
      await SplashScreen.hideAsync();
      setLoading(false); // finished splash
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return null; // placeholder while splash screen shows
  }

  return (
    <Stack screenOptions={{headerShown:false}}>
      {isLogin ? (
        <Stack.Screen name="(main)" />
      ) : (
        <Stack.Screen name="(auth)" />
      )}
    </Stack>
  );
};

export default RootNavigation;
