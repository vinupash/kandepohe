import { View, FlatList, StyleSheet, Text } from "react-native";

import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { scale, verticalScale } from "react-native-size-matters";

import { CommonStyles } from "../../../constants/theme";
import { router } from "expo-router";

import Header from "../../../components/header";
import { mockProfiles } from "../../../mocks/profile_data";
import { useState } from "react";
import ViewProfileSlider from "../../../components/viewprofile";
import ProfileDetailSection from "../../../components/profiledetailsection";
import CustomButton from "../../../components/custombutton";
import MembershipPopup from "../../../components/membershippopup";

const ProfileView = () => {
  const [isMember, setIsMember] = useState(false);
  const [showMembershipPopup, setShowMembershipPopup] = useState(false);

  const handleOpenProfile = (id: string) => {
    console.log("Open profile:", id);
    if (!isMember) {
      setShowMembershipPopup(true);
      return;
    }
    router.push("/profileview/profileview");

    // router.push({
    //   pathname: "/profile/[id]",
    //   params: { id },
    // });
  };

  const handleCall = () => {
    if (!isMember) {
      setShowMembershipPopup(true);
      return;
    }

    console.log("Call profile");
  };

  const handleDownload = () => {
    if (!isMember) {
      setShowMembershipPopup(true);
      return;
    }

    console.log("Download profile");
  };
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={CommonStyles.container}
        edges={["left", "right", "top", "bottom"]}
      >
        <Header
          backButton={true}
          onPress={() => router.back()}
          screenTitle={mockProfiles[0].name}
          isLogo={false}
        />
        <FlatList
          data={[mockProfiles[0]]}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <>
              <View style={styles.profileContainer}>
                <ViewProfileSlider
                  images={item.image}
                  isMember={isMember}
                  height={verticalScale(400)}
                  isVerified={true}
                  name={item.name}
                  age={item.age}
                  professional={item.occupation}
                  location={item.location}
                  onCall={handleCall}
                  onDownload={handleDownload}
                />
              </View>
              <View style={{ flexDirection: "column", gap: verticalScale(10) }}>
                <ProfileDetailSection
                  name={item.name}
                  age={item.age}
                  gender={item.gender}
                />
                <CustomButton
                  styleGradient={{ borderRadius: verticalScale(30) }}
                  title="Download Profile"
                  onPress={handleDownload}
                  loading={false}
                />
              </View>
            </>
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
        {/* Custom Membership Popup */}
        {showMembershipPopup && (
          <MembershipPopup
            viewPlans={() => {
              setShowMembershipPopup(false);
              router.push("/membership/membershipplans");
            }}
            showPopup={() => setShowMembershipPopup(false)}
            maybeLater={() => setShowMembershipPopup(false)}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default ProfileView;

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(15),
  },
  profileContainer: {
    width: "100%",
    marginBottom: verticalScale(15),
    borderRadius: verticalScale(10),
    overflow: "hidden",
  },
});
