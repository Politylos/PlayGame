import React from 'react';
import {style_Back_Button} from "../styles/Styles";
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {router} from "expo-router";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faArrowLeft} from '@fortawesome/free-solid-svg-icons/faArrowLeft'
const Back_button = () =>{
    return (<View style={style_Back_Button.backContainer}>
        <TouchableOpacity onPress={router.back}>
            <FontAwesomeIcon icon={faArrowLeft} />
        </TouchableOpacity>
    </View>);
};
/*

 */
export default Back_button;
