import React from 'react';
import {StyleSheet, View, Button, SafeAreaView, Text, Touchable, TouchableOpacity} from 'react-native';
import {Style_Accordion} from "../styles/Styles"
import Animated, {
    useAnimatedStyle,
    useDerivedValue,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

function AccordionItem({
                           isExpanded,
                           children,
                           viewKey,
                           style,
                           duration = 500,
                       }) {
    const height = useSharedValue(0);

    const derivedHeight = useDerivedValue(() =>
        withTiming(height.value * Number(isExpanded.value), {
            duration,
        })
    );
    const bodyStyle = useAnimatedStyle(() => ({
        height: derivedHeight.value,
    }));

    return (
        <Animated.View
            key={`accordionItem_${viewKey}`}
            style={[styles.animatedView, bodyStyle, style]}>
            <View
                onLayout={(e) => {
                    height.value = e.nativeEvent.layout.height;
                }}
                style={styles.wrapper}>
                {children}
            </View>
        </Animated.View>
    );
}

function Item() {
    return <View style={styles.box} />;
}

function Parent({ open }) {
    return (
        <View style={styles.parent}>
            <AccordionItem isExpanded={open} viewKey="Accordion">
                <Item />
            </AccordionItem>
        </View>
    );
}

const Accordion = (props) => {
    const open = useSharedValue(false);
    const onPress = () => {
        open.value = !open.value;
    };

    return (
        <View style={Style_Accordion.Container}><TouchableOpacity style={Style_Accordion.listNewListFieldsContainer} onPress={onPress}><Text>{props.Heading}</Text></TouchableOpacity>
                <Parent open={open}/>
        </View>
    );
}
export default Accordion;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingTop: 24,
    },
    buttonContainer: {
        flex: 1,
        paddingBottom: 1,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    parent: {
        width: 200,
    },
    wrapper: {
        width: '100%',
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
    },
    animatedView: {
        width: '100%',
        overflow: 'hidden',
    },
    box: {
        height: 120,
        width: 120,
        color: '#f8f9ff',
        backgroundColor: '#b58df1',
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
});