import { Text, StyleSheet, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";
import { FemaleSymbolIcon, MaleSymbolIcon } from "./icons";
import { Colors, CommonStyles, Fonts } from "../constants/theme";

interface ProfileDetailSectionProps {
  name?: string;
  age?: number;
  gender?: string | undefined;
  maritalStatus?: string | "No data Found";
  bloodGroup?: string;
  placeBirth?: string;
  timeBirth?: string;
  complexion?: string;
  motherToungue?: string;
  religion?: string;
  caste?: string;
  subCaste?: string;
  // religion?:string
  // religion?:string
  // religion?:string
  // religion?:string
}

const renderDetail = (label: string, value: string) => (
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailSeparator}>:</Text>
    <Text style={styles.detailValue}>{value?.trim() || "No Data Found"}</Text>
  </View>
);

const ProfileDetailSection = ({
  name,
  age,
  gender,
  maritalStatus,
  bloodGroup,
  placeBirth,
  timeBirth,
  complexion,
  motherToungue,
  religion,
  caste,
  subCaste,
}: ProfileDetailSectionProps) => {
  return (
    <View style={{ flexDirection: "column", gap: verticalScale(12) }}>
      <Text style={styles.sectionTitle}>Basic Information</Text>
      {renderDetail("Name", "John Doe")}
      {renderDetail("Date of Birth", "21 Dec 1990")}
      {renderDetail("Age", "35 Years")}
      {renderDetail("Height", "5 ft 7 in")}
      {renderDetail("Marital Status", "Never Married")}
      {renderDetail("Blood Group", "O+")}
      {renderDetail("Place Of Birth (जन्म स्थान)", "Mumbai")}
      {renderDetail("Time Of Birth (जन्म वेळ)", "Mumbai")}
      {renderDetail("Complexion (वर्ण)", "Mumbai")}
      {renderDetail("Mother Toungue (मातृभाषा)", "Mumbai")}
      {renderDetail("Religion (धर्म)", "Mumbai")}
      {renderDetail("Caste (जात)", "Mumbai")}
      {renderDetail("Sub Caste (उपजात)", "Mumbai")}
      <View style={CommonStyles.separator} />
      <Text style={styles.sectionTitle}>Family Information</Text>
      {renderDetail("Father's Name", "-")}
      {renderDetail("Mother's Name", "-")}
      {renderDetail("Native Place", "-")}
      <View style={CommonStyles.separator} />
      <Text style={styles.sectionTitle}>Professional Details</Text>
      {renderDetail("Education (शिक्षण)", "-")}
      {renderDetail("Education Details (शिक्षणाची सविस्तर माहिती)", "-")}
      {renderDetail("Occupation (व्यवसाय)", "Software Developer")}
      {renderDetail("Occupation Details (व्यवसायाचा तपशील)", "-")}
      <View style={CommonStyles.separator} />
      <Text style={styles.sectionTitle}>Contact Details</Text>
      {renderDetail("Mobile Number", "-")}
      {renderDetail("Alternate Number", "-")}
      {renderDetail("Email Address", "-")}
      {renderDetail("Address", "-")}
      <View style={CommonStyles.separator} />
      <Text style={styles.sectionTitle}>Horoscope</Text>
      {renderDetail("Gothra (गोत्र)", "-")}
      {renderDetail("Star (नक्षत्र)", "-")}
      {renderDetail("Moonsign (चंद्रराशी)", "-")}
      {renderDetail("Yoni (योनी)", "-")}
      {renderDetail("Devak (देवक)", "-")}
      {renderDetail("Gan (गण)", "-")}
      {renderDetail("Nadi (नाडी)", "-")}
      {renderDetail("Horoscope Match? (कुंडली जुळली पाहिजे ?)", "-")}
      {renderDetail("Are You Manglik? (आपण मांगलिक आहात?)", "-")}
      <View
        style={[CommonStyles.separator, { marginBottom: verticalScale(10) }]}
      />
    </View>
  );
};

export default ProfileDetailSection;

const styles = StyleSheet.create({
  profileDetailWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: verticalScale(1),
  },
  iconWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  nameTitle: { fontSize: verticalScale(18), fontFamily: Fonts.semiBold },
  detailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  detailLabel: {
    fontFamily: Fonts.semiBold,
    fontSize: verticalScale(11),
    color: "#1A1A1A",
    width: "42%",
  },

  detailSeparator: {
    fontFamily: Fonts.medium,
    fontSize: verticalScale(11),
    color: "#999999",
    marginHorizontal: scale(5),
  },

  detailValue: {
    flex: 1,
    fontFamily: "Poppins-Regular",
    fontSize: verticalScale(11),
    color: "#1A1A1A",
  },

  section: {
    paddingHorizontal: verticalScale(16),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(15),
  },

  sectionTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: scale(15),
    color: Colors.primary,
    // marginBottom: verticalScale(10),
  },
});
