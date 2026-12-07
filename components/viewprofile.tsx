import { useState, useEffect, useRef } from "react";

import {
  View,
  FlatList,
  StyleSheet,
  useWindowDimensions,
  Text,
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Platform,
} from "react-native";

import { Image, type ImageSource } from "expo-image";
import { scale, verticalScale } from "react-native-size-matters";
import { Colors, Fonts } from "../constants/theme";

import {
  CallIcon,
  CallLocked02Icon,
  DownloadIcon,
  StarIcon,
  UserCheckIcon,
} from "./icons";

import { LinearGradient } from "expo-linear-gradient";

interface ViewProfileSliderProps {
  images: ImageSource[];
  isMember?: boolean;
  height?: number;
  onCall?: () => void;
  onDownload?: () => void;
  onShortlist?: (shortlisted: boolean) => void;
  handleCall?: () => void;
  handleDownload?: () => void;
  isVerified?: boolean;
  name: string;
  age: number;
  professional?: string;
  location?: string;
}

const ViewProfileSlider = ({
  images = [],
  isMember = false,
  height = verticalScale(400),
  isVerified = false,
  onShortlist,
  onDownload,
  onCall,
  name,
  age,
  location,
  professional,
}: ViewProfileSliderProps) => {
  const { width } = useWindowDimensions();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isShortlisted, setIsShortlisted] = useState(false);

  const flatListRef = useRef<FlatList<ImageSource>>(null);

  // Update active dot when manually dragging
  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);

    setActiveIndex(Math.min(index, images.length - 1));
  };

  // Auto scroll every 10 seconds
  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % images.length;

        flatListRef.current?.scrollToOffset({
          offset: nextIndex * width,
          animated: true,
        });

        return nextIndex;
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [images.length, width]);

  // Reset slider when images change
  useEffect(() => {
    setActiveIndex(0);

    flatListRef.current?.scrollToOffset({
      offset: 0,
      animated: false,
    });
  }, [images]);

  if (!images.length) return null;

  // Shortlist action
  const handleShortlist = () => {
    const newValue = !isShortlisted;

    setIsShortlisted(newValue);
    onShortlist?.(newValue);
  };

  return (
    <View style={[styles.container, { height }]}>
      <FlatList
        ref={flatListRef}
        data={images}
        horizontal
        pagingEnabled
        scrollEnabled={true}
        snapToInterval={width}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        onMomentumScrollEnd={handleScrollEnd}
        renderItem={({ item }) => (
          <Image
            source={item}
            contentFit="cover"
            transition={300}
            // blurRadius={isMember ? 0 : 25}
            blurRadius={isMember ? 0 : Platform.OS === "ios" ? 30 : 10}
            style={{ width, height }}
          />
        )}
      />

      {/* Verified Badge */}
      {isVerified && (
        <View style={styles.verifiedBadge}>
          <UserCheckIcon size={scale(13)} color={Colors.primary} />
          <Text style={styles.verifiedText}>Verified</Text>
        </View>
      )}

      {/* Pagination Dots */}
      {images.length > 1 && (
        <View style={styles.pagination}>
          {images.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, activeIndex === index && styles.activeDot]}
            />
          ))}
        </View>
      )}

      {/* Bottom Gradient */}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.98)"]}
        locations={[0, 1]}
        style={styles.profileOverlay}
        pointerEvents="box-none"
      >
        {/* Profile Details */}
        <View style={styles.profileDetailsWrapper}>
          <View style={styles.profileNameWrapper}>
            <Text style={styles.profileName}>{name},</Text>

            <Text style={styles.profileName}>{age}</Text>
          </View>

          <View style={styles.profileInfoRow}>
            <Text style={styles.profileText}>Professional:</Text>

            <Text style={styles.profileText}>{professional}</Text>
          </View>

          <View style={styles.profileInfoRow}>
            <Text style={styles.profileText}>Location:</Text>

            <Text style={styles.profileText}>{location}</Text>
          </View>
        </View>
        {/* Action Buttons */}
        <View style={styles.actionContainer}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.actionButtonCircle, { borderColor: Colors.success }]}
            onPress={onCall}
          >
            {isMember ? (
              <CallIcon size={verticalScale(18)} color={Colors.success} />
            ) : (
              <CallLocked02Icon
                size={verticalScale(18)}
                color={Colors.success}
              />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.actionButtonCircle,
              {
                borderColor: Colors.primary,
                backgroundColor: isShortlisted ? Colors.primary : "transparent",
              },
            ]}
            onPress={handleShortlist}
          >
            <StarIcon color={isShortlisted ? Colors.white : Colors.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.actionButtonCircle, { borderColor: "#2878D0" }]}
            onPress={onDownload}
          >
            <DownloadIcon size={verticalScale(20)} color="#2878D0" />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
};

export default ViewProfileSlider;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#808080",
  },

  pagination: {
    position: "absolute",
    top: verticalScale(12),
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
    zIndex: 2,
  },

  dot: {
    width: scale(6),
    height: scale(6),
    borderRadius: scale(4),
    backgroundColor: Colors.white,
  },

  activeDot: {
    width: scale(17),
    backgroundColor: Colors.primary,
  },

  verifiedBadge: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    gap: scale(3),
    backgroundColor: "rgba(230, 49, 87, 0.15)",
    paddingHorizontal: scale(7),
    paddingVertical: verticalScale(3),
    borderRadius: scale(12),
    top: scale(12),
    left: scale(12),
  },

  verifiedText: {
    color: Colors.primary,
    fontSize: scale(9),
    fontFamily: Fonts.regular,
  },

  profileOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "flex-end",
    paddingHorizontal: scale(15),
    paddingBottom: verticalScale(15),
    minHeight: verticalScale(190),
    height: verticalScale(250),
  },

  actionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(14),
    gap: scale(10),
  },

  actionButtonCircle: {
    width: verticalScale(40),
    height: verticalScale(40),
    borderRadius: verticalScale(20),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },

  profileDetailsWrapper: {
    gap: verticalScale(1),
  },

  profileNameWrapper: {
    flexDirection: "row",
    gap: verticalScale(5),
    justifyContent: "center",
  },

  profileName: {
    color: Colors.white,
    fontSize: scale(22),
    fontFamily: Fonts.semiBold,
    textAlign: "center",
  },

  profileInfoRow: {
    flexDirection: "row",
    gap: verticalScale(5),
    justifyContent: "center",
  },

  profileText: {
    fontFamily: Fonts.regular,
    color: Colors.white,
    fontSize: verticalScale(12),
  },
});
