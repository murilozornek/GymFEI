import { StyleSheet, Text, View,TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { ref, get} from 'firebase/database';
import { auth, db} from '../config/config';
import { signOut } from 'firebase/auth';
import { MaterialCommunityIcons } from '@expo/vector-icons';


export default function Perfil( {navigation }){

    const [nome,setNome] = useState('');
    const [sobrenome,setSobrenome] = useState('');
    const [email,setEmail] = useState('');

    useEffect(() =>{

        const usuario = auth.currentUser;
        
        if (usuario == null){
            return;
        } 

        const referenciaUsuario = ref(db,'usuarios/' + usuario.uid );

        get(referenciaUsuario)
         .then((resultado) => {
            if (resultado.exists()){

                const dados = resultado.val();

                setNome(dados.nome);
                setSobrenome(dados.sobrenome);
                setEmail(dados.email);
            }

          })
          .catch((error) => {
            console.log('Erro ao carregar perfil: ', error);
            Alert.alert('Erro', 'Não foi possível carregar o perfil.')

          })
    }, []);


    function fazerLogout(){

        signOut(auth)
         .then(() =>{


            //substitui a tela principal pela tela de login
            navigation.getParent().replace('Login');
;
         })
         .catch((error) =>{
            console.log('Erro ao sair da conta: ', error);
            Alert.alert('Erro', 'Não foi possível sair da conta');
         });
    }

    function sairConta(){
        Alert.alert('Sair da conta', 'Tem certeza que deseja sair da conta', [{text: 'Sair', onPress: fazerLogout},{text: 'Cancelar'}]);
    }


    return(
        <ScrollView style ={style.container}>
            <Text style={style.titulo}> Meu Perfil </Text>

            <View style={style.cabecalhoPerfil}>

                <MaterialCommunityIcons 
                    name='account-circle-outline'
                    size={85}
                    color='#4266f5'
                />

                <Text style={style.nomeCompleto}> {nome} {sobrenome}</Text>

                <Text style={style.emailPerfil}> {email}</Text>


            </View>

            <View style={style.cardInfomacoes}>

                <Text style={style.subtitulo}>Informações Pessoais</Text>

                <Text style={style.rotulo}>Nome</Text>

                <Text style={style.valor}>{nome}</Text>

                <Text style={style.rotulo}>Sobrenome</Text>

                <Text style={style.valor}>{sobrenome}</Text>

                <Text style={style.rotulo}>E-mail</Text>

                <Text style={style.valor}>{email}</Text>
            </View>

            <TouchableOpacity style={style.botao} onPress={sairConta}>

                <MaterialCommunityIcons 
                    name='logout'
                    size={22}
                    color='#dc2626'
                />

                <Text style={style.textoSair}>Sair da conta</Text>

            </TouchableOpacity>

        </ScrollView>
    )
}
const style = StyleSheet.create({
    container:  {flex: 1, backgroundColor:'#FFFFFF',padding: 20, paddingTop: 60 }, 
    titulo: {fontSize: 25, fontWeight: 'bold', marginTop: 20, marginBottom: 25},
    cabecalhoPerfil: {alignItems: 'center', marginBottom: 25},
    nomeCompleto: {fontSize: 22, fontWeight: 'bold', marginTop: 10},
    emailPerfil: {fontSize: 15,color:'#777777', marginTop: 5},
    cardInfomacoes: {backgroundColor: '#f3f4f6',borderRadius: 12, padding: 20, marginBottom: 25},
    subtitulo: {fontSize: 20, fontWeight: 'bold', marginBottom: 20},
    rotulo: {fontSize: 17, color: '#777777', marginTop: 10},
    valor: {fontSize: 16, fontWeight: 'bold', marginTop: 5},
    botao: {flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#dc2626', marginBottom: 30},
    textoSair: {color:'#dc2626', fontSize: 16, fontWeight: 'bold', marginLeft: 10}

})
