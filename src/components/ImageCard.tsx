import React, { useEffect, useRef, memo } from 'react';
import { TouchableOpacity, Image, StyleSheet, View, Animated } from 'react-native';
import { COLORS } from '../constants/Colors';
import { RfH, RfW, SCREEN_WIDTH } from '../utils/helper';
import Icon from 'react-native-vector-icons/Ionicons';

interface ImageCardProps {
    uri: string;
    isSelected: boolean;
    onPress: () => void;
    onLongPress: () => void;
}

const ImageCard: React.FC<ImageCardProps> = memo(({ uri, isSelected, onPress, onLongPress }) => {
    const selectionAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.spring(selectionAnim, {
            toValue: isSelected ? 1 : 0,
            tension: 80,
            friction: 6,
            useNativeDriver: true,
        }).start();
    }, [isSelected, selectionAnim]);

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
            onLongPress={onLongPress}
            style={[
                styles.container,
                isSelected && styles.selectedContainer
            ]}>
            <Image
                source={{ uri }}
                style={styles.image}
                resizeMode="cover"
            />
            {isSelected && (
                <Animated.View
                    style={[
                        styles.overlay,
                        {
                            opacity: selectionAnim,
                            transform: [{
                                scale: selectionAnim,
                            }]
                        }
                    ]}>
                    <View style={styles.checkCircle}>
                        <Icon name="checkmark" size={18} color={COLORS.white} />
                    </View>
                </Animated.View>
            )}
        </TouchableOpacity>
    );
});

ImageCard.displayName = 'ImageCard';

export default ImageCard;

const styles = StyleSheet.create({
    container: {
        marginBottom: RfH(8),
        borderRadius: RfW(12),
        overflow: 'hidden',
        elevation: 4,
        backgroundColor: COLORS.white,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        width: (SCREEN_WIDTH - RfW(32)) / 3.1,
        aspectRatio: 1,
        marginTop: RfH(6)
    },
    selectedContainer: {
        borderWidth: 3,
        borderColor: COLORS.primary,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(44, 126, 255, 0.25)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkCircle: {
        width: RfW(32),
        height: RfW(32),
        borderRadius: RfW(16),
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.white,
        elevation: 6,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
    },
});
