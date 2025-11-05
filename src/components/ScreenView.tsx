import { StatusBar, StyleSheet, View } from 'react-native'
import React, { PropsWithChildren } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS } from '../constants/Colors';

interface ScreenViewProps {
    style?: object;
}

const ScreenView: React.FC<PropsWithChildren<ScreenViewProps>> = ({ children, style }) => {
    return (
        <SafeAreaView edges={['top', 'bottom']} style={[styles.container, style]}>
            <StatusBar
                backgroundColor={COLORS.white}
                barStyle="dark-content"
            />
            {children}
        </SafeAreaView>
    )
}

export default ScreenView

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA'
    }
})