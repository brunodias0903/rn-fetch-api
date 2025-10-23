# Mini Pokédex – Consumo da PokeAPI

Aplicativo desenvolvido em React Native com Expo para a atividade parcial de consumo de APIs. A proposta é demonstrar o uso de consumo de dados com Axios, gerenciamento de estado por hooks e exibição com FlatList.

## Funcionalidades

- Lista os 20 primeiros pokémons utilizando a [PokeAPI](https://pokeapi.co/).
- Busca detalhes de cada pokémon (imagem oficial e tipos).
- Indicador de carregamento inicial e pull-to-refresh na lista.
- Tratamento de erros com mensagens amigáveis.
- Mensagem de estado vazio quando não há dados disponíveis.

## Estrutura do Projeto

- `App.tsx`: orquestra a tela principal e coordena os componentes.
- `src/hooks/use-poke-api.ts`: hook responsável por consumir a API e expor estados (`pokemons`, `isLoading`, `errorMessage`, `reload`).
- `src/components/`: componentes reutilizáveis (`PokedexHeader`, `PokemonList`, `PokemonCard`, `LoadingView`, `StateMessage`).
- `src/styles/`: arquivos de estilos isolados para cada componente.

## Tecnologias Utilizadas

- [Expo](https://expo.dev/)
- [React Native](https://reactnative.dev/) – React 19
- [TypeScript](https://www.typescriptlang.org/)
- [Axios](https://axios-http.com/)

## Como Executar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o projeto:
   ```bash
   npm run start
   ```
3. Abra o Expo Go no dispositivo ou utilize um emulador para visualizar a aplicação.

## Observações

- A lista suporta pull-to-refresh; basta puxar para baixo para atualizar.
- Projeto criado para fins acadêmicos e demonstração de boas práticas no consumo de APIs com React Native.
