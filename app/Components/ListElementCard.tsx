import React from 'react';
import {style_ElementCard, style_Card, styles_ListElementCard} from "../styles/Styles";
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {router} from "expo-router";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faPencil} from '@fortawesome/free-solid-svg-icons/faPencil'
import {faDownload} from '@fortawesome/free-solid-svg-icons/faDownload'
import Card from "./Card";
import { Svg, Path } from 'react-native-svg';
const InnerCard = (props) => {
    return (
        <>
            <View style={styles_ListElementCard.nameandType}>
                <Text style={styles_ListElementCard.boppysBops}>
                    {props.listName}
                </Text>
                <View style={styles_ListElementCard.frame21}>
                    <View style={styles_ListElementCard.frame22}>
                        <Text style={styles_ListElementCard.sword}>
                            {`sword`}
                        </Text>
                        <Text style={styles_ListElementCard._sword}>
                            {`sword`}
                        </Text>
                    </View>
                    <Text style={styles_ListElementCard.faction}>
                        {props.faction}
                    </Text>
                </View>
            </View>
            <View style={styles_ListElementCard.frame42}>
                <Text style={styles_ListElementCard.ballpile}>
                    {`ball-pile`}
                </Text>
                <Text style={styles_ListElementCard._240}>
                    {props.TotalPoints}
                </Text>
            </View>
        </>)
}
const ListElementCard = (props) =>{
    return (<Card children={<InnerCard Name={""}/>} />)
};

export default ListElementCard;

/*
<View style={styles.frame8}>
<Svg style={styles.clipboardlist} width="24" height="25" viewBox="0 0 24 25" fill="none" >
<Path d="M18.7093 0.809448C20.3737 1.77039 21.2023 3.7102 20.8628 5.5169L22.4055 6.40752C23.8263 7.22784 24.3238 9.08478 23.5035 10.5056L16.0035 23.496C15.1598 24.9574 13.3263 25.4144 11.9055 24.5941L1.51315 18.5941C0.0517319 17.7503 -0.428676 15.9574 0.415074 14.496L7.91507 1.5056C8.73539 0.084777 10.5517 -0.436226 12.0132 0.407524L13.5152 1.27471C14.9101 0.077386 17.0043 -0.174927 18.7093 0.809448ZM17.2093 3.40752C16.4786 2.98565 15.5587 3.26645 15.1603 3.95656C14.7384 4.68727 14.9786 5.58372 15.7093 6.0056C16.3994 6.40404 17.3365 6.18727 17.7583 5.45656C18.1568 4.76645 17.8994 3.80596 17.2093 3.40752ZM7.46291 9.03877C7.13478 9.6071 7.30636 10.2474 7.87469 10.5756C8.40242 10.8802 9.08334 10.7321 9.41147 10.1638C9.71615 9.63604 9.52742 8.93168 8.99969 8.62699C8.43136 8.29887 7.7676 8.51104 7.46291 9.03877ZM12.0598 10.8268C11.6944 10.6158 11.2228 10.7765 11.0353 11.1013C10.8243 11.4666 10.9444 11.9149 11.3098 12.1258L16.5059 15.1258C16.8307 15.3133 17.3195 15.2166 17.5305 14.8513C17.718 14.5265 17.5807 14.0143 17.2559 13.8268L12.0598 10.8268ZM5.21291 12.9359C4.88478 13.5042 5.05636 14.1445 5.62469 14.4727C6.15242 14.7774 6.83334 14.6292 7.16147 14.0609C7.46615 13.5332 7.27742 12.8288 6.74969 12.5241C6.18136 12.196 5.5176 12.4082 5.21291 12.9359ZM8.78526 14.9984C8.57433 15.3637 8.69443 15.812 9.05978 16.0229L14.2559 19.0229C14.5807 19.2104 15.0695 19.1137 15.2805 18.7484C15.468 18.4236 15.3307 17.9114 15.0059 17.7239L9.80978 14.7239C9.44443 14.5129 8.97276 14.6736 8.78526 14.9984Z" fill="#99D8C9"/>
</Svg>
<Text style={styles.lists}>
{`Lists`}
</Text>
</View>
<Text style={styles.chevronright}>
{`chevron-right`}
</Text>
 */