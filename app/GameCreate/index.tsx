import {ScrollView, Text, View} from "react-native";
import TopBar from "../Components/TopBar"
import Accordion from "../Components/Accordion";
import Card from "../Components/Card";
import {style_Card, style_New_Button} from "../styles/Styles";
import React from "react";
import GameSystemCard from "../Components/GameSystemCard";
import ListElementCard from "../Components/ListElementCard";
export default function CreateNew(){
    return (
        <View>
            <TopBar/>
            <ScrollView>
                <GameSystemCard Name={"Warhammer 40k"}/>
            </ScrollView>

        </View>)
}
