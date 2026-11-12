import { StyleSheet, Text, View,TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { auth, db } from '../config/config';
import { ref, onValue } from 'firebase/database';

export default function Treinos({ navigation}){
    //armazena os treinos cadastrados
    const [treinos,setTreinos] = useState([])

    useEffect(() => {

        const usuario = auth.currentUser;

        if(usuario == null){
            setTreinos([]);
            return;
        }

        // onde os treinos estão salvos
        const referenciaTreinos = ref(db,'usuarios/' + usuario.uid + '/treinos');

        //recebe os treinos salvos e acompanha as alterações

        const cancelarLeitura = onValue(referenciaTreinos, (resultado) => {

            if (resultado.exists()){
                //converte o treino do firebase em lista 
                const lista =  Object.entries(resultado.val()).map(([id,treino]) => ({
                    //copia as informações do treino e adiciona o seu ID do Firebase
                    ...treino,
                    id: id

                }));

                setTreinos(lista)
            } else{

                setTreinos([])
            }
        },(error) =>{
            console.log('Erro ao carregar treinos:', error);
            Alert,alert('Erro','Não foi possível carregar os treinos.')

        });
        // encerra a leitura quando o componente é desmontado
        return () => cancelarLeitura();
    },[]);


    function criarTreino(){
       navigation.navigate('CriarTreino')
    }

    
    function abrirDetelhes(treino){
        navigation.navigate('DetalhesTreino', {treino: treino})
        
    }
    //função para verificar se existe treinos cadastrados
    function mostrarTreinos(){
        if (treinos.length == 0){
            return (
                <View style={style.areaVazia}>
                    <MaterialCommunityIcons
                        name='clipboard-text-outline'
                        size={50}
                        color={"#999"}
                    />
                    <Text style={style.mensagem}>Nenhum treino cadastrado</Text>
                    <Text style={style.descricao}>Crie seu primeiro treino. </Text>
                </View>
            )
        }
        else{
            return(
                <ScrollView style={style.listaTreino}>
                    {treinos.map((treino) =>(
                        <TouchableOpacity key={treino.id} style={style.cardTreino} onPress={() => abrirDetelhes(treino)}>

                            <MaterialCommunityIcons 
                                name = "dumbbell"
                                size={28}
                                color="#4266F5"
                            />
                            <View style={style.informacoesTreino}>
                                <Text style={style.nomeTreino}>
                                    {treino.nome}
                                </Text>

                                <Text style={style.grupoTreino}>
                                    {treino.grupoMuscular}
                                </Text>

                            </View>
                            

                        </TouchableOpacity>
                    ))}
                </ScrollView>
            )

        }
    }
    return(
        <View style ={style.container}>
            <Text style={style.texto}> Meus treinos</Text>
            <Text style={style.subtitulo}> Organize os seus treinos</Text>
            
            {mostrarTreinos()}
 

            <TouchableOpacity style={style.botao} onPress={criarTreino}> 
                <Text style={style.textoBotao}>Criar Treino</Text>
            </TouchableOpacity>
        </View>
    )
}
const style = StyleSheet.create({
    container:  {flex: 1, backgroundColor:'white',padding: 20, paddingTop: 40}, 
    texto: {fontSize: 26, fontWeight: 'bold', marginTop: 20},
    subtitulo: {fontSize: 15, marginTop: 5},
    areaVazia: {flex: 1, justifyContent: 'center', alignItems:'center'},
    mensagem: {fontSize: 18, fontWeight:'bold', marginTop: 15, color: '#333333'},
    descricao: {fontSize: 15, textAlign: 'center', marginTop: 10},
    listaTreino: {flex: 1, marginTop: 20},
    cardTreino: {flexDirection:'row', alignItems:'center', backgroundColor:'#F5F5F5', padding: 20, borderRadius: 10, marginBottom: 10},
    nomeTreino: {fontSize: 18, fontWeight:'bold', color:'#333333'},
    botao: {flexDirection:'row', backgroundColor:'#4266F5', padding: 15, borderRadius: 10, alignItems:'center', justifyContent:'center', marginBottom: 20},
    textoBotao: {fontSize: 15, fontWeight: 'bold', marginLeft: 8, color:'#F5F5F5'},
    informacoesTreino: {marginLeft: 15},
    grupoTreino: {fontSize: 15, color: '#777777', marginTop: 5}

})
