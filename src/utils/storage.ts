import AsyncStorage from '@react-native-async-storage/async-storage';

const IMAGES_KEY = 'SAVED_IMAGES';

export const saveImages = async (images: string[]) => {
    try {
        await AsyncStorage.setItem(IMAGES_KEY, JSON.stringify(images));
    } catch (err) {
        throw err;
    }
};

export const loadImages = async (): Promise<string[]> => {
    try {
        const data = await AsyncStorage.getItem(IMAGES_KEY);
        return data ? JSON.parse(data) : [];
    } catch (err) {
        return [];
    }
};
