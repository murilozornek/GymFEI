import { StyleSheet, Text, View, Alert , ScrollView} from 'react-native';
import { useState, useEffect } from 'react';
import { ref, onValue} from 'firebase/database';
import { auth, db} from '../config/config';


export default function Evolucao(){

    const [historico, setHistorico] = useState([]);

    useEffect(() => {
        const usuario = auth.currentUser;
        
        if (usuario == null){
        Alert.alert('Erro', 'Usuário não autentificado');
        return;
        } 

        // Acessa o historico de treino do usuario
        const referenciaHistorico = ref(db, 'usuarios/' + usuario.uid + '/historico');

        const cancelarLeitura = onValue(referenciaHistorico, (resultado) => {

            if(resultado.exists()){

                // converte os registro do firebase em uma lista
                const lista = Object.entries(resultado.val()).map(([id , treino]) => ({
                    ...treino,
                    id: id
                }));


                //atualiza os treinos finalizados
                setHistorico(lista);
            } else{

                //caso ainda nao exista nenhum treino realizado
                setHistorico([]);
  
            }

        }, (error) =>{
            console.log('Erro ao carregar histórico:', error);
            Alert.alert('Erro', 'Não foi possivel carregar o histórico.');
        });

        // encerra a leitura quando o componente é desmontado
        return()=> cancelarLeitura();


    },[])
    return(
        <ScrollView style ={style.container}>
            <Text style={style.titulo}> Minha evolução</Text>

            <View style={style.cardResumo}>
                <Text style={style.textoResumo}>Treinos realizados</Text>

                <Text style={style.numeroTreinos}>{historico.length}</Text>
            </View>

            <Text style={style.subtitulo}>Histórico de Treinos</Text>

            {historico.length === 0 ? (
                <Text style={style.mensagem}> Nenhum treino realizado até o momento</Text>
            ): (
                historico.map((treino) =>(
                    <View key={treino.id} style={style.cardTreino}>

                        <Text style={style.nomeTreino}>{treino.nome}</Text>

                        <Text>{treino.grupoMuscular}</Text>

                        <Text style={style.dataTreino}>{treino.data}</Text>


                    </View>
                ))
            )}
        </ScrollView>
    )
}
const style = StyleSheet.create({
    container:  {flex: 1, backgroundColor:'#FFFFFF',padding: 20}, 
    titulo: {fontSize: 25, fontWeight: 'bold', marginBottom: 20, marginTop: 60},
    cardResumo: {backgroundColor: '#f3f4f6', padding: 20, borderRadius: 12, alignItems: 'center', marginBottom: 25},
    textoResumo:{fontSize: 15, color:'#777777'},
    numeroTreinos: {fontSize: 35,fontWeight: ' bold', color: '#4266f5', marginTop: 10},
    subtitulo: {fontSize: 20, fontWeight: 'bold', marginBottom: 15},
    cardTreino: {backgroundColor: '#f3f4f6', padding: 15, borderRadius: 10, marginBottom: 12},
    nomeTreino: {fontSize: 18, fontWeight: 'bold', marginBottom: 5},
    dataTreino: {fontSize: 15, color:'#777777', marginTop: 5},
    mensagem:{fontSize: 15, color: '#777777', textAlign: 'center', marginTop: 20}
})
