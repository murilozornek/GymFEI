import { StyleSheet, Text, View,TouchableOpacity } from 'react-native';


const hoje = new Date();



export default function telaPrincipal() {
  return (
    <View style={style.container}>
      <Text style = {style.data}>{hoje.toLocaleDateString('pt-br',{weekday: 'long', day: 'numeric', month: 'long'})}</Text>
      <Text style = {style.texto}> Olá, Murilo</Text>
      <Text style = {style.texto}> Bem-vindo ao seu aplicativo de treino </Text>
      
    </View>
  );
}

const style = StyleSheet.create({
    container:  {flex: 1, justifyContent: 'flex-start', alignItems:'flex-start', backgroundColor:'white',padding: 20, paddingTop: 60 }, 
    texto: {fontSize: 15, fontWeight: 'bold', marginTop: 20},
    data: {fontSize: 15, color: 'gray'}
})
