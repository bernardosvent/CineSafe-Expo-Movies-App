# 🎬 CineSafe - Expo Movies App

<p align="center">
  <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80" alt="CineSafe Banner" width="100%" style="border-radius: 16px;" />
</p>

O **CineSafe** é um aplicativo mobile desenvolvido em **React Native** utilizando **Expo** e **React Navigation**. O app consome dados em tempo real de uma API REST de filmes e os apresenta em uma interface escura ultra-premium estruturada sob as diretrizes do **Material Design 3 (React Native Paper)**, com sombras realistas, badges, tratamento de erros e recursos de recarga dinâmica.

---

## 🚀 Principais Recursos

- **Navegação em Pilha Nativa:** Transições de tela fluidas operadas pelo *Native Stack Navigator* (`Home` ➡️ `Details` ➡️ `Movies`).
- **Consumo de API Assíncrono:** Consumo direto do endpoint oficial da Expo (`https://reactnative.dev/movies.json`) através do método `fetch` encapsulado em estruturas de controle robustas (`try/catch/finally`).
- **Arquitetura de Tema Premium:** Configuração desacoplada de temas para *PaperProvider* (Material Design 3) e *NavigationContainer* (React Navigation), garantindo que componentes internos (como Badges e Appbars) herdem o tema escuro perfeitamente sem conflitos de tipografia.
- **Tratamento de Estado de Rede:** 
  - Tela de carregamento interativa com spinner animado (`ActivityIndicator`).
  - Tela de erro inteligente e customizada com botão físico de **"Tentar Novamente" (Retry)** para recuperação rápida.
  - Exibição de listagem dinâmica por meio de `FlatList` com otimização de memória e tratamento de listas vazias (*Empty States*).
- **Cards Cinemáticos Avançados:** O aplicativo mapeia de forma inteligente títulos de filmes retornados da API a pôsteres cinematográficos reais em alta resolução (via Unsplash API), incluindo notas de avaliação (estrelas), marcadores de categoria e duração dos filmes.

---

## 🛠️ Stack Tecnológica

- **Core:** [React Native](https://reactnative.dev/)
- **Framework:** [Expo SDK 54](https://expo.dev/)
- **Navegação:** [React Navigation (Stack)](https://reactnavigation.org/)
- **Design System & UI:** [React Native Paper (MD3)](https://reactnativepaper.com/)
- **Ícones:** [React Native Vector Icons (MaterialCommunityIcons)](https://github.com/oblador/react-native-vector-icons)

---

## 📐 Estrutura de Navegação do App

```mermaid
graph TD
    Home[🏠 Tela Home] -->|Botão Iniciar Exploração| Details[ℹ️ Tela Detalhes]
    Details -->|Botão Listar Filmes| Movies[🎬 Tela Filmes]
    Details -->|Botão Voltar| Home
    Movies -->|Ação de Voltar Appbar| Details
    Movies -->|Botão Recarregar Appbar| FetchAPI[☁️ Consumo da API]
```

---

## 📂 Arquitetura de Pastas

```text
ExpoMoviesApp/
├── App.js                 # Configuração de temas globais (MD3) e Stack Navigator
├── src/
│   ├── components/
│   │   └── MovieCard.js   # Card de filme estilizado com pôster, nota, gênero e badge de ano
│   └── screens/
│       ├── HomeScreen.js  # Tela de boas-vindas com imagem hero e botão de ação
│       ├── DetailsScreen.js # Tela informativa com lista de recursos e navegação
│       └── MoviesScreen.js # Tela de listagem de filmes que faz o consumo assíncrono da API
├── package.json           # Dependências e scripts de execução
└── app.json               # Configurações do Expo
```

---

## 💻 Como Executar o Projeto Localmente

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### Passo 1: Clonar o Repositório
```bash
git clone https://github.com/bernardosvent/CineSafe-Expo-Movies-App.git
cd CineSafe-Expo-Movies-App
```

### Passo 2: Instalar Dependências
```bash
npm install
```

### Passo 3: Iniciar o Servidor Expo
```bash
npx expo start
```

### Passo 4: Testar no Dispositivo
- **Celular Físico (Recomendado):** Instale o aplicativo **Expo Go** (disponível na App Store ou Google Play), abra a câmera do celular e escaneie o QR Code gerado no terminal.
- **Emulador/Simulador:** Pressione `a` no terminal para emular no Android, ou `i` para o simulador de iOS.

---

## 📄 Licença

Este projeto está licenciado sob a licença MIT - consulte o arquivo [LICENSE](LICENSE) para obter detalhes.

---
<p align="center">Desenvolvido com 💜 para fins acadêmicos e portfólio profissional.</p>
