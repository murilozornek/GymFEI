import { StyleSheet, Text, View,TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { ref, push, set } from 'firebase/database';
import { auth,db } from '../config/config';

export default function ConfigurarExercicios({ route, navigation }){
    // recebe os dados da tela anterior

    const {nome, grupoMuscular, exercicios } = route.params;

    const [configuracoes,setConfiguracoes] = useState(
        exercicios.map((exercicio) => ({
            //copia as informações do exercício
            ...exercicio, 
            series: '',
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
                return exercicio
            })
        );
    }

    function salvarTreino(){
        //percorre todos os exercicios configurados
        for (let i = 0; i <configuracoes.length; i++ ){
            
            const exercicio = configuracoes[i] //obtem o exercicio da posição atual

            if (exercicio.series.trim() === '' || exercicio.repeticoes.trim() === '' || exercicio.carga.trim() === ''){
                Alert.alert('Atenção', 'Preencha todos os campos.');
                return;
            }
            //verificar se os valores são validos
            if (
                !Number.isInteger(Number(exercicio.series)) || 
                !Number.isInteger(Number(exercicio.repeticoes)) || 
                Number(exercicio.series) <= 0 || Number(exercicio.repeticoes) <= 0|| 
                !Number.isFinite(Number(exercicio.carga.replace(',','.'))) ||  //A carga precisa ser um número valido
                Number(exercicio.carga.replace(',','.')) < 0 // A carga não pode ser negativa
            ){
                Alert.alert('Atenção','Verique os valores dos exercícios');
                return;
            }
        
        }

      // recupera o usuario cadastrado
      const usuario = auth.currentUser;

      if (usuario == null){
        Alert.alert('Erro', 'Usuário não autentificado');
        return;
      }

      //define onde os treinos serão armazenados
      const referenciaTreinos = ref(db, 'usuarios/' + usuario.uid + '/treinos');

      //cria um identificador unico para o novo treino
      const novoTreino = push(referenciaTreinos);

      //salva a ficha no Firebase
      set(novoTreino, {
        nome: nome.trim(),
        grupoMuscular: grupoMuscular.trim(),

        exercicios: configuracoes.map((exercicio) =>({
            id: exercicio.id,
            nome: exercicio.nome,
            grupo: exercicio.grupo,
            series: Number(exercicio.series),
            repeticoes: Number(exercicio.repeticoes),
            carga: Number(exercicio.carga.replace(',','.'))
        }))

      })

      .then(() =>{
        Alert.alert('Sucesso','Treino cadastrado com sucesso!');
        navigation.popTo('TelaPrincipal');
      })

      .catch((error) => {
        console.log('Erro ao salvar o treino',error);
        Alert.alert('Erro','Não foi possível salvar o treino')
      })
    }
    return(
        <View style={style.container}>
            <Text style={style.titulo}>Configurar Exericios</Text>

            <Text style ={style.subtitulo}>{nome} - {grupoMuscular}</Text>

            {/* Permite rolar a lista de exercicios*/}
            <ScrollView style={style.lista} contentContainerStyle={{ paddingBottom: 250}} keyboardDismissMode='on-drag' keyboardShouldPersistTaps='handled'>
                
                {/* mostrar exercicios que o usuario selecionou*/}
                {exercicios.map((exercicio, index) => (

                    <View key={exercicio.id} style={style.card}>
                        <Text style={style.nomeExercicio}> {index + 1}. {exercicio.nome}</Text>

                        {/* campo de series e repetições*/}
                        <View style={style.linha}>
                            <View style={style.campo}>
                                <Text style={style.label}>Séries</Text>
                                <TextInput 
                                    style={style.input}
                                    placeholder='Ex: 3' 
                                    keyboardType='numeric' 
                                    value={exercicio.series} 
                                    onChangeText={(valor) => alterarConfiguracao(exercicio.id,'series', valor)} 
                                />
                            </View>

                            <View style={style.campo}>
                                <Text style={style.label}>Repetições</Text>
                                <TextInput
                                    style={style.input}
                                    placeholder='Ex: 12'
                                    keyboardType='numeric'
                                    value={exercicio.repeticoes}
                                    onChangeText={(valor) => alterarConfiguracao(exercicio.id,'repeticoes',valor)}
                                />
                            </View>
                            
                        </View>

                        {/*Campo para mostrar a carga */}
                        <View style={style.campo}>
                            <Text style={style.label}>Carga (kg)</Text>

                            <TextInput
                                style={style.input}
                                placeholder='Ex: 20'
                                keyboardType='decimal-pad'
                                value={exercicio.carga}
                                onChangeText={(valor) => alterarConfiguracao(exercicio.id,'carga',valor)}
                            />
                        </View>

                        <Text style={style.descanso}>Descanso entre as séries: 1 minuto</Text>

                    </View>
             
                ))}

            </ScrollView>

            <TouchableOpacity style={style.botao} onPress={salvarTreino}> 
                <Text style={style.textoBotao}>Salvar Treino</Text>
            </TouchableOpacity>
           
        </View>
    )

}

const style = StyleSheet.create({
    container: {flex: 1, backgroundColor: '#FFFFFF', padding: 20},
    titulo: {fontSize: 25, fontWeight: 'bold', marginBottom: 10, color: '#222222'},
    subtitulo: {fontSize: 15, color: '#FFFFFF', marginBottom: 20},
    lista: {flex: 1},
    card: {borderWidth: 1, borderColor: '#dddddd', borderRadius: 10, padding: 15, marginBottom: 15},
    nomeExercicio: {fontSize: 18, fontWeight: 'bold', color: '#333333', marginBottom: 15},
    linha: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10},
    campo: {width: '50%', marginBottom: 10},
    label: {fontSize: 15, color: '#555555', marginBottom: 5},
    input: {borderWidth: 1, borderColor: '#CCCCCC', borderRadius: 8, padding: 10, fontSize: 15, color: '#333333'},
    descanso: {fontSize: 15, color: '#777777', marginTop: 10},
    botao: {backgroundColor: '#4266F5', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10},
    textoBotao: {color: '#FFFFFF', fontSize: 15, fontWeight: 'bold'}

})