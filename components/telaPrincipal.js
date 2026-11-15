import { StyleSheet, Text, View,TouchableOpacity, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { ref, get, onValue } from 'firebase/database';
 import { auth,db } from '../config/config';



const dataAtual = new Date();

const dataFormatada = dataAtual.toLocaleDateString( 'pt-br', { weekday: 'long', day: 'numeric', month: 'long'});


export default function TelaPrincipal( { navigation}) {

  const [totalTreinos, setTotalTreinos] = useState(0);

  const [totalRealizado, setTotalRealizado] = useState(0);

  const [treinos, setTreinos] = useState([]);

  const [ultimoTreino, setUltimoTreino] = useState(null);

  const proximoTreino = obterProximoTreino();

  const [nome,setNome] = useState('')

  useEffect(() =>{
    const usuario = auth.currentUser;

    if(usuario){
      get(ref(db, 'usuarios/' + usuario.uid))
      .then((resultado) =>{
        if (resultado.exists()){
          setNome(resultado.val().nome);
       }
     })
      .catch((error) =>{
        console.log('Erro ao buscar nome:', error);
      });
    }
  },[])

  useEffect(() =>{
     const usuario = auth.currentUser;
        
        if (usuario == null){
        return;
        } 

        const referenciaTreinos = ref(db, 'usuarios/' + usuario.uid + '/treinos');

        const pararLeituraTreinos = onValue(referenciaTreinos, (resultado) => {

            if(resultado.exists()){
              // converte os treinos do firebase em uma lista
              const lista = Object.entries(resultado.val()).map(([id,treino]) =>({
                ...treino,
                id: id

              }));
              //organiza os treinos pela ordem em que foram cadastrados
              lista.sort((a,b) => a.id.localeCompare(b.id));

              //armazena os treinos cadastrados
              setTreinos(lista);
              //atualiza a quantidade de treinos
              setTotalTreinos(lista.length);

            }else{
              setTreinos([]);
              setTotalTreinos(0);
            }
          });

        const referenciaHistorico = ref(db, 'usuarios/' + usuario.uid + '/historico');

        const pararLeituraHistorico = onValue(referenciaHistorico, (resultado) =>{

          if (resultado.exists()){


              // recupera o historico salvo no firebase
              const dados = resultado.val();

              //conta a quantidade de treinos realizados
              setTotalRealizado(Object.keys(dados).length)

              // recupe os IDs dos registros do historico
              const ids = Object.keys(dados).sort();

              //identifica o último treino criado
              const ultimoId = ids[ids.length - 1];

              //armazena as informações do ultimo treino
              setUltimoTreino(dados[ultimoId])

          }else{
            setTotalRealizado(0);
            setUltimoTreino(null)
          }
           
        });

        // interrompe as leituras quando a tela é desmontada
        return() =>{
          pararLeituraTreinos();
          pararLeituraHistorico();
        };

  }, [])

  function obterProximoTreino(){

    if (treinos.length === 0){
      return null;
    }

    // se ainda não realizou nehnum treino , começa pelo primeiro treino.
    if (ultimoTreino === null){
      return treinos[0]
    }

    // procura a posição do ultimo treino realizado
    const indiceUltimo = treinos.findIndex((treino) => treino.id === ultimoTreino.treinoId);

    // se o treino anterior não existir mais, começa pelo primeiro
    if (indiceUltimo < treinos.length -1){
      //retorna o proximo treino
      return treinos[indiceUltimo + 1];
    } else{
      //se chegou ao ultimo treino volte para o primeiro.
      return treinos[0];
    }
    
  }

  function abrirTreino(treino){

    navigation.navigate('DetalhesTreino', {treino:treino});
  }

  return (
    <View style={style.container}>

      <Text style = {style.data}>{dataFormatada}</Text>
      <Text style = {style.titulo}> Olá, {nome}</Text>
      <Text style = {style.boasVinda}> Bem-vindo ao seu aplicativo de treino </Text>

      <View style = {style.areaResumo}>

        <Text style={style.tituloResumo}> Seus Treinos</Text>

        {/* Organiza os dois cartões lado a lado */}
        <View style={style.linhaResumo}>

          {/* Quantidade de treinos cadastrados*/}
          <View style={style.cardResumo}>

            <Text style={style.numeroResumo}> {totalTreinos}</Text>

            <Text style ={style.textoResumo}> Treinos cadastrados</Text>

          </View>

          <View style={style.cardResumo}>

            <Text style={style.numeroResumo}> {totalRealizado}</Text>

            <Text style ={style.textoResumo}> Treinos realizados</Text>

          </View>

        </View>

      </View>

      <View style ={style.areaProximoTreino}>
        <Text style ={style.tituloResumo}>Próximo Treino</Text>

        {proximoTreino !== null ? (
          <View>

            <Text style={style.nomeTreino}>{proximoTreino.nome}</Text>

            <Text style={style.grupoTreino}>{proximoTreino.grupoMuscular}</Text>

            <TouchableOpacity style={style.botao} onPress={() => abrirTreino(proximoTreino)}>
                <Text style ={style.textoBotao}> Ver Treino</Text>
            </TouchableOpacity>

          </View>
        ): (
          <Text>Nenhum treino cadastrado</Text>
        )}

      </View>

      <View style={style.areaUltimoTreino}>

        <Text style={style.tituloResumo}>Último Treino Realizado</Text>

        {ultimoTreino !== null ? (
          <View>
            <Text style={style.nomeTreino}>{ultimoTreino.nome}</Text>       

            <Text style={style.grupoTreino}>{ultimoTreino.grupoMuscular}</Text>    

           <Text style={style.dataUltimoTreino}>{ultimoTreino.data}</Text>

          </View>

        ) : (

          <Text style={style.dataUltimoTreino}>Nenhum treino realizado.</Text>
        )}


      </View>
      
    </View>
  );
}

const style = StyleSheet.create({
   container:  {flex: 1, backgroundColor:'white',padding: 20, paddingTop: 60}, 
    titulo: {fontSize: 25, fontWeight: 'bold', marginBottom: 8},
    data: {fontSize: 15, color: '#777777', marginBottom: 12},
    boasVinda: {fontSize: 17, color: '#777777'},
    areaResumo: {backgroundColor: '#f3f4f6', padding: 15, borderRadius: 12, marginTop: 25},
    tituloResumo: {fontSize: 18, fontWeight: 'bold',marginBottom: 15},
    linhaResumo: {flexDirection: 'row', justifyContent: 'space-between'},
    cardResumo: {backgroundColor:'#FFFFFF', width: '48%', padding: 15, borderRadius: 10, alignItems: 'center'},
    numeroResumo: {fontSize: 28, fontWeight: 'bold', color: '#4266f5'},
    textoResumo: {fontSize: 12, color: '#777777', textAlign: 'center', marginTop: 10},
    areaProximoTreino: {backgroundColor: '#f3f4f6', padding: 15, borderRadius: 12, marginTop: 25},
    nomeTreino: {fontSize: 20, fontWeight: 'bold', marginBottom: 5},
    grupoTreino: {fontSize: 15, color:'#777777', marginBottom: 20},
    botao: {backgroundColor: '#4266f5', padding: 15, borderRadius: 10, alignItems: 'center'},
    textoBotao: {color: '#FFFFFF', fontWeight: 'bold'},
    areaUltimoTreino: {backgroundColor: '#f3f4f6', padding: 15, borderRadius: 12, marginTop: 25},
    dataUltimoTreino: {fontSize: 15, color: '#777777', marginTop: -2}


})
