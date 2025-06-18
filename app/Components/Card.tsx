import React from 'react';
import {style_Back_Button, style_Card} from "../styles/Styles";
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {router} from "expo-router";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faArrowLeft} from '@fortawesome/free-solid-svg-icons/faArrowLeft'
const Card = (props) =>{
    return (
        <TouchableOpacity style={style_Card.rulesetContainer}>
            {props.children}
        </TouchableOpacity> )
};
/*
(<Text style={style_Card.sword}>
        {`sword`}
    </Text>
        <View style={style_Card.frame75}>
        <View style={style_Card.frame38}>
            <Text style={style_Card.arrowdowntobracket}>
                {`arrow-down-to-bracket`}
            </Text>
        </View>
    </View>
    <Text style={style_Card.warhammer40k10thEdition}>
        {props.name}
    </Text>)
 */
export default Card;
