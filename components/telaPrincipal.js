import { StyleSheet, Text, View,TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { ref,get } from 'firebase/database';
 import { auth,db } from '../config/config';



const hoje = new Date();






export default function TelaPrincipal() {
  const [nome,setNome] = useState('')

  useEffect(() =>{
  const usuario = auth.currentUser;

  if(usuario){
    get(ref(db, 'usuarios/' + usuario.uid))
    .then((resultado) =>{
      if (resultado.exists()){
        setNome(resultado.val().nome);
      }
    })
    .catch((error) =>{
      console.log('Erro ao buscar nome:', error);
    });
  }
},[])
  return (
    <View style={style.container}>
      <Text style = {style.data}>{hoje.toLocaleDateString('pt-br',{weekday: 'long', day: 'numeric', month: 'long'})}</Text>
      <Text style = {style.texto}> Olá, {nome}</Text>
      <Text style = {style.texto}> Bem-vindo ao seu aplicativo de treino </Text>
      
    </View>
  );
}

const style = StyleSheet.create({
    container:  {flex: 1, justifyContent: 'flex-start', alignItems:'flex-start', backgroundColor:'white',padding: 20, paddingTop: 60 }, 
    texto: {fontSize: 15, fontWeight: 'bold', marginTop: 20},
    data: {fontSize: 15, color: 'gray'}
})
