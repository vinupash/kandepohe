import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";
import { Alert01Icon, CircleCheckBigIcon } from "./icons";
import { Colors, Fonts } from "../constants/theme";

interface AlertPopupProps {
  showPopup: () => void;
  onPress: () => void;
  btnName?: string;
  messageAlert?: string;
  alertTitle?: string;
  alertType?: "success" | "error" | "duplicate";
}

const AlertPopup = ({
  showPopup,
  onPress,
  btnName,
  messageAlert,
  alertTitle,
  alertType = "error",
}: AlertPopupProps) => {
  const isSuccess = alertType === "success";

  return (
    <View style={styles.popupOverlay}>
      <View style={styles.popupContainer}>
        <View style={styles.popupIconWrapper}>
          {isSuccess ? (
            <CircleCheckBigIcon size={scale(24)} color={Colors.white} />
          ) : (
            <Alert01Icon size={scale(24)} color={Colors.white} />
          )}
        </View>

        <Text style={styles.popupTitle}>{alertTitle}</Text>

        <Text style={styles.popupDescription}>{messageAlert}</Text>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.popupPrimaryButton}
          onPress={onPress}
        >
          <Text style={styles.popupPrimaryButtonText}>{btnName}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AlertPopup;

const styles = StyleSheet.create({
  popupOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.65)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scale(25),
    zIndex: 10,
  },

  popupContainer: {
    width: "100%",
    backgroundColor: Colors.white,
    borderRadius: scale(18),
    paddingHorizontal: scale(22),
    paddingTop: verticalScale(28),
    paddingBottom: verticalScale(20),
    alignItems: "center",
  },

  popupCloseButton: {
    position: "absolute",
    top: verticalScale(12),
    right: scale(12),
    padding: scale(5),
  },

  popupIconWrapper: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(25),
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(15),
  },

  popupTitle: {
    fontFamily: Fonts.semiBold,
    fontSize: scale(17),
    color: Colors.black,
    textAlign: "center",
  },

  popupDescription: {
    fontFamily: Fonts.regular,
    fontSize: scale(11),
    color: Colors.text,
    textAlign: "center",
    lineHeight: verticalScale(16),
    marginTop: verticalScale(8),
    marginBottom: verticalScale(20),
  },

  popupPrimaryButton: {
    width: "100%",
    backgroundColor: Colors.primary,
    paddingVertical: verticalScale(12),
    borderRadius: scale(20),
    alignItems: "center",
  },

  popupPrimaryButtonText: {
    color: Colors.white,
    fontFamily: Fonts.regular,
    fontSize: scale(12),
  },

  popupSecondaryButton: {
    paddingVertical: verticalScale(10),
    marginTop: verticalScale(5),
  },

  popupSecondaryButtonText: {
    color: Colors.primary,
    fontFamily: Fonts.medium,
    fontSize: scale(11),
  },
});
