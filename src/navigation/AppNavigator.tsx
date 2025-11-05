import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GalleryScreen from '../screens/GalleryScreen';
import FullScreenImage from '../screens/FullScreenImage';
import { RootStackParamList } from '../utils/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => (
    <NavigationContainer>
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animation: 'none',
            }}>
            <Stack.Screen name="Gallery" component={GalleryScreen} />
            <Stack.Screen
                name="FullScreenImage"
                component={FullScreenImage}
                options={{
                    presentation: 'fullScreenModal',
                    animation: 'fade',
                    gestureEnabled: false,
                }}
            />
        </Stack.Navigator>
    </NavigationContainer>
);

export default AppNavigator;
