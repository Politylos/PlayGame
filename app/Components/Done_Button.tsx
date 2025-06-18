import React from 'react';
import {style_New_Button} from "../styles/Styles";
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {router} from "expo-router";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faPlusSquare} from '@fortawesome/free-solid-svg-icons/faPlusSquare'
const Done_Button = () =>{
    return (<View >
            <TouchableOpacity onPress={router.back} style={style_New_Button.newContainer}>
                <FontAwesomeIcon icon={faPlusSquare} style={style_New_Button.plus}/>
                <Text style={style_New_Button.new}>
                    {`Done`}
                </Text>
            </TouchableOpacity>
    </View>);
};
/*

 */
export default Done_Button;
