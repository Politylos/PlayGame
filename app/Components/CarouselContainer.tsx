import Carousel, {ICarouselInstance} from "react-native-reanimated-carousel";
import {useSharedValue} from "react-native-reanimated";
import {Button, View} from "react-native";
import {width} from "@fortawesome/free-solid-svg-icons/fa0";
import {router} from "expo-router";
import CarouselElement from "./CarouselElement";
import * as React from "react";
import CarouselContainerElement from "./CarouselElement";
import {Text} from 'react-native'

const CarouselContainer = (props) =>{
    let StartNew = [{"GameName":"Warhammer 40k","Players":null,"location":"/Create"}]
    console.log("what is the props:",props)
    console.log(props['Elements'])
    if (props.Elements){
        StartNew = StartNew.concat(props.Elements);
    }
    const cardViews = StartNew;
    const ref = React.useRef<ICarouselInstance>(null);
    const progress = useSharedValue<number>(0);

    console.log(cardViews);
    return (
        <View style={{flex: 1}}>
            <Carousel
                ref={ref}
                width={width}
                height={width / 1.4}
                data={cardViews}
                pagingEnabled={true}
                snapEnabled={true}
                loop={false}
                style={{
                    width: width,
                }}
                mode="parallax"
                modeConfig={{
                    parallaxScrollingScale: 0.90,
                    parallaxScrollingOffset: 40,
                    parallaxAdjacentItemScale: 0.90,
                }}
                onProgressChange={progress}
                renderItem={({index}) => (
                <CarouselContainerElement GameName={StartNew[index]["GameName"]} Players={StartNew[index]["Players"]}/>
                )}/>
        </View>
    );
}
export default CarouselContainer;


