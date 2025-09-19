import { useState } from "react";
import { Button, View, Text, StyleSheet } from "react-native";

const CounterApp = () => {
    const [count, setCount] = useState(0);

    const addCount = () => {
        setCount(count + 1);
    }

    const decCount = () => {
        setCount(count - 1);
    }

    return (
        <View>
            <Text>count:{count}</Text>
            <Button title="Increment" onPress={addCount}/>
            <Button title="Decrement" onPress={decCount}/>
        </View>
    )
}

export default CounterApp
