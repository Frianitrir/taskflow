# Nome do Projeto: TaskFlow

# Descrição do Projeto

O TaskFlow é uma aplicação Full Stack para gerenciamento de tarefas que permite que usuários realizem cadastro, autenticação e gerenciamento de tarefas de forma segura e organizada.

A aplicação foi desenvolvida utilizando arquitetura separada entre frontend e backend, comunicação via API REST e autenticação utilizando JWT.

# Funcionalidades:

# Autenticação:
- Cadastro de usuarios
- Login com autenticação
- Validação de Usuario e Senha

# TaskFlow permite
- Criar Tarefas
- Listar Tarefas
- Editar Tarefas
- Exluir Tarefas

# Tecnologias Utilizadas

# Backend
- SQLite
- Swagger
- ASP .NET Core web API
- JWT Authentication
- Entity FrameWork core

# Frontend
- React JS
- Axios
- Vite
- ContextAPI

# Estrutura Utilizada

Backend/
- Controllers
- Data
- DTOs
- Interfaces
- Models
- Repositories
- Program.cs
- appsettings.json

Frontend/src/
- contexts/
- pages/
- services/
- App.jsx
- main.jsx
- global.css

# Instrução para executar Backend

- Acessar backend digite: cd backend
- Executar aplicação: dotnet run
- Restaurar Dependencia: dotnet restore 
- Executar migrations: dotnet ef database update
- Link para acessar swagger: http://localhost:5028/swagger/index.html

# Frontend
- Acessar frontend digite: cd frontend
- Executar frontend: npm run dev
- Link de Acesso do frontend: http://localhost:5173/

# Decisoes de Arquiteturas

O projeto foi desenvolvido com a separação de responsabilidades entre frontend e backend, utilizando Controllers, DTOs e integração com banco relacional via Entity Framework.

O ASP.NET Core Web API foi utilizado no backend, juntamente com o Entity Framework Core para uso no banco de dados SQLite.

Utilizaram-se DTOs para a transferência de dados entre cliente e servidor, prevenindo a exposição direta das entidades do banco de dados.

React JS com Context API foi empregado no frontend para gerenciar a autenticação e o estado global do usuário.

Uma API REST foi usada para conectar o frontend e o backend usando o Axios.

A autenticação foi realizada com o uso de JWT (JSON Web Token), assegurando a proteção das rotas e a segurança no acesso às funcionalidades do sistema.


























- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
