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

- Ana Myrian
- Maria Haydée
- Ana Taylla
- Emilly Lopes
- Higor Raphael
- Maria Mylenne

## Imagens do aplicativo

<img width="720" height="1600" alt="Screenshot_20261206_184055_Reserva Escolar" src="https://github.com/user-attachments/assets/1af23b14-f749-48ee-8041-90969d0bda8a" />
<img width="720" height="1600" alt="Screenshot_20261206_184259_Reserva Escolar" src="https://github.com/user-attachments/assets/5d53f6aa-7033-4f67-8c40-878a92c12fba" />
<img width="720" height="1600" alt="Screenshot_20261206_184255_Reserva Escolar" src="https://github.com/user-attachments/assets/2e98ac55-8fb3-4b6d-8a71-92e5c33e59a0" />
<img width="720" height="1600" alt="Screenshot_20261206_184104_Reserva Escolar" src="https://github.com/user-attachments/assets/ed9c8ae0-93a4-4691-a4d3-6a598cee24d2" />
<img width="720" height="1600" alt="Screenshot_20261206_184100_Reserva Escolar" src="https://github.com/user-attachments/assets/8d5567bf-1558-479f-91f7-5cc5f17838f7" />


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
