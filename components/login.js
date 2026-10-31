import { StyleSheet, Text, View,TouchableOpacity, TextInput, Alert } from 'react-native';
import { useState } from 'react';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/config'



export default function login({navigation}) {

    const [email,setEmail] = useState('');
    const [senha,setSenha] = useState('');

    function logar(){
        const emailFormatado = email.trim().toLowerCase()

        if(!emailFormatado || !senha){
            Alert.alert('Erro','Preencha todos os campos');
            return;
        }

        signInWithEmailAndPassword(auth, emailFormatado, senha)
        .then(() => {
            Alert.alert('Sucesso','Login realizado com sucesso');
            navigation.replace('TelaPrincipal');
        })
        .catch(error => {
            const errorCode = error.code;

            if (errorCode === 'auth/invalid-email'){
                console.log('Formato do email inválido');
                Alert.alert('Erro','Formato de email inválido');
            } else if (
                errorCode === 'auth/invalid-credential' ||
                errorCode === 'auth/wrong-password' ||
                errorCode === 'auth/user-not-found'
            ) {
                console.log('Email ou senha incorretos');
                Alert.alert('Erro','Email ou senha incorretos');
            } else{
                console.log('Erro desconhecido:', error)
                Alert.alert('Erro', 'Ocorreu um erro ao realizar o login')
            }
        });
    }
    return (
        <View style={style.container}>
            <Text style = {style.titulo}>  GymProgress</Text>
            <Text style = {style.subtitulo}> Bem-vindo ao seu aplicativo de treino</Text>
     
            <Text style = {style.label}> Email:</Text>
            <TextInput style = {style.input}  placeholder="Insira seu email" keyboardType='email-address' value={email} onChangeText={setEmail}/>

            <Text style = {style.label}>Senha :</Text>
            <TextInput style = {style.input} placeholder="Insira sua senha" secureTextEntry = {true} value={senha} onChangeText={setSenha}/>

            <TouchableOpacity style={style.botao} onPress={logar}> 
                <Text style= {style.textoBotao}> Logar </Text>
            </TouchableOpacity>
            <View style = {style.cadastro}>
                <Text>Não possui cadastro? </Text>
            
                <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
                <   Text style = {style.linkCadastro}>Cadastrar-se</Text>
                </TouchableOpacity>

            </View>
       
      

      
        </View>
     );
}

const style = StyleSheet.create({
    container:  {flex: 1, justifyContent: 'center', backgroundColor: '#F5F7FA', paddingHorizontal: 20 },
    input: {height: 50, width: '100%',padding: 5,fontSize: 16,borderColor: 'black',borderWidth: 1,margin: 10, borderRadius: 10, paddingHorizontal: 15, marginLeft: -5},
    botao: {height:40, width: '100%',backgroundColor:'#4266f5', alignItems:'center', justifyContent:'center', marginTop:10, borderRadius: 10 },
    textoBotao: {color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
    titulo: {fontSize: 30, fontWeight:'bold', textAlign: 'center', marginBottom: 10},
    subtitulo: {fontSize: 15, textAlign: 'center', marginBottom: 35},
    label: {fontSize: 15, fontWeight: 'bold' , marginBottom: 5, marginTop: 8}, 
    cadastro: {flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10},
    linkCadastro: {fontSize: 15, fontWeight: 'bold', color: '#4266F5'},
})
