import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale, verticalScale } from "react-native-size-matters";
import imagePath from "../../constants/imagePath.js";

const Auth = () => {
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const navigateToWelcome = () => {
    router.push("/(auth)/terms_agree");
  };

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    const timer2 = setTimeout(() => {
      navigateToWelcome();
    }, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}></View>

      {/* Body */}
      <View style={styles.body}>
        <Image
          source={imagePath.react_logo}
          style={styles.logo_style}
          resizeMode="contain"
        />
        <Text style={styles.whatsapp_text}>Whatsapp</Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        {isLoading ? (
          <>
            <ActivityIndicator size="large" color="green" />
            <Text style={styles.loading_text}>Loading...</Text>
          </>
        ) : (
          <>
            <Text style={styles.from_text}>From</Text>
            <Text style={styles.facebook_text}>Facebook</Text>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: verticalScale(50),
  },
  header: {},
  body: {
    height: 40,
    width: "100%",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  footer: {
    alignItems: "center",
  },
  from_text: {
    textAlign: "center",
    fontSize: 12,
    color: "#867373",
    marginTop: 5,
  },
  facebook_text: {
    textAlign: "center",
    fontSize: 15,
    color: "black",
    fontWeight: "bold",
  },
  logo_style: {
    width: scale(50),
    height: verticalScale(50),
    borderRadius: 30,
  },
  whatsapp_text: {
    fontSize: 20,
    fontWeight: "bold",
  },
  loading_text: {
    textAlign: "center",
    fontSize: 18,
    color: "green",
    fontWeight: "bold",
    paddingVertical: 20,
  },
});

export default Auth;
