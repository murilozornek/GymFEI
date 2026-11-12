
import { StyleSheet, Text, View } from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import TelaPrincipal from './components/telaPrincipal';
import Login from './components/login'
import Cadastro from './components/cadastro'
import Treinos from './components/treinos'
import Perfil from './components/perfil'
import Evolucao from './components/evolucao'
import CriarTreino from './components/criarTreino'
import SelecionarExercicios from './components/selecionarExercicios';
import ConfigurarExercicios from './components/configurarExercicios';
import DetalhesTreino from './components/detalhesTreino';



const Stack =  createNativeStackNavigator();
const Navegacao = createBottomTabNavigator();

function MenuPrincipal(){
  return(
    <Navegacao.Navigator screenOptions={{headerShown: false}}>
      <Navegacao.Screen 
        name='Inicio' 
        component={TelaPrincipal}
        options={{tabBarIcon: ({color,size}) =>(
          <MaterialCommunityIcons
            name="home"
            color={color}
            size={size}
          />
        )}}
      />

      <Navegacao.Screen 
        name='Treinos' 
        component={Treinos}
        options={{tabBarIcon: ({color,size}) =>(
          <MaterialCommunityIcons
            name="dumbbell"
            color={color}
            size={size}
      
          />
      )}}
      />


      <Navegacao.Screen 
        name='Evolução' 
        component={Evolucao}
        options={{tabBarIcon:({color,size}) =>(
          <MaterialCommunityIcons
            name="chart-line"
            color={color}
            size={size}
          />
        )}}
        
      />

      <Navegacao.Screen 
        name='Perfil'
        component={Perfil}
        options={{tabBarIcon: ({color,size}) =>(
          <MaterialCommunityIcons
            name="account"
            color={color}
            size={size}
          />
        )}}
      />

    </Navegacao.Navigator>
  )
}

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
          component = {MenuPrincipal}
          options={{ headerShown: false, title:'Treinos'}}
        />

        <Stack.Screen
          name='CriarTreino'
          component={CriarTreino}
          options={{title: 'Criar Treino'}}
        />

        <Stack.Screen   
          name='SelecionarExercicios'
          component={SelecionarExercicios}
          options={{ title: '', headerBackTitle: 'Voltar'}}
        
        />

        <Stack.Screen
          name='ConfigurarExercicios'
          component={ConfigurarExercicios}
          options={{ title: '', headerBackButtonDisplayMode: 'minimal'}}
        
        />

        <Stack.Screen
          name='DetalhesTreino'
          component={DetalhesTreino}
          options={{title: '', headerBackButtonDisplayMode: 'minimal'}}
        />
        


      </Stack.Navigator>
    </NavigationContainer>
  );
}
