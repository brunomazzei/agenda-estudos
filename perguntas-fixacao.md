# Perguntas de Fixação — Agenda de Estudos (React Native + Expo)

---

## 8. Qual a função do `NavigationContainer` em um app React Native?

O `NavigationContainer` é o componente raiz que gerencia toda a árvore de navegação do aplicativo. Ele mantém o estado da navegação (qual tela está ativa, o histórico de rotas) e conecta o React Navigation ao ambiente nativo. Sem ele, qualquer navigator (como o Tab Navigator ou o Stack Navigator) não funcionaria, pois é o `NavigationContainer` quem fornece o contexto de navegação para todos os componentes filhos.

---

## 9. Qual a diferença entre navegação por abas e navegação por pilha?

| Característica | Navegação por Abas (`BottomTabs`) | Navegação por Pilha (`Stack`) |
|---|---|---|
| **Estrutura** | Telas acessadas diretamente pela barra inferior | Telas empilhadas, uma sobre a outra |
| **Histórico** | Não mantém histórico linear; cada aba preserva seu próprio estado | Mantém uma pilha — o botão "Voltar" desfaz a pilha |
| **Caso de uso** | Seções principais de igual importância (Início, Cadastro, Lista) | Fluxos com hierarquia (Lista → Detalhes → Editar) |
| **Visual** | Barra de ícones fixa na base da tela | Seta de voltar no cabeçalho |

Neste projeto usamos o `BottomTabs` para as três abas principais porque todas têm igual importância e o usuário precisa alternar entre elas com frequência.

---

## 10. Por que usamos `useState` no formulário?

O `useState` é usado para armazenar e controlar o valor dos campos de texto (`disciplina`, `descricao`, `data`) em tempo real. Em React Native, os inputs são **controlados** — isso significa que o valor exibido no campo sempre reflete o estado do componente, e qualquer digitação do usuário atualiza esse estado via `onChangeText`. Sem o `useState`, os campos não seriam reativos: não seria possível ler o que o usuário digitou, limpar os campos após salvar, nem validar os dados antes do envio.

---

## 11. Por que o `FlatList` é indicado para exibir listas em React Native?

O `FlatList` é otimizado para listas longas porque utiliza **virtualização**: ele renderiza apenas os itens visíveis na tela no momento, e vai renderizando os demais conforme o usuário rola (scroll). Isso evita o consumo excessivo de memória e processamento que ocorreria se todos os itens fossem renderizados de uma vez (como aconteceria com um `ScrollView` + `map()`). Além disso, o `FlatList` oferece suporte nativo a `keyExtractor`, `renderItem`, separadores e callbacks de performance.

---

## 12. O que acontece com os dados cadastrados quando o app é fechado? Por quê?

Os dados são **perdidos completamente** quando o app é encerrado. Isso acontece porque estamos utilizando apenas o `useState`, que armazena os dados na **memória RAM** do dispositivo (estado em memória volátil). Quando o processo do aplicativo é encerrado pelo sistema operacional, toda a memória alocada para ele é liberada, incluindo o array de tarefas. Não há nenhuma persistência em disco ou banco de dados nesta versão do app.

---

## 13. Como você poderia salvar os dados de forma permanente em uma próxima versão?

Existem três abordagens principais, em ordem crescente de complexidade:

1. **`AsyncStorage`** (mais simples): biblioteca oficial do React Native para armazenar pares chave-valor no dispositivo (similar ao `localStorage` do navegador). Ideal para dados simples como o array de tarefas. Instalação: `npx expo install @react-native-async-storage/async-storage`.

2. **SQLite via `expo-sqlite`**: banco de dados relacional local, diretamente no dispositivo. Indicado quando os dados têm estrutura complexa ou precisam de consultas (filtros por data, por disciplina, etc.).

3. **Backend + API REST**: salvar as tarefas em um servidor remoto (ex.: Firebase, Supabase ou API própria). Permite sincronização entre dispositivos e acesso offline com cache local.

Para este projeto, o `AsyncStorage` seria suficiente e de fácil implementação: bastaria serializar o array de tarefas com `JSON.stringify()` ao salvar e `JSON.parse()` ao carregar.
