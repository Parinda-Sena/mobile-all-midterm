import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ex1Counter from './screens/Ex1Counter';
import Ex2Name from './screens/Ex2Name';
import Ex3Toggle from './screens/Ex3Toggle';
import Ex4Profile from './screens/Ex4Profile';
import Ex5TodoList from './screens/Ex5TodoList';
import Ex6Functinal from './screens/Ex6Functinal';
import Ex8State from './screens/Ex8State';
import Ex7Lazy from './screens/Ex7Lazy';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Ex1" component={Ex1Counter}/>
        <Stack.Screen name="Ex2" component={Ex2Name}/>
        <Stack.Screen name="Ex3" component={Ex3Toggle}/>
        <Stack.Screen name="Ex4" component={Ex4Profile}/>
        <Stack.Screen name="Ex5" component={Ex5TodoList}/>
        <Stack.Screen name="Ex6" component={Ex6Functinal}/>
        <Stack.Screen name="Ex7" component={Ex7Lazy}/>
        <Stack.Screen name="Ex8" component={Ex8State}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}