import { StyleSheet, Text, View,TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { useState, useEffect } from 'react';

export default function ConfigurarExercicios({ route }){
    // recebe os dados da tela anterior

    const {nome, grupoMuscular, exercicios } = route.params;

    const [configuracoes,setConfiguracoes] = useState(
        exercicios.map((exercicio) => ({
            //copia as informações do exercício
            ...exercicio, 
            series:'',
            repeticoes: '',
            carga: ''
        }))
    )

    function alterarConfiguracao(id, campo, valor){
        
        setConfiguracoes(
            configuracoes.map((exercicio) =>{

                if( exercicio.id === id){
                    return{
                        ...exercicio,
                        [campo]: valor // altera somente o campo informado com o novo valor

                    };
                }

                return exercicios
            })
        );
    }

    return(
        <View style={style.container}>
            <Text style={style.titulo}>Configurar Exericios</Text>

            <Text>{nome} - {grupoMuscular}</Text>

            {/* mostrar exercicios que o usuario selecionou*/}
            {exercicios.map((exercicio) => (
                <Text key={exercicio.id}> {exercicio.nome} </Text>
            ))}
        </View>
    )

}

const style = StyleSheet.create({
    container: {flex: 1, backgroundColor: '#FFFFFF', padding: 20},
    titulo: {fontSize: 25, fontWeight: 'bold', marginBottom: 20}
})