import { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { verticalScale } from "react-native-size-matters";
import * as Device from "expo-device";

import { Colors, CommonStyles } from "../../../constants/theme";
import CustomInput from "../../../components/custominput";
import { router } from "expo-router";
import CustomButton from "../../../components/custombutton";
import { useLoginMutation } from "../../../services/authApi";
import AlertPopup from "../../../components/alertpopup";

type FormErrors = {
  // mobileNumber?: string;
  email?: string;
  password?: string;
};

const SignIn = () => {
  const [login, { isLoading }] = useLoginMutation();
  const [errors, setErrors] = useState<FormErrors>({});

  // Login details state
  const [emailAddress, setEmailAddress] = useState<string | null>(null);
  const [password, setPassword] = useState<string | null>(null);

  // alerts state
  const [alertType, setAlertType] = useState<
    "duplicate" | "success" | "error" | null
  >(null);

  const [alertMessage, setAlertMessage] = useState("");

  // console.log("Device Name:", Device.deviceName);
  // console.log("Device Model:", Device.modelName);
  // console.log("Brand:", Device.brand);
  // console.log("Manufacturer:", Device.manufacturer);
  // console.log("OS:", Device.osName);
  // console.log("OS Version:", Device.osVersion);

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!emailAddress?.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password?.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    const isValid = validateForm();
    if (!isValid) return;

    try {
      const response = await login({
        identifier: emailAddress,
        method: "Password",
        password: password,
        challengeId: null,
        otp: null,
        deviceName: Device.deviceName,
      }).unwrap();
      console.log("Registration successful:", response);
      setAlertMessage(
        `Welcome! You have successfully logged in.\nMember ID: ${response.account.memberCode}`,
      );

      setAlertType("success");
    } catch (error: any) {
      console.log("error->", error);
      console.log("Login error:", JSON.stringify(error?.data, null, 2));

      if (error?.status === 401) {
        setAlertMessage(
          error?.data?.detail || "Invalid email or password. Please try again.",
        );
        setAlertType("error");
      } else if (error?.status === 409) {
        setAlertMessage(error?.data?.detail || "Your account already exists.");
        setAlertType("duplicate");
      } else {
        setAlertMessage(
          error?.data?.detail || "Something went wrong. Please try again.",
        );
        setAlertType("error");
      }
    } finally {
      console.log("Login process completed");
    }
  };

  console.log(emailAddress, password);

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={CommonStyles.container}
        edges={["left", "right", "top"]}
      >
        <KeyboardAvoidingView
          style={CommonStyles.keyboardAvoidingView}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          {alertType !== null && (
            <AlertPopup
              alertTitle={
                alertType === "success"
                  ? "Registration Successful!"
                  : alertType === "duplicate"
                    ? "Already Registered!"
                    : "Registration Failed!"
              }
              messageAlert={alertMessage}
              btnName={
                alertType === "success"
                  ? "Home"
                  : alertType === "duplicate"
                    ? "Back to Login"
                    : "OK"
              }
              showPopup={() => setAlertType(null)}
              onPress={() => {
                setAlertType(null);

                if (alertType === "duplicate") {
                  router.replace("/(tabs)/home");
                } else if (alertType === "success") {
                  router.replace("/(tabs)/home");
                }
                // if (alertType === "duplicate") {
                //   setAlertType(null);
                //   router.back();
                // } else if (alertType === "success" && challengeId) {
                //   setAlertType(null);
                //   router.back();
                // } else {
                //   setAlertType(null);
                // }
              }}
            />
          )}
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              CommonStyles.scrollContent,
              // { paddingBottom: verticalScale(30) },
            ]}
            keyboardDismissMode="on-drag"
          >
            <View style={CommonStyles.content}>
              <View
                style={[
                  CommonStyles.contentWrapper,
                  {
                    paddingTop: verticalScale(78),
                    marginBottom: verticalScale(10),
                  },
                ]}
              >
                <Text
                  style={[
                    CommonStyles.contentWrapperTitle,
                    { textAlign: "left", color: Colors.text },
                  ]}
                >
                  पुन्हा स्वागत आहे!
                </Text>
                <Text
                  style={[
                    CommonStyles.contentWrapperSubTitle,
                    { textAlign: "left", color: Colors.text },
                  ]}
                >
                  तुमच्या आयुष्याच्या सुंदर सहप्रवासासाठी योग्य जीवनसाथी
                  शोधण्याचा प्रवास सुरू ठेवा.
                </Text>
              </View>
              <CustomInput
                title="Email ID (ई मेल आईडी)"
                type="text"
                placeholder="Email ID (ई मेल आईडी)"
                keyboardType="email-address"
                value={emailAddress ?? ""}
                onChangeText={(text) =>
                  setEmailAddress(text.toLowerCase().trim())
                }
                errorMsg={errors.email ?? ""}
              />
              <CustomInput
                title="Password"
                type="password"
                placeholder="Enter Password"
                keyboardType="default"
                value={password ?? ""}
                onChangeText={setPassword}
                errorMsg={errors.password ?? ""}
              />

              <CustomButton
                styleGradient={{ borderRadius: verticalScale(30) }}
                title="Log In"
                // onPress={() => router.replace("/(tabs)/home")}
                onPress={() => handleLogin()}
                loading={isLoading}
              />

              <TouchableOpacity
                style={CommonStyles.forgotPassword}
                activeOpacity={0.8}
                onPress={() => router.push("/(auth)/forgotpassword")}
              >
                <Text style={CommonStyles.forgotPasswordText}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>

              <View style={CommonStyles.separator} />

              <TouchableOpacity
                style={CommonStyles.dontHaveAccount}
                activeOpacity={0.8}
                onPress={() => router.push("/(auth)/registration")}
              >
                <Text style={CommonStyles.dontHaveAccountText}>
                  New to Kandepohe?{" "}
                  <Text
                    style={{
                      color: "#e63157",
                      fontFamily: "Poppins-SemiBold",
                    }}
                  >
                    Create an Account
                  </Text>
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default SignIn;
