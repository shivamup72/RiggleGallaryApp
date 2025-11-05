import React, { useRef, useState, useCallback, FC, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, StatusBar, Animated, FlatList, Image, Dimensions } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS } from '../constants/Colors';
import { RfH, RfW } from '../utils/helper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../utils/types';
import ImageViewing from 'react-native-image-viewing';

type FullScreenImageRouteProp = RouteProp<RootStackParamList, 'FullScreenImage'>;
type FullScreenImageNavigationProp = NativeStackNavigationProp<RootStackParamList, 'FullScreenImage'>;

const FullScreenImage: FC = () => {
    const route = useRoute<FullScreenImageRouteProp>();
    const navigation = useNavigation<FullScreenImageNavigationProp>();
    const params = route.params;
    const { images = [], index = 0 } = params || {};

    const [currentIndex, setCurrentIndex] = useState<number>(index);
    const [controlsVisible, setControlsVisible] = useState<boolean>(true);
    const [visible, setVisible] = useState<boolean>(true);

    const currentIndexRef = useRef<number>(index);
    const fadeAnim = useRef(new Animated.Value(1)).current;

    const handleIndexChange = useCallback((newIndex: number) => {
        currentIndexRef.current = newIndex;
        setCurrentIndex(newIndex);
    }, []);

    const handleClose = useCallback(() => {
        setVisible(false);
        setTimeout(() => navigation.goBack(), 100);
    }, [navigation]);

    const toggleControls = useCallback(() => {
        const toValue = controlsVisible ? 0 : 1;
        setControlsVisible(prev => !prev);

        Animated.timing(fadeAnim, {
            toValue,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }, [controlsVisible, fadeAnim]);

    const HeaderComponent = useCallback(() => (
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
            <TouchableOpacity
                onPress={handleClose}
                style={styles.closeButton}
                activeOpacity={0.7}
                accessibilityLabel="Close"
                accessibilityRole="button">
                <Ionicons name="close" size={28} color={COLORS.white} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.headerCenter}
                onPress={toggleControls}
                activeOpacity={1}>
                <Text style={styles.headerText}>
                    {currentIndex + 1} / {images.length}
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.headerSpacer}
                onPress={toggleControls}
                activeOpacity={1}
            />
        </Animated.View>
    ), [currentIndex, images.length, handleClose, fadeAnim, toggleControls]);

    const FooterComponent = useCallback(() => {
        const MAX_DOTS = 10;
        const displayImages = images.slice(0, MAX_DOTS);
        const remainingCount = images.length - MAX_DOTS;

        return (
            <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
                <View style={styles.paginationDots}>
                    {displayImages.map((_, idx: number) => (
                        <View
                            key={`dot-${idx}`}
                            style={[
                                styles.dot,
                                currentIndex === idx && styles.activeDot
                            ]}
                        />
                    ))}
                    {remainingCount > 0 && (
                        <Text style={styles.moreText}>+{remainingCount}</Text>
                    )}
                </View>
            </Animated.View>
        );
    }, [images, currentIndex, fadeAnim]);

    const imageList = images.map((uri: string) => {
        return { uri };
    });
    if (!visible) {
        return null;
    }

    return (
        <View style={styles.container}>
            <StatusBar
                barStyle="light-content"
                backgroundColor={COLORS.black}
            />
            <ImageViewing
                images={imageList}
                imageIndex={index}
                visible={true}
                onRequestClose={handleClose}
                onImageIndexChange={handleIndexChange}
                backgroundColor={COLORS.black}
                swipeToCloseEnabled={false}
                doubleTapToZoomEnabled={true}
                animationType="fade"
                HeaderComponent={HeaderComponent}
                FooterComponent={images.length > 1 ? FooterComponent : undefined}
            />
        </View>
    );
};

export default FullScreenImage;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.black,
    },
    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: RfW(20),
        paddingTop: RfH(50),
        paddingBottom: RfH(16),
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        zIndex: 10,
    },
    closeButton: {
        width: RfW(44),
        height: RfH(44),
        borderRadius: RfW(22),
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    headerCenter: {
        flex: 1,
        alignItems: 'center',
    },
    headerSpacer: {
        width: RfW(40),
    },
    headerText: {
        color: COLORS.white,
        fontSize: RfH(17),
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingVertical: RfH(24),
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        alignItems: 'center',
        zIndex: 10,
    },
    paginationDots: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: RfW(6),
        flexWrap: 'wrap',
        maxWidth: RfW(300),
    },
    dot: {
        width: RfW(6),
        height: RfW(6),
        borderRadius: RfW(3),
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
    },
    activeDot: {
        width: RfW(20),
        height: RfW(6),
        backgroundColor: COLORS.primary,
        borderRadius: RfW(3),
    },
    moreText: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: RfH(12),
        fontWeight: '500',
        marginLeft: RfW(4),
    },
});
