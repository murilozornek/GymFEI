# GYMFEI

## 1. Visão Geral e Requisitos

### Visão Geral:
O GYMFEI é um aplicativo mobile desenvolvido como projeto acadêmico da disciplina de Desenvolvimento de Aplicativos Móveis, da Universidade FEI.

O aplicativo tem como finalidade auxiliar os usuários na organização e no acompanhamento de seus treinos de academia, permitindo criar treinos personalizados, visualizar exercícios e registrar os treinos realizados.

### Motivação
A ideia surgiu da necessidade de facilitar a organização dos treinos de musculação, evitando que os usuários precisem utilizar anotações ou outros meios para consultar suas treinos e acompanhar suas atividades.

### Objetivo
Desenvolver um aplicativo intuitivo que permita ao usuário gerenciar seus treinos, acompanhar os exercícios realizados e consultar seu histórico de atividades.

### Requisitos
O aplicativo foi desenvolvido considerando os seguintes requisitos:
  
- Implementação de pelo menos seis telas distintas.
- Utilização do React Navigation para navegação entre telas.
- Inclusão de imagens e elementos visuais.
- Desenvolvimento de uma interface organizada e intuitiva.
- Integração com banco de dados para armazenamento e gerenciamento de informações.
- Utilização de um recurso do dispositivo móvel para melhor a interação com o usuário.

O armazenamento dos dados é realizado com Firebase Realtime Database, permitindo cadastrar, consultar e excluir fichas de treino.

## 2. Tecnologias Utilizadas
As principais tecnologias utilizadas no desenvolvimento foram:
- React Native: desenvolvimento da interface do aplicativo.
- JavaScript: linguagem de programação utilizada.
- Expo: ferramenta para desenvolvimento e execução do aplicativo.
- React Navigation: gerenciamento da navegação entre telas.
- Firebase Authentication: cadastro e autentificação de usuários.
- Firebase Realtime Database: armazenamento de informações dos usuários, treinos e histórico.
- React Native Vibration: recurso de vibração utilizado no cronômetro de descanso.
- Expo Vector Icons: biblioteca de ícones utilizada na interface.
- Git e GitHub: controle de versões e armazenamento do projeto.

## 3. Funcionalidades

### Cadastro e Login
O aplicativo permite criar uma conta utilizando nome, sobrenome, e-mail e senha. A autenticação é realizada pelo Firebase Authentification.

### Tela Inicial
Após realizar o login, o usuário acessa uma tela que apresenta o seu nome, a quantidade de treinos cadastrados, o total de treinos realizados, o próximo treino e o último treino realizado.

O próximo treino é definido automaticamente com base nos treinos cadastrados e no histórico de atividades.

### Gerenciamento de Treinos
O usuário pode criar fichas de treinos, informando um nome e um grupo muscular.

Durante a criação, é possível selecionar vários exercícios e configurar a quantidade de séries, repetições e carga de cada um.

As fichas ficam armazenadas no Firebase RealTime Databasee podem ser consultadas ou excluídas posteriormente.

### Visualização dos Exercícios
Ao acessar uma ficha, o usuário pode visualizar os exercícios cadastrados e consultar as suas configurações.

Os exercícios também possuem GIFs demonstrativos para auxiliar na identificação dos movimentos.

### Execução dos Treinos
O aplicativo permite iniciar uma ficha de treino e marcar os exercícios concluídos durante a atividade.

Também possui um cronômetro de descanso de 60 segundos, que utiliza a vibração do celular para avisar quando o tempo termina.

Após concluir todos os exercícios, o usuários pode finalizar o treino, registrando a atividade no histórico.

### Histórico e Evolução
A  tela de Evolução apresenta o número de treinos realizados e permite consultar os registros das atividades concluídas.

Essas informações são recuperadas do FIrebase Realtime Database.

### Perfil do Usuário
A tela de Perfil apresenta o nome, sobrenome e e-mail cadastrados pelo usuário.

Também permite encerrar a sessão por meio da opção de logout.

## 4. Demonstração
Nesta seção, são apresentadas algumas telas do GymFEI e p funcionamento de suas principais funcionalidades.

### Tela Inicial
Apresenta um resumo das atividades do usuário, incluindo a quantidade de treinos cadastrados e realizados, o próximo treino e o último treino realizado



