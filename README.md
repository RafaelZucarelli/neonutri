# 🥗 NeoNutri — Website de Receitas Saudáveis

> Plataforma digital para promoção de hábitos alimentares saudáveis, desenvolvida como Trabalho de Conclusão de Curso (TCC) no Instituto Superior do Litoral do Paraná (ISULPAR) — 2025.

---

## 📋 Sobre o Projeto

O **NeoNutri** é uma aplicação web que conecta tecnologia e bem-estar, oferecendo receitas práticas e balanceadas de acordo com o perfil alimentar do usuário. O projeto nasceu da necessidade de combater a desinformação alimentar e facilitar o acesso a uma alimentação saudável em meio à rotina acelerada.

A plataforma permite que o usuário se cadastre, faça login, escolha seu tipo de dieta e explore receitas personalizadas vindas de uma API externa — podendo salvá-las para consultar depois.

---

## ✨ Funcionalidades

- 🔐 **Cadastro e autenticação** de usuários com validação de campos e proteção de senha
- 🥦 **Seleção de dieta** personalizada: Balanceada, Low Carb, Vegetariana, Vegana, Cetogênica e Paleolítica
- 🔍 **Busca de receitas** integrada à [TheMealDB API](https://www.themealdb.com/), com filtros por tipo de dieta
- ❤️ **Salvar receitas** favoritas para acesso rápido
- 🔒 **Rotas protegidas** — acesso ao conteúdo apenas para usuários autenticados
- 📱 **Layout responsivo** — funciona em mobile (1 coluna), tablet (2 colunas) e desktop (3 colunas)

---

## 🛠️ Tecnologias Utilizadas

| Camada | Tecnologia |
|--------|-----------|
| Front-end | React 18 + TypeScript |
| Roteamento | React Router DOM v7 |
| Estilização | Tailwind CSS + shadcn/ui |
| Componentes UI | Radix UI |
| Build | Vite |
| API de Receitas | TheMealDB |
| Persistência (atual) | localStorage |
| Modelagem | UML via Lucidchart |
| Versionamento | Git / GitHub |

---

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx        # Formulário de login com validação
│   │   └── SignupForm.tsx       # Formulário de cadastro com validação
│   ├── diet/
│   │   └── DietSelector.tsx    # Seleção visual do tipo de dieta
│   ├── recipe/
│   │   └── RecipeCard.tsx      # Card de exibição de receita
│   └── ui/                     # Componentes de UI (shadcn/ui)
├── contexts/
│   ├── AuthContext.tsx         # Autenticação global (login, signup, logout)
│   └── RecipeContext.tsx       # Gerenciamento de receitas salvas
├── pages/
│   ├── AuthPage.tsx            # Página de login/cadastro
│   ├── HomePage.tsx            # Página principal com busca de receitas
│   └── SavedRecipesPage.tsx    # Página de receitas favoritas
├── hooks/
│   ├── use-toast.ts
│   └── use-mobile.tsx
├── lib/
│   └── utils.ts
├── App.tsx                     # Roteamento e providers
└── main.tsx
```

---

## 🚀 Como Executar o Projeto

**Pré-requisitos:** Node.js 18+ e npm instalados.

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/neonutri.git

# Acesse a pasta do projeto
cd neonutri

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse em: `http://localhost:5173`

### Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção |
| `npm run preview` | Visualiza a build de produção localmente |
| `npm run lint` | Executa o linter |

---

## 🖼️ Telas do Sistema

| Tela | Descrição |
|------|-----------|
| Criar Conta | Formulário com nome, e-mail, senha e confirmação |
| Login | Autenticação com feedback visual e tratamento de erros |
| Seleção de Dieta | Grid com 6 tipos de dieta disponíveis |
| Receitas | Cards com receitas filtradas, vindas da TheMealDB API |
| Receitas Salvas | Área pessoal com receitas favoritas do usuário |

---

## 🔗 Integração com API

O projeto utiliza a [TheMealDB API](https://www.themealdb.com/) para buscar receitas. O mapeamento entre tipo de dieta e parâmetro de busca é feito da seguinte forma:

| Dieta | Parâmetro de busca |
|-------|--------------------|
| Balanceada | `c=Miscellaneous` |
| Low Carb | `c=Seafood` |
| Vegetariana | `c=Vegetarian` |
| Vegana | `c=Vegetarian` (aproximação) |
| Cetogênica | `i=chicken_breast` |
| Paleolítica | `i=beef` |

---

## 📐 Modelagem do Sistema

O projeto foi modelado com **UML** utilizando o Lucidchart, incluindo:

- Diagrama de Classes — entidades Usuário, Receita e Dieta
- Diagrama de Sequência — fluxo de login e busca de receitas
- Diagrama de Estados — ciclo de vida do objeto
- Diagrama de Casos de Uso — interações do usuário com o sistema

---

## 🔭 Próximos Passos

- [ ] Implementar backend real com banco de dados NoSQL (MongoDB)
- [ ] Adicionar filtros avançados (ingredientes, tempo de preparo, etc.)
- [ ] Funcionalidade para criar e compartilhar receitas próprias
- [ ] Sincronização de receitas salvas entre dispositivos
- [ ] Integração com outras APIs de receitas para ampliar a base de dados
- [ ] Melhorias na interface mobile

---

## 👨‍💻 Autores

| Nome | GitHub |
|------|--------|
| Rafael Alves Zucarelli | [@RafaelZucarelli](https://github.com/RafaelZucarelli) |
| Wellington de Paula Prestes | 

**Orientador:** Prof. Roberson Ferreira  
**Instituição:** Instituto Superior do Litoral do Paraná (ISULPAR)  
**Curso:** Bacharelado em Sistemas de Informação — 2025

---

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos.
