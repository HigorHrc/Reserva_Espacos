# Reserva Escolar

Aplicativo mobile desenvolvido para facilitar a reserva de espaços do ambiente escolar. O sistema permite que estudantes e demais usuários realizem reservas de ambientes, consultem seus agendamentos e acompanhem a disponibilidade dos espaços.

## Sobre o projeto

O **Reserva Escolar** foi desenvolvido como trabalho final da disciplina de Desenvolvimento de Aplicativos Móveis, do curso de Informática do IFSertãoPE – Campus Ouricuri.

A proposta é facilitar a organização e o gerenciamento das reservas dos espaços da instituição, tornando o processo mais simples e acessível por meio de um aplicativo mobile.

## Tecnologias utilizadas

- React Native
- Expo
- JavaScript
- Firebase Authentication
- Cloud Firestore
- React Navigation
- AsyncStorage

## Funcionalidades

- Cadastro de usuários com e-mail e senha.
- Login e logout.
- Manutenção da sessão do usuário.
- Visualização dos espaços disponíveis.
- Consulta dos detalhes dos espaços.
- Realização de reservas.
- Consulta das reservas realizadas pelo usuário.
- Visualização da agenda de reservas futuras.
- Armazenamento dos dados no Cloud Firestore.

## Espaços disponíveis

O aplicativo contempla diferentes ambientes da instituição, como:

- Laboratório de Desenvolvimento 1;
- Laboratório de Desenvolvimento 2;
- Laboratório de Física;
- Laboratório de Química;
- Laboratório de Matemática;
- Auditório;
- Quadra Poliesportiva;
- Quadra de Areia;

## Integrantes

- Higor Raphael
- Ana Myrian
- Maria Mylenne
- Ana Taylla
- Maria Haydée
- Emilly Lopes

## Imagens do aplicativo

<img width="180" height="400" alt="Screenshot_20261207_211823_Reserva Escolar" src="https://github.com/user-attachments/assets/b6e57301-e24d-4724-824a-4bbec0dbf7df" />
<img width="180" height="400" alt="Screenshot_20261207_211831_Reserva Escolar" src="https://github.com/user-attachments/assets/2d7d5440-c301-4d41-afbc-ef5468e7f0c3" />
<img width="180" height="400" alt="Screenshot_20261207_211848_Reserva Escolar" src="https://github.com/user-attachments/assets/fc0b28ae-2555-401a-a2cd-f5129d831ed4" />
<img width="180" height="400" alt="Screenshot_20261207_211905_Reserva Escolar" src="https://github.com/user-attachments/assets/acd5d4d3-f791-429f-b15c-518b3b72d32f" />
<img width="180" height="400" alt="Screenshot_20261207_211932_Reserva Escolar" src="https://github.com/user-attachments/assets/66ba7f72-5ef8-4a56-bd8f-c3fb91a57418" />
<img width="180" height="400" alt="Screenshot_20261207_211949_Reserva Escolar" src="https://github.com/user-attachments/assets/ba59c708-0972-4d9b-af8b-07cf15120990" />
<img width="180" height="400" alt="Screenshot_20261207_211957_Reserva Escolar" src="https://github.com/user-attachments/assets/414b0d10-56c9-496c-a790-5f8e72460f12" />
<img width="180" height="400" alt="Screenshot_20261207_212003_Reserva Escolar" src="https://github.com/user-attachments/assets/be02211f-4267-469b-83d4-773a25442a38" />
<img width="180" height="400" alt="Screenshot_20261207_212009_Reserva Escolar" src="https://github.com/user-attachments/assets/0e4b24ee-ef88-42aa-a677-4fbea095354a" />


## Como executar o projeto

### 1. Pré-requisitos

- Node.js instalado;
- npm instalado;
- Expo Go instalado no celular, caso queira executar pelo dispositivo físico.

### 2. Clonar o repositório

```bash
git clone https://github.com/HigorHrc/Reserva_Espacos.git
```

Entre na pasta do projeto:

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o Firebase

Crie um arquivo `.env` na raiz do projeto e configure as variáveis de ambiente necessárias para a conexão com o Firebase.

Utilize o arquivo `.env.example` como referência.

**Importante:** não compartilhe o arquivo `.env`, pois ele contém as configurações privadas do projeto.

### 5. Executar o aplicativo

```bash
npx expo start
```

Depois, escaneie o QR Code com o Expo Go para abrir o aplicativo no celular.

## Banco de dados

O projeto utiliza o Cloud Firestore para armazenar os dados relacionados aos usuários, espaços e reservas.

O Firebase Authentication é responsável pelo cadastro e autenticação dos usuários.

## APK

O aplicativo Android pode ser baixado na seção **Releases** deste repositório.

## Instituição

**IFSertãoPE – Campus Ouricuri**

Curso: Informática

Disciplina: Desenvolvimento de Aplicativos Móveis

Professor: Antonio Marcio

Ano: 2026
