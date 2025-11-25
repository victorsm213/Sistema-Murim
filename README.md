# Sistema Murim - Jogo de Cultivo Imortal 🧘⚔️

Um jogo de RPG baseado em navegação web inspirado em novels de cultivo chinesas (Xianxia). Trilhe o caminho da imortalidade, cultive seu poder, forje armas lendárias e explore um mundo místico!

## 🎮 Características

### Sistema de Personagem
- **Criação de Personagem Completa**: Escolha nome, facção, família e role por uma constituição especial
- **14 Constituições Especiais**: De comuns a míticas, cada uma com habilidades únicas
- **4 Facções**: Seita Ortodoxa, Seita Demoníaca, Cultivador Solitário e Guilda dos Artesãos
- **5 Famílias**: Cada uma com vantagens, desvantagens e recursos iniciais diferentes

### Sistemas de Jogo
- **🧘 Cultivo**: Medite para absorver energia espiritual e avançar pelos reinos
- **⚗️ Alquimia**: Crie pílulas e elixires poderosos para auxiliar sua jornada
- **⚒️ Forja**: Forje armas, armaduras e acessórios lendários
- **🗺️ Exploração**: Explore locais variados, derrote bestas e colete tesouros

### Reinos de Cultivo
1. Reino Mortal
2. Condensação de Qi
3. Estabelecimento da Fundação
4. Formação do Núcleo
5. Alma Nascente
6. Separação Espiritual
7. Busca do Dao
8. Ascensão Imortal

## 🚀 Tecnologias Utilizadas

### Frontend
- React 18 com TypeScript
- Vite (Build tool)
- TailwindCSS (Estilização)
- React Router (Navegação)
- Axios (Requisições HTTP)

### Backend
- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- JWT (Autenticação)
- bcrypt (Segurança)

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ instalado
- MongoDB instalado e rodando (ou use MongoDB Atlas)
- npm ou yarn

### Configuração

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/Sistema-Murim.git
cd Sistema-Murim
```

2. Instale as dependências:
```bash
npm install
cd frontend && npm install
cd ../backend && npm install
cd ..
```

3. Configure as variáveis de ambiente:

**Backend** (crie `backend/.env`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sistema-murim
JWT_SECRET=seu_segredo_jwt_super_secreto_aqui
NODE_ENV=development
```

**Frontend** (crie `frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Inicie o MongoDB (se estiver rodando localmente):
```bash
mongod
```

5. Inicie a aplicação:

**Opção 1 - Ambos juntos:**
```bash
npm run dev
```

**Opção 2 - Separadamente:**
```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

6. Acesse a aplicação:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🎯 Como Jogar

1. **Registro**: Crie uma conta na tela de registro
2. **Criação de Personagem**:
   - Escolha um nome para seu cultivador
   - Selecione uma facção (cada uma oferece bônus diferentes)
   - Escolha uma família (com vantagens e desvantagens)
   - Role por uma constituição especial (chance de obter constituições raras!)
3. **Menu Principal**:
   - **Cultivar**: Aumente seu poder e avance de nível
   - **Alquimia**: Crie pílulas e elixires
   - **Forjar**: Crie equipamentos poderosos
   - **Explorar**: Desbrave o mundo e colete tesouros

## 🗺️ Estrutura do Projeto

```
Sistema-Murim/
├── frontend/
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   ├── contexts/        # Context API (Auth, Game)
│   │   ├── data/           # Dados estáticos (facções, famílias, etc)
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── services/       # APIs e serviços
│   │   ├── styles/         # Estilos CSS
│   │   └── types/          # Tipos TypeScript
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/         # Configurações (DB, etc)
│   │   ├── controllers/    # Controladores
│   │   ├── middleware/     # Middlewares (auth, etc)
│   │   ├── models/         # Modelos MongoDB
│   │   ├── routes/         # Rotas da API
│   │   └── server.ts       # Servidor Express
│   └── package.json
└── package.json
```

## 📚 API Endpoints

### Autenticação
- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Obter perfil (requer autenticação)

### Personagens
- `POST /api/characters` - Criar personagem
- `GET /api/characters` - Listar personagens do usuário
- `GET /api/characters/:id` - Obter personagem específico
- `PUT /api/characters/:id` - Atualizar personagem
- `POST /api/characters/:id/cultivate` - Realizar sessão de cultivo
- `DELETE /api/characters/:id` - Deletar personagem

## 🎨 Constituições Especiais

### Míticas (0.05% chance)
- **Constituição de Fênix Ancestral**: Renascimento das cinzas
- **Constituição de Dragão Divino**: Poder supremo

### Lendárias (0.95% chance)
- **Corpo do Vazio**: Absorve energia
- **Corpo Estelar**: Poder das estrelas

### Épicas (4% chance)
- **Ossos de Trovão**: Velocidade extrema
- **Coração de Gelo**: Controle sobre gelo
- **Ossos de Espada**: Mestre com lâminas

### Raras (10% chance)
- **Corpo de Jade**: Defesa suprema
- **Espírito da Madeira**: Conexão com natureza
- **Veias de Fogo**: Poder do fogo

### Incomuns (25% chance)
- **Corpo Yin Puro**: Energia Yin
- **Corpo Yang Puro**: Energia Yang
- **Corpo da Terra**: Estabilidade

### Comum (60% chance)
- **Corpo Mortal Superior**: Equilibrado

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se livre para abrir issues ou pull requests.

## 📝 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido com ❤️ para fãs de novels de cultivo!

## 🎮 Roadmap Futuro

- [ ] Sistema de combate PvE
- [ ] Sistema de combate PvP
- [ ] Clãs e guildas
- [ ] Sistema de relacionamentos
- [ ] Eventos temporários
- [ ] Sistema de pets/bestas
- [ ] Técnicas de cultivo especiais
- [ ] Tribulações celestiais
- [ ] Sistema de ranking
- [ ] Chat em tempo real

---

**Que sua jornada rumo à imortalidade seja lendária!** ✨🗡️
