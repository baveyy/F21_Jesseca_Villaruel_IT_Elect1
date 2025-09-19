
import { StyleSheet, Text, View } from 'react-native';
// import your other components

import ColorChanger from './ColorChanger';
import CounterApp from './CounterApp';



export default function App() {
  return (
<>
      <ColorChanger />
      <CounterApp />
      </>
  )
    }
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
