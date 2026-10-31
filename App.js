
import { StyleSheet, Text, View } from 'react-native';


import {NavigationContainer} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TelaPrincipal from './components/telaPrincipal';
import Login from './components/login'
import Cadastro from './components/cadastro'


const Stack =  createNativeStackNavigator();

export default function App() {
  return (

    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen 
        name = 'Login' 
        component = {Login}
        options={{ headerShown: false}}
        />

        <Stack.Screen 
        name = 'Cadastro' 
        component = {Cadastro}
        options = {{title: 'Cadastro'}}
        />

        <Stack.Screen 
        name = 'TelaPrincipal' 
        component = {TelaPrincipal}
        options={{ headerShown: false}}
        />





        

      </Stack.Navigator>
    </NavigationContainer>
  );
}
