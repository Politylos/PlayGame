import * as React from "react";
import {Button, Dimensions, ScrollView, Text, View} from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel, {
    ICarouselInstance,
    Pagination,
} from "react-native-reanimated-carousel";
import {useState} from "react";
import {router} from "expo-router";
import ListElementCard from "./Components/ListElementCard";
import ListHeadingMainPage from "./Components/ListHeadingMainPage";
import CarouselContainer from "./Components/CarouselContainer";


const width = Dimensions.get("window").width;
function GamesCaroudel(views){
    let StartNew = [{"GameName":"Warhammer 40k","Players":null,"location":"/Create"}]
    if (views){
        StartNew = StartNew.concat(views);
    }
    const cardViews = StartNew;
    const ref = React.useRef<ICarouselInstance>(null);
    const progress = useSharedValue<number>(0);

    console.log(cardViews);
    return (
        <><View style={{flex: 1}}>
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
                    <View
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
                                {cardViews[index]["Players"] != null && <Text> there is a player</Text>}
                            </View>
                        </View>
                        <Text style={{textAlign: "center", fontSize: 30}}>{cardViews[index]["GameName"]}</Text>
                    </View>
                )}/>

            <Button
                color={"black"}
                title="A Button"
                onPress={() => router.navigate("/GameCreate")}/>
        </View><View>
            <ListHeadingMainPage></ListHeadingMainPage>
        </View></>
    );
}
function App() {
    const ref = React.useRef<ICarouselInstance>(null);
    const progress = useSharedValue<number>(0);

    const onPressPagination = (index: number) => {
        ref.current?.scrollTo({
            /**
             * Calculate the difference between the current index and the target index
             * to ensure that the carousel scrolls to the nearest index
             */
            count: index - progress.value,
            animated: true,
        });
    };
/*
    return (
        <View style={{ flex: 1}}>
            <Carousel
                ref={ref}
                width={width}
                height={width/1.4}
                data={data}
                pagingEnabled={true}
                snapEnabled={true}
                loop={false}
                style={{
                    width: width,
                }}
                mode="parallax"
                modeConfig={{
                    parallaxScrollingScale: 0.85,
                    parallaxScrollingOffset: 50,
                    parallaxAdjacentItemScale:0.85,
                }}
                onProgressChange={progress}
                renderItem={({ index }) => (
                    <View
                        style={{
                            backgroundColor: "#F1EEFF",
                            borderRadius: 15,
                            display: 'flex',
                            height: 250,
                            padding: 15,
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            flexShrink: 0,
                        }}
                    >
                        <View style={{backgroundColor: "#311F81", borderRadius:13}}>
                        <Button
                            color={"white"}
                            title="Press me"
                            onPress={() => console.log("Press me")}

                        />
                        </View>
                        <Text style={{ textAlign: "center", fontSize: 30 }}>{index}</Text>
                    </View>
                )}
            />


        </View>
    );*/return (
        <ScrollView>
            <CarouselContainer Elements={[{"GameName":"game 1","Players":[12,1],},{"GameName":"game 3","Players":[12,1],},{"GameName":"game 2","Players":[12,1],}]} />
            <View>
                <ListHeadingMainPage></ListHeadingMainPage>
                <View>
                    <ListElementCard></ListElementCard>
                </View>
            </View>
        </ScrollView>);
}

export default App;