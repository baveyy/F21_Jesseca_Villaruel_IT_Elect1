
import React, {useState} from "react";
import { Button,StyleSheet,Text,View } from "react-native";

const ColorChanger =() =>{
   const[bgColor,setBgColor] = useState("white");

   return(
    <View style ={[styles.container, {backgroundColor:bgColor}]}>
        <Text style ={styles.text} >Tap a button to change a color </Text>
        <Button title = "pink" onPress= {()=> setBgColor("pink")}></Button>
        <Button title = "lightgreen" onPress= {()=> setBgColor("lightgreen")}></Button>
        <Button title = "lightblue" onPress= {()=> setBgColor("skyblue")}></Button>
    </View>
   );
};
const styles = StyleSheet.create({
    container:{
        alignItems: "center",
        justifyContent:"center",
        padding: 100,
        
        

    },
    text:{
        color :"black",
        fontSize: 18,
    },
});

export default ColorChanger;