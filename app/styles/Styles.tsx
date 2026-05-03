import {StyleSheet} from "react-native";
const UI_mid_purple = "rgba(211, 204, 241, 1)";
const Deep_purple = "#311F81";;
const UI_Light_Purple = "#F1EEFF";
const Text_purple = "#232030";
const UI_Mid_Teal = "#BCECE0";
export const style_TopBar = StyleSheet.create({
    headerContainer: {
        position: "relative",
        flexShrink: 0,
        height: 80,
        width: 393,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        columnGap: 74,
        padding: 20
    }
})
export const style_New_Button = StyleSheet.create({
    newContainer: {
        position: "relative",
        flexShrink: 0,
        height: 40,
        backgroundColor: UI_Mid_Teal,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        columnGap: 8,
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 100
    },
    new: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: Text_purple,
        fontFamily: "Hanken Grotesk",
        fontSize: 18,
        fontWeight: 500,
        lineHeight: 18
    }
    ,
    plus: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: Text_purple,
        fontFamily: "Font Awesome 6 Pro",
        fontSize: 20,
        fontWeight: 400
    }
});

export const style_Back_Button = StyleSheet.create({
    backContainer: {
        position: "relative",
        flexShrink: 0,
        height: 40,
        width: 40,
        backgroundColor: UI_Light_Purple,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        columnGap: 10,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 100
    },
    arrowleft: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: "Text_purple",
        fontFamily: "Font Awesome 6 Pro",
        fontSize: 20,
        fontWeight: 400
    }
});
export const style_ElementCard = StyleSheet.create({
    titleBarContainer: {
        position: "relative",
        alignSelf: "stretch",
        flexShrink: 0,
        height: 29,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        columnGap: 10
    },
    frame8: {
        position: "relative",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        columnGap: 10
    },
    clipboardlist: {
        position: "relative",
        flexShrink: 0,
        width: 24,
        height: 25,
        overflow: "visible"
    },
    lists: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: "rgba(35, 32, 48, 1)",
        fontFamily: "Hanken Grotesk",
        fontSize: 24,
        fontWeight: 700,
        letterSpacing: -0.48
    },
    chevronright: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: "rgba(35, 32, 48, 1)",
        fontFamily: "Font Awesome 6 Pro",
        fontSize: 24,
        fontWeight: 900
    }
});
export const style_Card = StyleSheet.create({
    rulesetContainer: {
        position: "relative",
        flexShrink: 0,
        width: 353,
        backgroundColor: UI_Light_Purple,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "flex-end",
        rowGap: 10,
        padding: 15,
        borderRadius: 15
    },
    sword: {
        position: "relative",
        flexShrink: 0,
        width: 239,
        textAlign: "left",
        color: Text_purple,
        fontFamily: "Font Awesome 6 Pro",
        fontSize: 24,
        fontWeight: 900
    },
    frame75: {
        position: "absolute",
        flexShrink: 0,
        right: 0,
        display: "flex",
        alignItems: "center",
        columnGap: 10,
        padding: 15
    },
    frame38: {
        position: "relative",
        flexShrink: 0,
        height: 32,
        width: 32,
        backgroundColor: UI_Light_Purple,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        rowGap: 10,
        padding: 10,
        borderRadius: 100
    },
    arrowdowntobracket: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: Text_purple,
        fontFamily: "Font Awesome 6 Pro",
        fontSize: 18,
        fontWeight: 900
    },
    warhammer40k10thEdition: {
        position: "relative",
        flexShrink: 0,
        width: 170,
        textAlign: "left",
        color: Text_purple,
        fontFamily: "Hanken Grotesk",
        fontSize: 18,
        fontWeight: 700,
        lineHeight: 18
    }
});
export const Style_Accordion = StyleSheet.create({
    listNewListFieldsContainer: {
        position: "relative",
        flexShrink: 0,
        width: 353,
        backgroundColor: UI_Light_Purple,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        rowGap: 20,
        padding: 20,
        borderRadius: 15
    },
    Container: {
        backgroundColor: UI_Light_Purple,
        display: "flex",

    },
    static: {
        position: "relative",
        alignSelf: "stretch",
        flexShrink: 0,
        display: "flex",
        alignItems: "flex-start",
        columnGap: 10
    },
    frame23: {
        position: "relative",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        columnGap: -6
    },
    sword: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: Deep_purple,
        fontFamily: "Font Awesome 6 Pro",
        fontSize: 14,
        fontWeight: 900
    },
    _sword: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: Deep_purple,
        fontFamily: "Font Awesome 6 Pro",
        fontSize: 14,
        fontWeight: 300
    },
    chooseafaction: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: Text_purple,
        fontFamily: "Hanken Grotesk",
        fontSize: 18,
        fontWeight: 700
    }
})
export const styles_ListElementCard = StyleSheet.create({
    listOverviewContainer: {
        position: "relative",
        flexShrink: 0,
        width: 353,
        backgroundColor: "rgba(241, 238, 255, 1)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        columnGap: 10,
        padding: 15,
        borderRadius: 15
    },
    nameandType: {
        position: "relative",
        flexShrink: 0,
        width: 133,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        rowGap: 5
    },
    boppysBops: {
        position: "relative",
        alignSelf: "stretch",
        flexShrink: 0,
        textAlign: "left",
        color: "rgba(35, 32, 48, 1)",
        fontFamily: "Hanken Grotesk",
        fontSize: 18,
        fontWeight: 700
    },
    frame21: {
        position: "relative",
        alignSelf: "stretch",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        columnGap: 5
    },
    frame22: {
        position: "relative",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        columnGap: -6
    },
    sword: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: "rgba(35, 32, 48, 1)",
        fontFamily: "Font Awesome 6 Pro",
        fontSize: 14,
        fontWeight: 900
    },
    _sword: {
        position: "relative",
        flexShrink: 0,
        textAlign: "left",
        color: "rgba(35, 32, 48, 1)",
        fontFamily: "Font Awesome 6 Pro",
        fontSize: 14,
        fontWeight: 300
    },
    faction: {
        position: "relative",
        flexShrink: 0,
        width: 113,
        textAlign: "left",
        color: "rgba(35, 32, 48, 1)",
        fontFamily: "Hanken Grotesk",
        fontSize: 14,
        fontWeight: 400
    },
    frame42: {
        position: "relative",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        columnGap: 5
    },
    ballpile: {
        position: "relative",
        flexShrink: 0,
        textAlign: "center",
        color: "rgba(0, 0, 0, 1)",
        fontFamily: "Font Awesome 6 Pro",
        fontSize: 14,
        fontWeight: 900
    },
    _240: {
        position: "relative",
        flexShrink: 0,
        textAlign: "center",
        color: "rgba(35, 32, 48, 1)",
        fontFamily: "Hanken Grotesk",
        fontSize: 14,
        fontWeight: 700
    }
});
