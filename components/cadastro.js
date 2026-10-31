import { StyleSheet, Text, View,TouchableOpacity, TextInput } from 'react-native';
import { useState } from 'react';
import { Alert} from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { ref,set } from 'firebase/database';
import { auth,db } from '../config/config';


export default function cadastro({navigation}) {

    const [nome,setNome] = useState('');
    const [sobrenome,setSobrenome] = useState('');
    const [email,setEmail] = useState('');
    const [senha,setSenha] = useState('');

    function gravar(){
        const emailFormatado = email.trim().toLowerCase();  //trim() remove espaços desnecessarios

        if( !nome.trim() ||!sobrenome.trim() || !email.trim() || !senha.trim() ){
            Alert.alert("Preencha todos os campos");
            return 
        }
        createUserWithEmailAndPassword(auth, emailFormatado, senha)
        .then((resultado) =>{
            //obtém  o identificador único (UID) do usuário criado no Firebase Authentification
            const uid =resultado.user.uid;

            return set(ref(db, 'usuarios/' + uid), {
                nome: nome.trim(),
                sobrenome: sobrenome.trim(),
                email: emailFormatado
            });
        })
        .then(() =>{
            Alert.alert("Sucesso","Usuário cadastrado com sucesso");
            navigation.replace('Login');

        })
        .catch((error) =>{
            const errorCode = error.code;

            if(errorCode == 'auth/email-already-in-use'){
                Alert.alert('Erro','Esse e-mail já está em uso');
            } else if (errorCode == 'auth/weak-password'){
                Alert.alert('Erro','Senha fraca, digite outra senha');
            } else if(errorCode == 'auth/invalid-email'){
                Alert.alert('Erro','Formato do e-mail inválido');
            } else{
                console.log(error);
                Alert.alert('Erro','Não foi possível concluir o cadastro');
            }
        })
    }
    return (
    <View style={style.container}>
        <Text style = {style.titulo}>  GymProgress</Text>
        <Text style = {style.subtitulo}> Cadastrar </Text>
     

        <Text style = {style.label}> Nome: </Text>
        <TextInput style = {style.input}  placeholder="Insira seu nome" value={nome} onChangeText={setNome}/>

        
        <Text style = {style.label}> Sobrenome: </Text>
        <TextInput style = {style.input}  placeholder="Insira seu sobrenome" value ={sobrenome} onChangeText={setSobrenome} />

        <Text style = {style.label}> Email:</Text>
        <TextInput style = {style.input}  placeholder="Insira seu email" keyboardType='email-address' value={email} onChangeText={setEmail}/>

        <Text style = {style.label}>Senha :</Text>
        <TextInput style = {style.input} placeholder="Insira sua senha" secureTextEntry = {true} value={senha} onChangeText={setSenha}/>

        <TouchableOpacity style={style.botao} onPress={gravar}> 
            <Text style= {style.textoBotao}> Cadastrar </Text>
        </TouchableOpacity>
       
       
      

      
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