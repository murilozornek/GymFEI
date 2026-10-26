import { StyleSheet, Text, View,TouchableOpacity } from 'react-native';


export default function telaInicial({navigation}) {
  return (
    <View style={style.container}>
      <Text> Bem-vindo ao seu aplicativo de treino </Text>
      <Text> Escolha um opção abaixo: </Text>
      <View>
            <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}> 
                <Text> Cadastrar </Text>
            </TouchableOpacity>

             <TouchableOpacity onPress={() => navigation.navigate('Logar')}> 
                <Text> Logar </Text>
            </TouchableOpacity>

      </View>

      
    </View>
  );
}

const style = StyleSheet.create({
    container:  {flex: 1, justifyContent: 'center', alignItems:'center' }
})
