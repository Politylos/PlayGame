import * as React from "react";
import {width} from "@fortawesome/free-solid-svg-icons/fa0";
import {Button, View} from "react-native";
import {router} from "expo-router";
import {Text} from 'react-native'

interface CarouselContainerElementProps {
    GameName :string,
    Players : any
}

const CarouselContainerElement = (props:CarouselContainerElementProps) => {
    //console.log("Creating CarouselElement");
    console.log(props);
    //console.log("is there players:",props.Players == null);
    //let hasPlayers = props.Players != null
    // @ts-ignore
    // @ts-ignore
    return (<View
        style={{
            backgroundColor: "#F1EEFF",
            borderRadius: 15,
            display: 'flex',
            height: 250,
            padding: 15,
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            width: width - 20
        }}
    >
        <View style={{
            display: 'flex',
            flexWrap: 'wrap',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: "100%",
        }}>
            <View style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: "flex-start",
                backgroundColor: "#311F81",
                borderRadius: 13,
            }}>
                <Button
                    color={"white"}
                    title="Press me"
                    onPress={() => router.navigate("/GameCreate")}/>
            </View>
            <View style={{
                display: 'flex',
                justifyContent: 'space-between',
                backgroundColor: '#fff',
                borderRadius: 13,
                height: "100%",
                alignItems: "center",
                flexDirection: 'row',
            }}>
                {//{hasPlayers && <Text> there is a player</Text>}
                }
            </View>
        </View>
        <Text>{props.GameName}</Text>
    </View>)
}
export default CarouselContainerElement;