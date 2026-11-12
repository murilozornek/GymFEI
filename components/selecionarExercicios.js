import { StyleSheet, Text, View,TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useState, useEffect } from 'react';

export default function SelecionarExercicios({ route, navigation }){
    //recebe os dados preenchidos na tela anterior
    const {nome, grupoMuscular} = route.params;

    //lista de exercicios disponiveis
    const exercicios = [
        { id: 1, nome: 'Supino reto', grupo: 'Peito'},
        { id: 2, nome: 'Supino inclinado', grupo: 'Peito'},
        { id: 3, nome: 'Crucifixo máquina', grupo: 'Peito'},
        { id: 4, nome: 'Puxada frontal', grupo: 'Costas'},
        { id: 5, nome: 'Remada baixa', grupo: 'Costas'},
        { id: 6, nome: 'Rosca direta', grupo: 'Bíceps'},
        { id: 7, nome: 'Rosca Martelo', grupo: 'Bíceps'},
        { id: 8, nome: 'Tríceps testa', grupo: 'Tríceps'},
        { id: 9, nome: 'Tríceps francês', grupo: 'Tríceps'},
        { id: 10, nome: 'Elevação lateral', grupo: 'Ombro'},
        { id: 11, nome: 'Leg Press', grupo: 'Perna'},
        { id: 12, nome: 'Cadeira Extensora', grupo: 'Perna'}
    ];

    const [selecionados,setSelecionados] = useState([]);

    function selecionarExercicio(exercicio){
        //vericiar se o exercicio já esta na lista de selecionados
        if(selecionados.includes(exercicio.id)){
            //se estiver selecionado, remove o exericio da lista
            setSelecionados(selecionados.filter(id => id !== exercicio.id));
        }
        else{
            //se não estiver selecionado, adiciona o id do exercicio à lista
            setSelecionados([...selecionados, exercicio.id]); // ...selecionados mantem os exercicios selecionados anteriormente 
        }
    }

    function continuar() {

       if(selecionados.length === 0){
        Alert.alert('Atenção','Selecione pelo menos um exercício');
        return;
       }

       //recupera os dados completos dos exercicios selecionados
       const exerciciosEscolhidos = exercicios.filter( exercicio => selecionados.includes(exercicio.id));

       //envia os dados para a proxima tela
       navigation.navigate('ConfigurarExercicios', {nome: nome, grupoMuscular: grupoMuscular, exercicios: exerciciosEscolhidos});
    }

    return(
        <View style={style.container}>

            <Text style={style.titulo}>Selecionar Exercícios</Text>
            {/* Mostrar os dados recebidos da tela de Criar Treino*/}
            <Text style={style.subtitulo}> {nome} - {grupoMuscular}</Text>

             {/* Ver a lista de exercicios disponiveis*/}
             <ScrollView style={style.lista}>
                {exercicios.map((exercicio) =>(
                    
                    <TouchableOpacity style={style.card} key={exercicio.id}  onPress={()=> selecionarExercicio(exercicio)}>

                        <View>
                            <Text style={style.nomeExercicio}>{exercicio.nome}</Text>
                            <Text style={style.grupo}>{exercicio.grupo}</Text>

                        </View>
                        {/* Mostrar ✓ se selecionado ou + se não selecionado*/}
                        <Text style={style.selecao}>
                            {selecionados.includes(exercicio.id) ? '✓' : '+'}
                        </Text>

                    </TouchableOpacity>
                ))}
             </ScrollView>

             {/*Botão que mostra a quantidade de exercicios selecionados*/}
             <TouchableOpacity style={style.botao} onPress={continuar}>

                <Text style={style.textoBotao}> Continuar ({selecionados.length})</Text>

             </TouchableOpacity>
        </View>
    )

}

const style = StyleSheet.create({
    container: {flex: 1, backgroundColor: '#FFFFFF', padding: 20},
    titulo: {fontSize: 26, fontWeight: 'bold', color: '#222222', marginBottom: 10},
    subtitulo: {fontSize: 15, color: '#FFFFFF', marginBottom: 20},
    lista: {flex: 1},
    card: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 18, borderWidth: 1, borderColor: '#dddddd', borderRadius: 10, marginBottom: 12},
    nomeExercicio: {fontSize: 17, fontWeight: 'bold', color: '#333333'},
    grupo: {fontSize: 15, color: '#FFFFFF', marginTop: 5},
    selecao: {fontSize: 25, color: '#4266F5', fontWeight: 'bold'},
    botao: {backgroundColor: '#4266F5', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10},
    textoBotao: {color: '#FFFFFF', fontSize: 15, fontWeight: 'bold'}
})