import { Platform, StatusBar } from "react-native";

export const color = {
    bg: '#eed7dc',
    surface: '#ffb5eb',
    border: '#e2d0e2',
    text: '#000000',
    muted: '#030303',
    cyan: '#e2fdff',
    heart: '#8fcdff'
}

export const TOP_INSET = Platform.os === 'android' ? StatusBar.currentHeight || 0:44;