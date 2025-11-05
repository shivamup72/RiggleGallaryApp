import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Text,
    Animated,
    Alert,
    InteractionManager,
} from 'react-native';
import { launchImageLibrary, ImageLibraryOptions } from 'react-native-image-picker';
import { loadImages, saveImages } from '../utils/storage';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/Colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../utils/types';
import { RfH, RfW } from '../utils/helper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ScreenView from '../components/ScreenView';
import ImageCard from '../components/ImageCard';

const GalleryScreen: React.FC = () => {
    const [images, setImages] = useState<string[]>([]);
    const [selectedImages, setSelectedImages] = useState<string[]>([]);
    const [editMode, setEditMode] = useState<boolean>(false);

    const headerAnimation = useRef(new Animated.Value(0)).current;
    const selectionBarAnimation = useRef(new Animated.Value(0)).current;

    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    useEffect(() => {
        const loadSavedImages = async () => {
            try {
                const saved = await loadImages();
                if (saved && saved.length > 0) {
                    setImages(saved);
                }
            } catch (error) {
                Alert.alert('Error', 'Failed to load images');
            }
        };

        loadSavedImages();
    }, []);

    useEffect(() => {
        Animated.spring(headerAnimation, {
            toValue: 1,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
        }).start();
    }, [headerAnimation]);

    useEffect(() => {
        Animated.timing(selectionBarAnimation, {
            toValue: editMode ? 1 : 0,
            duration: 300,
            useNativeDriver: true,
        }).start();
    }, [editMode, selectionBarAnimation]);

    const addImage = useCallback(async () => {
        try {
            const options: ImageLibraryOptions = {
                mediaType: 'photo',
                selectionLimit: 0,
                quality: 1,
            };

            const result = await launchImageLibrary(options);

            if (result.assets && result.assets.length > 0) {
                const uris = result.assets
                    .map(asset => asset.uri)
                    .filter((uri): uri is string => Boolean(uri));

                const updated = [...images, ...uris];
                setImages(updated);
                await saveImages(updated);
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to select images. Please try again.');
        }
    }, [images]);

    const toggleEditMode = useCallback(() => {
        if (editMode) {
            setSelectedImages([]);
        }
        setEditMode(prev => !prev);
    }, [editMode]);

    const toggleSelectImage = useCallback((uri: string) => {
        setSelectedImages(prev =>
            prev.includes(uri)
                ? prev.filter(item => item !== uri)
                : [...prev, uri]
        );
    }, []);

    const openFullScreen = useCallback((index: number) => {
        InteractionManager.runAfterInteractions(() => {
            navigation.navigate('FullScreenImage', { images, index });
        });
    }, [images, navigation]);

    const handlePress = useCallback((uri: string, index: number) => {
        if (editMode) {
            toggleSelectImage(uri);
        } else {
            openFullScreen(index);
        }
    }, [editMode, toggleSelectImage, openFullScreen]);

    const deleteSelected = useCallback(async () => {
        if (selectedImages.length === 0) return;

        const imageCount = selectedImages.length;
        const message = `Are you sure you want to delete ${imageCount} image${imageCount > 1 ? 's' : ''}?`;

        Alert.alert(
            'Delete Images',
            message,
            [
                {
                    text: 'Cancel',
                    style: 'cancel'
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            const updated = images.filter(img => !selectedImages.includes(img));
                            setImages(updated);
                            setSelectedImages([]);
                            await saveImages(updated);
                            setEditMode(false);
                        } catch (error) {
                            Alert.alert('Error', 'Failed to delete images. Please try again.');
                        }
                    }
                }
            ]
        );
    }, [selectedImages, images]);

    return (
        <ScreenView>
            <Animated.View
                style={[
                    styles.header,
                    {
                        transform: [{
                            translateY: headerAnimation.interpolate({
                                inputRange: [0, 1],
                                outputRange: [-50, 0],
                            })
                        }],
                        opacity: headerAnimation,
                    }
                ]}>
                <View style={styles.headerLeft}>
                    <Ionicons name="images-outline" size={24} color={COLORS.primary} />
                    <Text style={styles.title}>My Gallery</Text>
                </View>
                <View style={styles.headerRight}>
                    {images?.length > 0 && (
                        <TouchableOpacity onPress={toggleEditMode} style={styles.editButton}>
                            <Ionicons
                                name={editMode ? "close-circle-outline" : "create-outline"}
                                size={20}
                                color={editMode ? COLORS.Orange : COLORS.primary}
                            />
                            <Text style={[styles.editText, editMode && { color: COLORS.Orange }]}>
                                {editMode ? 'Cancel' : 'Select'}
                            </Text>
                        </TouchableOpacity>
                    )}

                </View>

            </Animated.View>

            {editMode && (
                <Animated.View
                    style={[
                        styles.selectionBar,
                        {
                            transform: [{
                                translateY: selectionBarAnimation.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [-60, 0],
                                })
                            }],
                            opacity: selectionBarAnimation,
                        }
                    ]}>
                    <View style={styles.selectionInfo}>
                        <Ionicons name="checkbox-outline" size={22} color={COLORS.primary} />
                        <Text style={styles.selectionText}>
                            {selectedImages.length} {selectedImages.length === 1 ? 'item' : 'items'} selected
                        </Text>
                    </View>
                    {selectedImages.length > 0 && (
                        <TouchableOpacity
                            onPress={deleteSelected}
                            style={styles.deleteButton}
                            activeOpacity={0.8}>
                            <Ionicons name="trash-outline" size={16} color={COLORS.white} />
                            <Text style={styles.deleteButtonText}>Delete</Text>
                        </TouchableOpacity>
                    )}
                </Animated.View>
            )}

            {images.length === 0 ? (
                <Animated.View
                    style={[
                        styles.emptyContainer,
                        {
                            opacity: headerAnimation,
                            transform: [{
                                scale: headerAnimation,
                            }]
                        }
                    ]}>
                    <View style={styles.emptyIconContainer}>
                        <Ionicons name="image-outline" size={80} color={COLORS.primary} />
                    </View>
                    <Text style={styles.emptyTitle}>No Images Yet</Text>
                    <Text style={styles.emptySubtitle}>
                        Tap the button below to select images{'\n'}from your gallery
                    </Text>
                    <TouchableOpacity onPress={addImage} activeOpacity={0.8}>
                        <View style={styles.emptyButton}>
                            <Ionicons name="add-circle-outline" size={20} color={COLORS.white} />
                            <Text style={styles.emptyButtonText}>Add Images</Text>
                        </View>
                    </TouchableOpacity>
                </Animated.View>
            ) : (
                <FlatList
                    data={images}
                    keyExtractor={(item, i) => `${item}-${i}`}
                    numColumns={3}
                    columnWrapperStyle={styles.columnWrapper}
                    renderItem={({ item, index }) => (
                        <ImageCard
                            uri={item}
                            isSelected={selectedImages.includes(item)}
                            onPress={() => handlePress(item, index)}
                            onLongPress={() => editMode && toggleSelectImage(item)}
                        />
                    )}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    removeClippedSubviews={false}
                />
            )}

            {images.length > 0 && (
                <TouchableOpacity style={styles.floatingButton} onPress={addImage}>
                    <Text style={styles.floatingButtonText}>Add Image</Text>
                    <View style={styles.iconContainer}>
                        <Ionicons name="add" size={18} color={COLORS.primary} />
                    </View>
                </TouchableOpacity>
            )}
        </ScreenView>
    );
};

export default GalleryScreen;

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        paddingHorizontal: RfW(20),
        paddingVertical: RfH(14),
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderColor,
        // elevation: 6,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: RfW(10),
    },
    title: {
        fontSize: RfH(22),
        fontWeight: '700',
        color: COLORS.black,
        marginLeft: RfW(8),
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: RfW(12),
    },
    editButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: RfW(6),
        paddingHorizontal: RfW(12),
        paddingVertical: RfH(6),
        borderRadius: RfW(8),
        backgroundColor: COLORS.primaryLight,
    },
    editText: {
        color: COLORS.primary,
        fontSize: RfH(15),
        fontWeight: '600',
    },
    floatingButton: {
        position: 'absolute',
        bottom: RfH(50),
        right: RfW(10),
        backgroundColor: COLORS.primary,
        flexDirection: 'row',
        alignItems: 'center',
        gap: RfW(8),
        paddingHorizontal: RfW(20),
        paddingVertical: RfH(14),
        borderRadius: RfW(30),
        elevation: 6,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        zIndex: 1000,
    },
    iconContainer: {
        backgroundColor: COLORS.white,
        borderRadius: RfW(10),
        width: RfW(20),
        height: RfH(20),
        justifyContent: 'center',
        alignItems: 'center',
    },
    floatingButtonText: {
        color: COLORS.white,
        fontSize: RfH(14),
        fontWeight: '600',
        marginLeft: RfW(4),
    },
    selectionBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: RfW(20),
        paddingVertical: RfH(14),
        backgroundColor: COLORS.primaryLight,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.primary,
        marginBottom: RfH(8),
    },
    selectionInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: RfW(8),
    },
    selectionText: {
        fontSize: RfH(15),
        fontWeight: '600',
        color: COLORS.primary,
        marginLeft: RfW(8),
    },
    deleteButton: {
        flexDirection: 'row',
        backgroundColor: COLORS.Orange,
        paddingHorizontal: RfW(16),
        paddingVertical: RfH(8),
        borderRadius: RfW(20),
        alignItems: 'center',
        gap: RfW(6),
        elevation: 3,
        shadowColor: COLORS.Orange,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
    },
    deleteButtonText: {
        color: COLORS.white,
        fontWeight: '600',
        fontSize: RfH(14),
        marginLeft: RfW(4),
    },
    columnWrapper: {
        paddingHorizontal: RfW(8),
        gap: RfW(8),
        marginHorizontal: RfW(5)
    },
    listContainer: {
        paddingTop: RfH(8),
        paddingBottom: RfH(80),
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: RfW(30),
    },
    emptyIconContainer: {
        width: RfW(140),
        height: RfW(140),
        borderRadius: RfW(70),
        backgroundColor: COLORS.primaryLight,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: RfH(24),
    },
    emptyTitle: {
        fontSize: RfH(24),
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: RfH(10),
    },
    emptySubtitle: {
        fontSize: RfH(15),
        color: COLORS.Gray,
        textAlign: 'center',
        lineHeight: RfH(22),
        marginBottom: RfH(30),
    },
    emptyButton: {
        flexDirection: 'row',
        backgroundColor: COLORS.primary,
        paddingHorizontal: RfW(28),
        paddingVertical: RfH(14),
        borderRadius: RfW(30),
        elevation: 6,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        alignItems: 'center',
        gap: RfW(8),
    },
    emptyButtonText: {
        color: COLORS.white,
        fontSize: RfH(17),
        fontWeight: '600',
        marginLeft: RfW(8),
    },
});
