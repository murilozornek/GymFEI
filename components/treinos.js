import { StyleSheet, Text, View,TouchableOpacity, TextInput } from 'react-native';

export default function Treinos(){
    return(
        <View style ={style.container}>
            <Text style={style.texto}> Meus treinos</Text>


            <TouchableOpacity> 
                <Text>Criar Treino</Text>
            </TouchableOpacity>
        </View>
    )
}
const style = StyleSheet.create({
    container:  {flex: 1, justifyContent: 'flex-start', alignItems:'flex-start', backgroundColor:'white',padding: 20, paddingTop: 60 }, 
    texto: {fontSize: 15, fontWeight: 'bold', marginTop: 20},
    data: {fontSize: 15, color: 'gray'}
})
