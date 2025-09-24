import AntDesign from '@expo/vector-icons/AntDesign';
import { useRouter } from "expo-router";
import { useState } from "react";
import { SafeAreaView, StyleSheet, Text, TextInput, View } from "react-native";
import CountryPicker from "react-native-country-picker-modal";
import { moderateScale, verticalScale } from "react-native-size-matters";
import ButtonComp from "../../components/atoms/ButtonComp";

const LoginPage = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [country, setCountry] = useState({ cca2: "IN", callingCode: ["91"], name: "India" });
  const router = useRouter();

  const onPress = () => {
    router.push('/(auth)/verify_otp');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Enter your phone number</Text>
        <Text style={styles.description}>
          WhatsApp will need to verify your phone number.{" "}
          <Text style={styles.link_description}>What's my number?</Text>
        </Text>

        {/* Input Section */}
        <View style={styles.input_main_container}>
          {/* Country Picker */}
          <View style={styles.dropdown_container}>
            <CountryPicker
              countryCode={country.cca2}
              withCallingCode
              withFilter
              withFlag
              withCountryNameButton
              onSelect={(c) => setCountry(c)}
            />
            <AntDesign name="caret-down" size={moderateScale(16)} color="#000" />
          </View>

          <View style={styles.horizontal_line}></View>

          {/* Phone Input */}
          <View style={styles.input_container}>
            <Text style={styles.country_code}>+{country.callingCode[0]}</Text>
            <TextInput
              style={styles.input}
              placeholder="Phone number"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <ButtonComp title={"Next"} onPress={onPress} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: moderateScale(20),
    paddingVertical: verticalScale(100),
  },
  header: {
    width: "100%",
    alignItems: "center",
    gap: verticalScale(30),
  },
  heading: {
    fontSize: moderateScale(24),
    fontWeight: "600",
    color: "#000",
    textAlign: "center",
  },
  description: {
    fontSize: moderateScale(14),
    color: "#4a4a4a",
    textAlign: "center",
    lineHeight: verticalScale(20),
  },
  link_description: {
    color: "#0b81ff",
  },
  input_main_container: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: moderateScale(10),
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  dropdown_container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: verticalScale(12),
    paddingHorizontal: moderateScale(15),
    backgroundColor: "#f9f9f9",
  },
  horizontal_line: {
    height: verticalScale(1),
    backgroundColor: "#eee",
    width: "100%",
  },
  input_container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: moderateScale(15),
    paddingVertical: verticalScale(10),
  },
  country_code: {
    fontSize: moderateScale(16),
    marginRight: moderateScale(10),
    color: "#000",
    fontWeight: "500",
  },
  input: {
    flex: 1,
    fontSize: moderateScale(16),
    paddingVertical: verticalScale(8),
    color: "#000",
  },
  footer: {
    width: "100%",
    marginTop: verticalScale(20),
  },
});

export default LoginPage;
