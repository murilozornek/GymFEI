import { StyleSheet, Text, View,TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { useState, useEffect } from 'react';

export default function CriarTreino({navigation}){

    const [nome,setNome] = useState('');
    const [grupoMuscular,setGrupoMuscular] = useState('');

    function continuar(){
        if(nome.trim() === '' || grupoMuscular.trim() === ''){
            Alert.alert('Atenção','Preencha todos os campos.');
            return;
        }else{
            navigation.navigate('SelecionarExercicios', {nome: nome.trim(), grupoMuscular: grupoMuscular.trim()});
        }
    }

    return(
        <View style={style.container}>

            <Text style={style.titulo}>Criar Treino</Text>
            
            <Text style={style.label}>Nome do treino:</Text>
            <TextInput style={style.input} placeholder='Ex: Treino A' value={nome} onChangeText={setNome}/>

            <Text style={style.label}>Grupo Muscular:</Text>
            <TextInput style={style.input} placeholder='Ex: Peito e Tríceps' value={grupoMuscular} onChangeText={setGrupoMuscular}/>

            <TouchableOpacity style={style.botao} onPress={continuar}>
                <Text style={style.textoBotao}>Continuar</Text>
            </TouchableOpacity>
        </View>
    )
}

const style = StyleSheet.create({
    container: {flex: 1, backgroundColor:'#FFFFFF', padding: 20, paddingTop: 40},
    titulo: {fontSize: 26, fontWeight: 'bold', color: '#222222', marginBottom: 20},
    label: {fontSize: 16, color: '#333333', marginBottom: 8},
    input: {borderWidth: 1, borderColor: '#CCCCCC', borderRadius: 10, padding: 12, fontSize: 15, marginBottom: 20},
    botao: {backgroundColor: '#4266F5', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10},
    textoBotao: {color: '#FFFFFF', fontSize: 15, fontWeight: 'bold'}
})