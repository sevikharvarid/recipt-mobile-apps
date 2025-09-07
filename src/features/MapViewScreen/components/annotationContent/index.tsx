import IcMarker from '@assets/svg/ic_marker.svg';
import { Colors } from '@utils/constants';
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface AnnotationContentProps {
    title: string;
    btnText?: string;
    onPress?: VoidCallBack;
}

export function AnnotationContent({ title, btnText = "Btn", onPress }: AnnotationContentProps) {
    console.log("🚀 ~ AnnotationContent ~ btnText:", btnText)
    return (
        <View style={styles.touchableContainer}>
            <TouchableOpacity style={styles.touchable} onPress={onPress}>
                <IcMarker
                    style={styles.image}
                    height={40}
                    width={40}
                />
                <Text style={styles.touchableText}>{btnText}</Text>
            </TouchableOpacity>
        </View>
    );
}


const styles = StyleSheet.create({
    touchableContainer: {
        borderColor: "black",
        borderWidth: 1.0,
    },
    touchable: {
        alignItems: "center",
        justifyContent: "center",
    },
    touchableText: {
        color: Colors.primary.base,
        fontWeight: "bold",
    },
    image: {
        marginBottom:10,
        alignSelf: 'center',
        resizeMode: 'center',
    },

});