import React from 'react';
import {style_Back_Button, style_Card} from "../styles/Styles";
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {router} from "expo-router";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faPencil} from '@fortawesome/free-solid-svg-icons/faPencil'
import {faDownload} from '@fortawesome/free-solid-svg-icons/faDownload'
import Card from "./Card";
const InnerCard = (props) => {
    return (
    <View>
        <FontAwesomeIcon style={style_Card.sword} icon={faPencil} />
        <View style={style_Card.frame75}>
            <TouchableOpacity style={style_Card.frame38}>
                <FontAwesomeIcon style={style_Card.sword} icon={faDownload} />
            </TouchableOpacity>
        </View>
        <Text style={style_Card.warhammer40k10thEdition}>
            {props.Name}
        </Text>
    </View>)
}
const GameSystemCard = (props) =>{
    return (<Card children={<InnerCard Name={props.Name}/>} />)
};

export default GameSystemCard;