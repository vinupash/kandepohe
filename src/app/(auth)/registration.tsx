import { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { scale, verticalScale } from "react-native-size-matters";
import DateTimePickerModal from "react-native-modal-datetime-picker";

import { Colors, CommonStyles, Fonts } from "../../../constants/theme";
import CustomInput from "../../../components/custominput";
import { router } from "expo-router";
import CustomButton from "../../../components/custombutton";
import { FemaleSymbolIcon, MaleSymbolIcon } from "../../../components/icons";
import SelectDropdown from "../../../components/selectdropdown";
import { mockSelects } from "../../../mocks/select_data";
import { useRegisterMutation } from "../../../services/authApi";
import AuthNavbar from "../../../components/authnavbar";
import AlertPopup from "../../../components/alertpopup";

type Gender = "Male" | "Female";

type FormErrors = {
  mobileNumber?: string;
  email?: string;
  password?: string;
  termsAccepted?: string;
  firstNameEn?: string;
  lastNameEn?: string;
  gender?: string;
  dateOfBirth?: string;
  highestEducationCategory?: string;
  employmentSector?: string;
  heightCm?: string;
  religion?: string;
  subCasteId?: string;
  profileCreatedBy?: string;
};

const Registration = () => {
  const [register, { isLoading }] = useRegisterMutation();
  const [errors, setErrors] = useState<FormErrors>({});

  // Registration details state
  const [firstName, setFirstName] = useState<string | null>(null);
  const [lastName, setLastName] = useState<string | null>(null);
  const [mobileNumber, setMobileNumber] = useState<string | null>(null);
  const [emailAddress, setEmailAddress] = useState<string | null>(null);
  const [password, setPassword] = useState<string | null>(null);

  // const [repassword, setRepassword] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [gender, setGender] = useState<Gender | null>(null);
  const [dob, setDob] = useState<Date | null>(null);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);

  // select state
  const [height, setHeight] = useState<string | null>(null);
  const [education, setEducation] = useState<string | null>(null);
  const [occupation, setOccupation] = useState<string | null>(null);
  const [profileCreatedBy, setProfileCreatedBy] = useState<string | null>(null);
  // const [motherToungue, setMotherToungue] = useState<string | null>("Marathi");
  const [religion, setReligion] = useState<string | null>("Hindu");
  const [cast, setCast] = useState<string | null>("Sutar");

  // alerts state
  const [alertType, setAlertType] = useState<
    "duplicate" | "success" | "error" | null
  >(null);

  const [alertMessage, setAlertMessage] = useState("");
  const [challengeId, setChallengeId] = useState<string | null>(null);

  // Calculate latest eligible date of birth
  const getMaximumDOB = () => {
    const today = new Date();
    const minimumAge = gender === "Male" ? 21 : 18;

    return new Date(
      today.getFullYear() - minimumAge,
      today.getMonth(),
      today.getDate(),
    );
  };

  const maximumDOB = getMaximumDOB();

  // Format date without time
  const formatDate = (value: Date) =>
    value.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  // Update gender and validate existing DOB
  const handleGenderChange = (selectedGender: Gender) => {
    setGender(selectedGender);

    if (dob) {
      const today = new Date();
      const minimumAge = selectedGender === "Male" ? 21 : 18;

      const maxDate = new Date(
        today.getFullYear() - minimumAge,
        today.getMonth(),
        today.getDate(),
      );

      if (dob > maxDate) {
        setDob(null);
      }
    }
  };

  const formatName = (text: string) => {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    // Account validation
    if (!mobileNumber?.trim()) {
      newErrors.mobileNumber = "Mobile number is required";
    } else if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      newErrors.mobileNumber = "Please enter a valid 10-digit mobile number";
    }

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

    if (!checked) {
      newErrors.termsAccepted = "Please accept the Terms & Conditions";
    }

    // Profile validation
    if (!firstName?.trim()) {
      newErrors.firstNameEn = "First name is required";
    }

    if (!lastName?.trim()) {
      newErrors.lastNameEn = "Last name is required";
    }

    if (!gender) {
      newErrors.gender = "Please select gender";
    }

    if (!dob) {
      newErrors.dateOfBirth = "Date of birth is required";
    }

    if (!education) {
      newErrors.highestEducationCategory = "Please select highest education";
    }

    if (!occupation) {
      newErrors.employmentSector = "Please select employment sector";
    }

    if (!height) {
      newErrors.heightCm = "Please select height";
    }

    if (!profileCreatedBy) {
      newErrors.profileCreatedBy = "Please select profile created by";
    }

    if (!religion) {
      newErrors.religion = "Please select religion";
    }

    if (!cast) {
      newErrors.subCasteId = "Please select caste";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // API integration
  const handleRegister = async () => {
    const isValid = validateForm();
    if (!isValid) return;
    try {
      const response = await register({
        account: {
          // mobileNumber: mobileNumber,
          // isMobile1WhatsApp: true,
          // mobile1OwnerRelation: profileCreatedBy, getting error
          // email: emailAddress,
          // password: "12345678",
          // profileCreatedBy: profileCreatedBy, getting error
          // termsAccepted: checked,
          mobileNumber: mobileNumber,
          isMobile1WhatsApp: true,
          mobile1OwnerRelation: "Self", // getting error by profileCreatedBy
          email: emailAddress,
          password: password, // Share password format
          profileCreatedBy: "Self", // getting error by profileCreatedBy
          termsAccepted: true,
        },
        profile: {
          firstNameEn: firstName,
          lastNameEn: lastName,
          gender: gender,
          dateOfBirth: dob?.toISOString().split("T")[0],
          highestEducationCategory: education,
          employmentSector: occupation,
          heightCm: height,
          religion: cast,
          subCasteId: 4,
        },
      }).unwrap();
      console.log("Registration successful:", response);

      setChallengeId(response.mobileVerification.challengeId);
      setAlertMessage(
        "Your account has been created successfully! You can now log in using your registered email address and password.",
      );
      setAlertType("success");
    } catch (error: any) {
      console.log("error->", error);
      console.log("Registration error:", JSON.stringify(error, null, 2));

      if (error?.status === 409) {
        setAlertMessage(
          error?.data?.detail || "This email address is already registered.",
        );
        setAlertType("duplicate");
      } else {
        setAlertMessage(
          error?.data?.detail || "Something went wrong. Please try again.",
        );
        setAlertType("error");
      }
    } finally {
      console.log("Registration process completed");
    }
  };
  console.log(
    firstName,
    lastName,
    mobileNumber,
    dob?.toISOString().split("T")[0],
    password,
    profileCreatedBy,
  );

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
                  ? "Back to Login"
                  : alertType === "duplicate"
                    ? "Back to Login"
                    : "OK"
              }
              showPopup={() => setAlertType(null)}
              onPress={() => {
                if (alertType === "duplicate") {
                  setAlertType(null);
                  router.back();
                } else if (alertType === "success" && challengeId) {
                  setAlertType(null);
                  router.back();
                } else {
                  setAlertType(null);
                }
              }}
            />
          )}
          <AuthNavbar
            backButton
            onPress={() => router.back()}
            screenTitle="Registration"
            isLogo={false}
          />

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              CommonStyles.scrollContent,
              // { paddingBottom: verticalScale(30) },
            ]}
            keyboardDismissMode="on-drag"
          >
            <View
              style={[CommonStyles.content, { paddingTop: verticalScale(10) }]}
            >
              <View style={CommonStyles.contentWrapper}>
                <Text
                  style={[
                    CommonStyles.contentWrapperTitle,
                    { textAlign: "left", color: Colors.text },
                  ]}
                >
                  खाते तयार करा
                </Text>
                <Text
                  style={[
                    CommonStyles.contentWrapperSubTitle,
                    { textAlign: "left", color: Colors.text },
                  ]}
                >
                  अवघ्या काही सेकंदांत तुमचे खाते तयार करा. तुमच्यासाठी योग्य
                  जीवनसाथी शोधण्यात आम्ही तुम्हाला मदत करू.
                </Text>
              </View>

              <View style={CommonStyles.separator} />

              <Text
                style={[
                  CommonStyles.contentWrapperSubTitle,
                  { fontFamily: Fonts.semiBold },
                ]}
              >
                Basic Information (मुलभूत माहिती)
              </Text>
              <CustomInput
                title="Name (आपले नांव)"
                type="text"
                placeholder="Enter Name (आपले नांव)"
                keyboardType="default"
                value={firstName ?? ""}
                onChangeText={(text) => setFirstName(formatName(text))}
                errorMsg={errors.firstNameEn ?? ""}
              />
              <CustomInput
                title="Last Name (आडनांव)"
                type="text"
                placeholder="Last Name (आडनांव)"
                keyboardType="default"
                value={lastName ?? ""}
                onChangeText={(text) => setLastName(formatName(text))}
                errorMsg={errors.lastNameEn ?? ""}
              />
              <CustomInput
                title="Mobile No.1 (मोबाइल नंबर १)"
                type="text"
                placeholder="Mobile No.1 (मोबाइल नंबर १)"
                keyboardType="number-pad"
                value={mobileNumber ?? ""}
                onChangeText={setMobileNumber}
                errorMsg={errors.mobileNumber ?? ""}
                maxLength={10}
              />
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
              <View style={{ flexDirection: "column", gap: verticalScale(3) }}>
                <Text
                  style={{
                    fontFamily: Fonts.semiBold,
                    color: Colors.text,
                    fontSize: verticalScale(12),
                    marginLeft: scale(5),
                  }}
                >
                  Gender
                </Text>

                <View style={{ flexDirection: "row", gap: scale(12) }}>
                  {(["Male", "Female"] as Gender[]).map((item) => (
                    <Pressable
                      key={item}
                      style={[
                        CommonStyles.selectGender,
                        {
                          flex: 1,
                          borderColor:
                            gender === item ? Colors.primary : "#D9D9D9",
                          backgroundColor:
                            gender === item ? "#FFF0F3" : "#fafafa",
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: scale(8),
                        },
                      ]}
                      onPress={() => handleGenderChange(item)}
                    >
                      {item === "Male" ? (
                        <MaleSymbolIcon
                          size={verticalScale(20)}
                          color={gender === item ? Colors.primary : Colors.text}
                        />
                      ) : (
                        <FemaleSymbolIcon
                          size={verticalScale(20)}
                          color={gender === item ? Colors.primary : Colors.text}
                        />
                      )}

                      <Text
                        style={{
                          color: gender === item ? "#e63157" : "#333333",
                          fontFamily: "Poppins-Regular",
                          fontSize: scale(12),
                        }}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  ))}
                </View>
                {errors.gender && (
                  <Text style={CommonStyles.errorText}>{errors.gender}</Text>
                )}
              </View>

              {/* Date */}
              <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="date"
                date={dob ?? maximumDOB}
                maximumDate={maximumDOB}
                onConfirm={(selectedDate) => {
                  if (selectedDate <= maximumDOB) {
                    setDob(selectedDate);
                  }
                  setDatePickerVisible(false);
                }}
                onCancel={() => setDatePickerVisible(false)}
              />

              <View style={{ flex: 1, gap: verticalScale(3) }}>
                <Text style={CommonStyles.labelDOB}>Date of Birth</Text>

                <Pressable
                  style={CommonStyles.inputDOB}
                  onPress={() => setDatePickerVisible(true)}
                >
                  <Text
                    style={[
                      CommonStyles.textDOB,
                      !dob && CommonStyles.placeholderDOB,
                    ]}
                  >
                    {dob ? formatDate(dob) : "Select date"}
                  </Text>
                </Pressable>
                {errors.dateOfBirth && (
                  <Text style={CommonStyles.errorText}>
                    {errors.dateOfBirth}
                  </Text>
                )}
              </View>

              <View style={{ flexDirection: "column", gap: verticalScale(5) }}>
                <Text style={[CommonStyles.labelDOB, { marginLeft: 0 }]}>
                  महत्त्वाची सूचना – विवाहासाठी वयोमर्यादा
                </Text>
                <Text
                  style={{
                    fontSize: verticalScale(10),
                    lineHeight: verticalScale(16),
                    fontFamily: "Poppins-Regular",
                    color: "#1A1A1A",
                  }}
                >
                  ऋणानुबंधमध्ये भारतातील विवाहविषयक कायद्यांचे काटेकोरपणे पालन
                  केले जाते.
                </Text>
                <View>
                  <View style={CommonStyles.termsDescriptionWrapper}>
                    <View
                      style={{
                        width: scale(5),
                        height: scale(5),
                        borderRadius: scale(2.5),
                        backgroundColor: "#e63157",
                        marginTop: scale(5),
                      }}
                    />

                    <Text style={CommonStyles.termsDescription}>
                      <Text style={{ fontFamily: "Poppins-SemiBold" }}>
                        मुलींसाठी:
                      </Text>{" "}
                      किमान{" "}
                      <Text style={{ fontFamily: "Poppins-SemiBold" }}>
                        वय १८ वर्षे
                      </Text>{" "}
                      असणे आवश्यक आहे.
                    </Text>
                  </View>
                  <View style={CommonStyles.termsDescriptionWrapper}>
                    <View
                      style={{
                        width: scale(5),
                        height: scale(5),
                        borderRadius: scale(2.5),
                        backgroundColor: "#e63157",
                        marginTop: scale(5),
                      }}
                    />

                    <Text style={CommonStyles.termsDescription}>
                      <Text style={{ fontFamily: "Poppins-SemiBold" }}>
                        मुलांसाठी:
                      </Text>{" "}
                      किमान{" "}
                      <Text style={{ fontFamily: "Poppins-SemiBold" }}>
                        वय २१ वर्षे
                      </Text>{" "}
                      असणे आवश्यक आहे.
                    </Text>
                  </View>
                </View>
                <Text
                  style={{
                    fontSize: verticalScale(10),
                    lineHeight: verticalScale(16),
                    fontFamily: "Poppins-Regular",
                    color: "#1A1A1A",
                  }}
                >
                  कायद्यानुसार निर्धारित केलेले किमान विवाहयोग्य वय पूर्ण
                  केलेल्या व्यक्तींनाच या प्लॅटफॉर्मवर नोंदणी करता येईल.
                </Text>
                <Text
                  style={{
                    fontSize: verticalScale(10),
                    lineHeight: verticalScale(16),
                    fontFamily: "Poppins-Regular",
                    color: "#1A1A1A",
                  }}
                >
                  भारतात बालविवाह प्रतिबंधित आहे. ऋणानुबंध बालविवाहास परवानगी
                  देत नाही किंवा अशा नोंदणीला प्रोत्साहन देत नाही.
                </Text>
                <Text
                  style={{
                    fontSize: verticalScale(10),
                    lineHeight: verticalScale(16),
                    fontFamily: "Poppins-SemiBold",
                    color: "#1A1A1A",
                  }}
                >
                  कृपया नोंदणी करण्यापूर्वी आपले वय आणि वैयक्तिक माहिती अचूक
                  असल्याची खात्री करा.
                </Text>
              </View>

              <SelectDropdown
                data={mockSelects[1].height ?? []}
                value={height}
                setValue={setHeight}
                label="Height (उंची)"
                errorMsg={errors.heightCm ?? ""}
              />

              <SelectDropdown
                data={mockSelects[4].education ?? []}
                value={education}
                setValue={setEducation}
                label="Education (शिक्षण)"
                errorMsg={errors.highestEducationCategory ?? ""}
              />

              <SelectDropdown
                data={mockSelects[6].occupation ?? []}
                value={occupation}
                setValue={setOccupation}
                label="Occupation (व्यवसाय)"
                errorMsg={errors.employmentSector ?? ""}
              />

              <SelectDropdown
                data={mockSelects[18].profileCreatedByOptions ?? []}
                value={profileCreatedBy}
                setValue={setProfileCreatedBy}
                label="Profile Created By (द्वारा प्रोफाइल तयार केले)"
                errorMsg={errors.profileCreatedBy ?? ""}
              />

              <View style={{ flexDirection: "row", gap: scale(12) }}>
                <SelectDropdown
                  data={mockSelects[7].religion ?? []}
                  value={religion}
                  setValue={setReligion}
                  search={false}
                  label="Religion (धर्म)"
                  errorMsg={""}
                />

                <SelectDropdown
                  data={mockSelects[8].cast ?? []}
                  value={cast}
                  setValue={setCast}
                  label="Caste (जात)"
                  search={false}
                  errorMsg={errors.subCasteId ?? ""}
                />
              </View>

              <View style={{ flexDirection: "column", gap: verticalScale(3) }}>
                <TouchableOpacity
                  style={CommonStyles.checkBoxContainer}
                  activeOpacity={0.8}
                  onPress={() => setChecked(!checked)}
                >
                  <View
                    style={[
                      CommonStyles.checkbox,
                      checked && CommonStyles.checked,
                    ]}
                  >
                    {checked && <Text style={CommonStyles.checkmark}>✓</Text>}
                  </View>

                  <Text style={CommonStyles.labelDOB}>
                    I agree to the{" "}
                    <Text
                      style={CommonStyles.termsLink}
                      onPress={() => router.push("/termscondition")}
                    >
                      Terms & Conditions
                    </Text>
                  </Text>
                </TouchableOpacity>
                {errors.termsAccepted && (
                  <Text
                    style={[
                      CommonStyles.errorText,
                      { paddingHorizontal: 0, marginTop: verticalScale(3) },
                    ]}
                  >
                    {errors.termsAccepted}
                  </Text>
                )}
              </View>

              <CustomButton
                styleGradient={{ borderRadius: verticalScale(30) }}
                title="Continue"
                onPress={() => handleRegister()}
                loading={isLoading}
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default Registration;
