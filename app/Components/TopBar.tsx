import React from 'react';
import Back_button from "../Components/Back_Button"
import Done_Button from "../Components/Done_Button"
import {View} from "react-native";
import {style_TopBar} from "../styles/Styles";
const TopBar = () =>{
    return (<View style={style_TopBar.headerContainer}><Back_button/><Done_Button/></View>);
};
/*

 */
export default TopBar;
