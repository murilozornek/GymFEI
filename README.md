# GymFEI

## 1. Visão Geral e Requisitos

### Visão Geral:
O GYMFEI é um aplicativo mobile desenvolvido como projeto acadêmico da disciplina de Desenvolvimento de Aplicativos Móveis, do Centro Universitário FEI.

O aplicativo tem como finalidade auxiliar os usuários na organização e no acompanhamento de seus treinos de academia, permitindo criar treinos personalizados, visualizar exercícios e registrar os treinos realizados.

### Motivação
A ideia surgiu da necessidade de facilitar a organização dos treinos de musculação, evitando que os usuários precisem utilizar anotações ou outros meios para consultar seus treinos e acompanhar suas atividades.

### Objetivo
Desenvolver um aplicativo intuitivo que permita ao usuário gerenciar seus treinos, acompanhar os exercícios realizados e consultar seu histórico de atividades.

### Requisitos
O aplicativo foi desenvolvido considerando os seguintes requisitos:
  
- Implementação de pelo menos seis telas distintas.
- Utilização do React Navigation para navegação entre telas.
- Inclusão de imagens e elementos visuais.
- Desenvolvimento de uma interface organizada e intuitiva.
- Integração com banco de dados para armazenamento e gerenciamento de informações.
- Utilização de um recurso do dispositivo móvel para melhorar a interação com o usuário.

O armazenamento dos dados é realizado com Firebase Realtime Database, permitindo cadastrar, consultar e excluir fichas de treino.

## 2. Tecnologias Utilizadas
As principais tecnologias utilizadas no desenvolvimento foram:
- React Native: desenvolvimento da interface do aplicativo.
- JavaScript: linguagem de programação utilizada.
- Expo: ferramenta para desenvolvimento e execução do aplicativo.
- React Navigation: gerenciamento da navegação entre telas.
- Firebase Authentication: cadastro e autenticação de usuários.
- Firebase Realtime Database: armazenamento de informações dos usuários, treinos e histórico.
- React Native (Vibration): recurso de vibração utilizado no cronômetro de descanso.
- Expo Vector Icons: biblioteca de ícones utilizada na interface.
- Git e GitHub: controle de versões e armazenamento do projeto.

## 3. Funcionalidades

### Cadastro e Login
O aplicativo permite criar uma conta utilizando nome, sobrenome, e-mail e senha. A autenticação é realizada pelo Firebase Authentication.

### Tela Inicial
Após realizar o login, o usuário acessa uma tela que apresenta o seu nome, a quantidade de treinos cadastrados, o total de treinos realizados, o próximo treino e o último treino realizado.

O próximo treino é definido automaticamente com base nos treinos cadastrados e no histórico de atividades.

### Gerenciamento de Treinos
O usuário pode criar fichas de treinos, informando um nome e um grupo muscular.

Durante a criação, é possível selecionar vários exercícios e configurar a quantidade de séries, repetições e carga de cada um.

As fichas ficam armazenadas no Firebase RealTime Database e podem ser consultadas ou excluídas posteriormente.

### Visualização dos Exercícios
Ao acessar uma ficha, o usuário pode visualizar os exercícios cadastrados e consultar as suas configurações.

Os exercícios também possuem GIFs demonstrativos para auxiliar na identificação dos movimentos.

### Execução dos Treinos
O aplicativo permite iniciar uma ficha de treino e marcar os exercícios concluídos durante a atividade.

Também possui um cronômetro de descanso de 60 segundos, que utiliza a vibração do celular para avisar quando o tempo termina.

Após concluir todos os exercícios, o usuário pode finalizar o treino, registrando a atividade no histórico.

### Histórico e Evolução
A  tela de Evolução apresenta o número de treinos realizados e permite consultar os registros das atividades concluídas.

Essas informações são recuperadas do Firebase Realtime Database.

### Perfil do Usuário
A tela de Perfil apresenta o nome, sobrenome e e-mail cadastrados pelo usuário.

Também permite encerrar a sessão por meio da opção de logout.

## 4. Demonstração
Nesta seção, são apresentadas algumas telas do GymFEI e o funcionamento de suas principais funcionalidades.

### Tela Inicial
Apresenta um resumo das atividades do usuário, incluindo a quantidade de treinos cadastrados e realizados, o próximo treino e o último treino realizado

<p align='center'>
  <img src ='screenshots/telaInicial.jpeg' width='300' alt ='Tela inicial'>
</p>

### Meus Treinos
Permite visualizar as fichas de treino cadastradas e acessar a opção de criar novos treinos.

<p align='center'>
  <img src ='screenshots/meusTreinos.jpg' width='300' alt ='Meus Treinos'>
</p>

### Detalhes do Treino
Apresenta os exercícios da ficha selecionada, incluindo GIFs demonstrativos, séries, repetições e cargas configuradas.

<p align='center'>
  <img src ='screenshots/detalhesTreino.jpg' width='300' alt ='Detalhes do Treino'>
</p>

### Execução do Treino
Permite marcar os exercícios concluídos e utilizar o cronômetro de descanso de 60 segundos, com aviso por vibração ao finalizar a contagem.

<p align='center'>
  <img src ='screenshots/execucaoTreino.jpg' width='300' alt ='Execução do Treino'>
</p>

### Minha Evolução
Exibe a quantidade de treinos realizados e o histórico das atividades concluídas, com suas respectivas datas.

<p align='center'>
  <img src ='screenshots/evolucao.jpeg' width='300' alt ='Minha evolução'>
</p>

### Vídeo de Demonstração
O vídeo apresenta o funcionamento do GymFEI, incluindo o cadastro e login, a criação de fichas de treinos, a configuração dos exercícios, a execução dos treinos e o registro no histórico.

[Assistir ao vídeo de demonstração](https://drive.google.com/file/d/1yMBZr9ife7BKrgFE1UhAE4-WlS0ynFve/view?usp=sharing)

## 5. Instalação e Execução

### Pré-requisitos
Para executar o aplicativo, é necessário:
- Node.js instalado no computador.
- Aplicativo Expo Go instalado no dispositivo móvel.

### Passos para Execução

**1. Clone o repositório:**

```bash
git clone https://github.com/murilozornek/GymFEI.git
```

**2. Entre na pasta do projeto:**

```bash
cd GymFEI
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Inicie o projeto:**

```bash
npx expo start
```

Caso seja necessário utilizar uma conexão por túnel:

```bash
npx expo start --tunnel
```

**5. Execute o aplicativo:**

Abra o Expo Go no celular e utilize o QR Code apresentado no terminal para acessar o aplicativo.

## 6. Aprendizados e Próximos Passos

### Aprendizados
O desenvolvimento do GymFEI permitiu colocar em prática conhecimentos de React Native, JavaScript e desenvolvimento de aplicativos móveis.

Durante a implementação, foi possível aprofundar o entendimento sobre a navegação entre telas, gerenciamento de estados, componentes, estilização de interfaces e integração com o Firebase.

Outro aprendizado importante foi o uso de recursos nativos do dispositivo, como a vibração, para melhorar a experiência do usuário.

Além disso, o projeto contribuiu para o desenvolvimento de habilidades relacionadas à organização do código, identificação e correção de erros, além da utilização do Git e GitHub para controle de versões.

### Próximos Passos
Como possiblidades de melhorias futuras, destacam-se:
- Ampliar o catálogo de exercícios disponíveis.
- Adicionar gráficos para acompanhar a evolução do usuário.
- Desenvolver novas funcionalidades para personalização dos treinos.







