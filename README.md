# Agenda de Estudos — React Native + Expo

Projeto desenvolvido como atividade prática da disciplina de Desenvolvimento Mobile.

**Professor:** Marcelo da Silva  
**Aluno:** Bruno Mazzei

---

## Desafios extras implementados

| # | Desafio | Descrição |
|---|---------|-----------|
| 2 | Limite mínimo de caracteres | A descrição exige no mínimo 10 caracteres. Um contador em tempo real indica o progresso e o campo fica com borda vermelha enquanto estiver abaixo do limite. |
| 6 | Contador na tela inicial | A tela Início exibe quantas tarefas foram cadastradas e quantas já foram concluídas. |
| 7 | Status da tarefa | Cada tarefa pode ser marcada como concluída. O card muda visualmente (fundo verde claro, texto riscado, badge "Concluída") e há um botão para desfazer. |

---

## Pré-requisitos

- [Node.js LTS](https://nodejs.org/) instalado
- [Expo Go](https://expo.dev/go) instalado no celular **ou** emulador Android configurado no Android Studio

---

## Como executar o projeto 

### 1. Abra o terminal na pasta do projeto

```bash
cd "C:\Users\Bruno Mazzei\Documents\5o Semestre ADS\Atividade Mobile\agenda-estudos"
```

### 2. Inicie o servidor Expo

```bash
npx expo start
```

### 3. Abra o app no Expo Go

- **Celular físico**: abra o app **Expo Go** e escaneie o QR Code exibido no terminal.
- **Emulador Android**: pressione `a` no terminal para abrir no emulador.
- **Navegador (web)**: pressione `w` para abrir no navegador (pode ter limitações visuais).

---

## Estrutura do projeto

```
agenda-estudos/
├── App.js                    # Raiz da navegação e estado global
├── src/
│   └── screens/
│       ├── HomeScreen.js     # Tela inicial com contador (Desafio 6)
│       ├── CadastroScreen.js # Formulário com validação (Desafio 2)
│       └── ListaScreen.js    # Lista com status (Desafio 7)
├── perguntas-fixacao.md      # Respostas às perguntas de fixação
└── README.md                 # Este arquivo
```
