import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native"; // ✅ Image from react-native
import { SafeAreaView } from "react-native-safe-area-context"; // ✅ SafeAreaView from safe-area-context
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import ButtonComp from "../../components/atoms/ButtonComp.jsx";
import imagePath from "../../constants/imagePath.js";

const TermsAgree = () => {
  const router = useRouter();

  const onAgree = () => {
    router.push("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome_text}>Welcome to WhatsApp</Text>
        <Image
          style={styles.image_style}
          source={imagePath.react_logo}
          resizeMode="contain"
        />
        <Text style={styles.description_text}>
          Read our <Text style={styles.link_text}>Privacy Policy</Text>. Tap
          "Agree and Continue" to accept the{" "}
          <Text style={styles.link_text}>Terms of Service</Text>.
        </Text>
        <View style={{ width: moderateScale(300), alignItems: "center" }}>
          <ButtonComp title="Agree and Continue" onPress={onAgree} />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.from_text}>From</Text>
        <Text style={styles.facebook_text}>Facebook</Text>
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
    paddingVertical: verticalScale(84),
  },
  header: {
    alignItems: "center",
    gap: verticalScale(30),
    paddingHorizontal: scale(30),
  },
  welcome_text: {
    fontSize: moderateScale(24),
    color: "black",
    fontWeight: "bold",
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
    fontWeight: "600",
    textTransform: "uppercase",
  },
  image_style: {
    width: moderateScale(250),
    height: moderateScale(250),
    borderRadius: moderateScale(250),
  },
  description_text: {
    textAlign: "center",
    fontSize: moderateScale(13),
    color: "black",
  },
  link_text: {
    color: "blue",
  },
});

export default TermsAgree;
