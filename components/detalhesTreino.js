import { StyleSheet, Text, View,TouchableOpacity, ScrollView, Vibration, Alert, Image } from 'react-native';
import { useState, useEffect } from 'react';
import { auth,db } from '../config/config';
import { ref, push, set, remove} from 'firebase/database';
import { MaterialCommunityIcons } from '@expo/vector-icons';


export default function DetalhesTreino({ route, navigation }){
    // recebe o treino selecionado da tela de treinos
    const  { treino } = route.params;

    const [treinoIniciado, setTreinoIniciado] = useState(false);

    const [exercicioAberto, setExercicioAberto] = useState({});

    const [exercicioConcluido, setExercicioConcluido] = useState({});

    const [tempoDescanso, setTempoDescanso] = useState(60);

    const [descansoAtivo, setDescansoAtivo] = useState(false);

    const [menuAberto, setMenuAberto] = useState(false);


    const gifsExercicios = {
        1: require('../assets/gifs/supino-reto.gif'),
        2: require('../assets/gifs/supino-inclinado.gif'),
        3: require('../assets/gifs/crucifixo maquina.gif'),
        4: require('../assets/gifs/puxada-frontal.gif'),
        5: require('../assets/gifs/remada-baixa.gif'),
        6: require('../assets/gifs/rosca-direta.gif'),
        7: require('../assets/gifs/rosca-martelo.gif'),
        8: require('../assets/gifs/triceps-testa.gif'),
        9: require('../assets/gifs/triceps-frances.gif'),
        10: require('../assets/gifs/elevacao-lateral.gif'),
        11: require('../assets/gifs/leg-press.gif'),
        12: require('../assets/gifs/cadeira-extensora.gif'),


    }


    useEffect(()=> {
        if(descansoAtivo === true){
            const intervalo = setInterval(() =>{
                setTempoDescanso((tempo) =>{

                    if (tempo <= 1){
                        return 0;
                    } else{
                        return tempo - 1;
                    }
                })
            }, 1000);

            return () => clearInterval(intervalo);
        }
    }, [descansoAtivo]);

    useEffect(() => {

        if (descansoAtivo === true && tempoDescanso === 0){
            setDescansoAtivo(false);
            vibrarCelular();
           
            setTimeout(() =>{
                Alert.alert( 'Descanso finalizado', 'Pode começar a próxima série.')

            }, 5000);
           
        }

    }, [tempoDescanso,descansoAtivo])

    function abrirExercicio(index){

        // mantem os estados anteriores e altera apenas o exercicio selecionado 
        setExercicioAberto({
            //copia os estados anteriores dos exercicios
            ...exercicioAberto,

            //inverte o estado: se estiver fechado, abre ; se estiver aberto, fecha
            [index]: !exercicioAberto[index]

        });

    }

    function marcarExercicio(index){

        setExercicioConcluido({
            ...exercicioConcluido,

            [index]: !exercicioConcluido[index]
        });
    }

    function mostrarDetalhes(exercicio, index){

        if (exercicioAberto[index] === true){
            return(
                <View style={style.detalhesExercicio}>
                
                    {/* mostrar os gifs*/}
                    {gifsExercicios[exercicio.id] && (
                        <Image
                            source={gifsExercicios[exercicio.id]}
                            style={style.gifExercicio}
                            resizeMode='contain'
                        />
                    )}

                    <View style={style.informacoesExercicio}>
                        <View style={style.colunaInformacao}> 
                            <Text>Séries</Text>
                            <Text style={style.valorInformacao}>{exercicio.series}</Text>

                        </View>
                         <View style={style.colunaInformacao}> 
                            <Text>Repetições</Text>
                            <Text style={style.valorInformacao}>{exercicio.repeticoes}</Text>

                        </View>
                         <View style={style.colunaInformacao}> 
                            <Text>Carga</Text>
                            <Text style={style.valorInformacao}>{exercicio.carga}</Text>

                        </View>
                       
              

                    </View>
                    

                </View>

                

              
            );
        }else{
            return null;
        }

    }

    function mostrarCheckbox(index){
        if (treinoIniciado === true){
            return (
                <TouchableOpacity style={style.botaoCheckbox} onPress={() => marcarExercicio(index)}>
                    <Text style={style.textoCheckbox}> {exercicioConcluido[index] ? '☑' : '☐'}</Text>
                </TouchableOpacity>
            ) 
        } else{
            return null;
        }
    }

    function iniciarTreino(){
       setTreinoIniciado(true);
    }
    function finalizarTreino(){
        Alert.alert('Treino Finalizado', 'Você concluiu seu treino');
    }
    function iniciarDescanso(){
        setTempoDescanso(60);
        setDescansoAtivo(true);
    }

    function mostrarBotaoTreino(){
        if( treinoIniciado === false){
            return(
                <TouchableOpacity style={style.botao} onPress={iniciarTreino}>
                    <Text style={style.textoBotao}>Iniciar Treino</Text>
                </TouchableOpacity>
            )
           
        }else{
            return (
                <TouchableOpacity style={style.botao} onPress={finalizarTreino}>
                    <Text style={style.textoBotao}>Finalizar Treino</Text>
                </TouchableOpacity>

            )
        }
    }
    function vibrarCelular(){
        //vibrar por 5 segundo
        const padrao = [0,500,500,500,500,500,500,500,500,500];

        Vibration.vibrate(padrao, false);
    }

    function finalizarTreino(){

        const usuario = auth.currentUser;
        
        if (usuario == null){
        Alert.alert('Erro', 'Usuário não autentificado');
        return;
        } 

        // verifica todos os exercicios já concluidos
        const exercicios = Object.values((treino.exercicios))

        for (let i = 0 ; i<exercicios.length; i++){
            if (exercicioConcluido[i] !== true){
                Alert.alert('Atenção','Finalize todos os exercícios antes de finalizar.');
                return;
            }
        }

        //local onde será salvo o historico do usuario
        const referenciaHistorico = ref(db, 'usuarios/' + usuario.uid + '/historico');

        //cria um identificador unico para cada treino
        const  novoHistorico = push(referenciaHistorico);

        //salva as informações do treino concluido 
        set(novoHistorico,{
            treinoId: treino.id,
            nome: treino.nome,
            grupoMuscular: treino.grupoMuscular,
            data: new Date().toLocaleString('pt-br'),
            exercicios: exercicios
        })
        .then(() =>{
            
            setTreinoIniciado(false);
            setExercicioConcluido({});
            setTempoDescanso(60);
            setDescansoAtivo(false);   
            Alert.alert('Sucesso','Treino finalizado e salvo no histórico.');
            navigation.popTo('TelaPrincipal',{ screen: 'Treinos'});
        
        })
        .catch((error) => {
            console.log('Erro ao finalizar treino:', error);
            Alert.alert('Erro','Não foi possível salvar o histórico.');

        })

    }

    function abrirMenu(){
        setMenuAberto(!menuAberto);
    }

    function mostrarMenu(){

        if (menuAberto === true){
            return(
                <View style={style.menuOpcoes}>

                    <TouchableOpacity style={style.opcaoMenu} onPress={editarTreino}>
                        <Text>Editar Ficha</Text>
                    </TouchableOpacity>

                    {/*
                    <TouchableOpacity style={style.opcaoMenu} onPress={excluirTreino}>
                        <Text style={style.textoExcluir}>Excluir Ficha</Text>
                    </TouchableOpacity>

                    */ }
                </View>
            );
        } else {
            return null;
        }
    }

   // function editarTreino(){
        // Navega para a tela de CriarTreino e envia os dados da ficha selecionada
       // navigation.navigate('CriarTreino', {treinoEditar: treino}) //treinoEditar é o nome do parametro 

    //}
    function excluirTreino(){
        
        Alert.alert('Excluir o treino','Tem certeza que deseja excluir este treino ?', [{text: 'Cancelar'}, {text: 'Excluir', onPress: () => {
            const usuario = auth.currentUser;

            if (usuario == null){
                Alert.alert('Erro', 'Usuário não autentificado');
                return;
            } 

            //localiza a ficha selecionada no firebase
            const referenciaTreino = ref(db, 'usuarios/' + usuario.uid + '/treinos/' + treino.id);

            remove(referenciaTreino)
                .then(() => {
                    // muda para a tela de treinos
                    navigation.popTo('TelaPrincipal', {screen: 'Treinos'});
                })
                .catch((error) => {
                    console.log('Erro ao excluir o treino:', error);
                    Alert.alert('Erro', 'Não foi possível excluir o treino');
                })
        }}])
    }

    return (

        <ScrollView style={style.container}>

            <View style={style.cabecalhoTreino}>
                <View >
                    <Text style={style.titulo}>{treino.nome}</Text>

                     <Text style={style.grupoMuscular}>{treino.grupoMuscular}</Text>

                </View> 

                <TouchableOpacity onPress={abrirMenu} disabled={treinoIniciado}>
                    <MaterialCommunityIcons 
                        name="dots-vertical"
                        size={28}
                        color="#333333"
                        
                    />

                </TouchableOpacity>

            </View>

            {mostrarMenu()}

            <Text style={style.subtitulo}>Exercícios:</Text>

            {/* Mostrar os exericios cadastrados no treino */}
            {treino.exercicios && Object.values(treino.exercicios).map((exercicio, index) => (

                <View key={index} style={style.cardExercicio}>

                    <View style={style.linhaExercicio}>
                        <TouchableOpacity style={style.cabecalhoExercicio} onPress={() => abrirExercicio(index)}>
                            <Text style={style.nomeExercicio}>{exercicio.nome}</Text>

                            <Text>{exercicioAberto[index] ? '▲' : '▼'}</Text>

                        </TouchableOpacity> 

                 
                        {mostrarCheckbox(index)}

                    </View>

                    {mostrarDetalhes(exercicio,index)}
                  
                </View>

            ))}

            {treinoIniciado && (
                <View style={style.areaDescanso}>

                    <Text style={style.tempoDescanso}> {tempoDescanso} segundos</Text>

                    <TouchableOpacity style={style.botaoDescanso} onPress={iniciarDescanso}>

                        <Text style={style.textoBotao}>Iniciar Descanso</Text>

                    </TouchableOpacity>
                </View>
            )}

            {mostrarBotaoTreino()}

   

        </ScrollView>

    )
}

const style = StyleSheet.create({
    container: {flex: 1 , padding: 20, backgroundColor: '#FFFFFF'},
    titulo: {fontSize: 25, fontWeight: 'bold', marginBottom: 5},
    grupoMuscular: {fontSize: 15, color: '#777777', marginBottom: 25},
    subtitulo: {fontSize: 20, fontWeight: 'bold', marginBottom: 15},
    cardExercicio: {backgroundColor: '#f3f4f6', borderRadius: 12, marginBottom: 12, overflow: 'hidden'},
    nomeExercicio: {fontSize: 18, fontWeight: 'bold', fkex: 1 },
    cabecalhoExercicio: {flex: 1,padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
    detalhesExercicio: {padding: 15, backgroundColor: '#E5E7EB'},
    botao: {backgroundColor: '#4266F5', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 20, marginBottom: 30},
    textoBotao: {color: '#FFFFFF', fontSize: 15, fontWeight: 'bold'},
    linhaExercicio: {flexDirection: 'row', alignItems: 'center'},
    botaoCheckbox: {padding: 12},
    textoCheckbox: {fontSize: 25, color: '#4266F5'},
    areaDescanso: {alignItems: 'center', marginTop: 15, marginBottom: 15},
    tempoDescanso: {fontSize: 20, fontWeight: 'bold', marginBottom: 15},
    botaoDescanso: {backgroundColor: '#4266F5', padding: 15, borderRadius: 10, alignItems: 'center', width: '60%'},
    gifExercicio: {marginBottom: 15, width: '100%', height: 160},
    conteudoExercicio: {flexDirection: 'row', alignItems: 'center'},
    informacoesExercicio: {flexDirection: 'row', justifyContent: 'space-between', width: '100%'},
    colunaInformacao: {flex: 1, alignItems: 'center'},
    valorInformacao: {fontSize: 15, fontWeight: 'bold', marginTop: 5},
    cabecalhoTreino: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5},
    opcaoMenu: {backgroundColor:'#f3f4f6', borderRadius: 10,alignItems: 'center', paddingVertical: 18, width: '45%'},
    menuOpcoes: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15},
    textoExcluir: {color: '#dc2626', fontWeight: 'bold'}







    
})