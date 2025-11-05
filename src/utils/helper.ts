import { Dimensions, PixelRatio, ScaledSize } from 'react-native';

let { width: SCREEN_WIDTH, height: SCREEN_HEIGHT }: ScaledSize = Dimensions.get('window');
Dimensions.addEventListener('change', ({ window }: { window: ScaledSize }) => {
    SCREEN_WIDTH = window.width;
    SCREEN_HEIGHT = window.height;
});

const STANDARD_SCREEN_DIMENSIONS = { width: 390, height: 823 };
export const RfW = (value = 0) => {
    return (SCREEN_WIDTH * value) / STANDARD_SCREEN_DIMENSIONS.width;
};
export const RfH = (value = 0) => {
    return (SCREEN_HEIGHT * value) / STANDARD_SCREEN_DIMENSIONS.height;
};
export const normalize = (size: number = 14, factor = 0.5): number => {
    const scale = SCREEN_WIDTH / STANDARD_SCREEN_DIMENSIONS.width;
    const newSize = size * scale;

    const adjustedSize = size + (newSize - size) * factor;

    const minFontSize = 10;
    const maxFontSize = 28;
    return Math.round(
        PixelRatio.roundToNearestPixel(
            Math.max(minFontSize, Math.min(maxFontSize, adjustedSize))
        )
    );
};

export { SCREEN_HEIGHT, SCREEN_WIDTH };
