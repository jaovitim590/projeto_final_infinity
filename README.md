# 🦇 Wayne Industries — Sistema de Gestão de Recursos

> Projeto Final — Dev Full Stack | Infinity School

Sistema web fullstack para gerenciamento de recursos corporativos (equipamentos, veículos e dispositivos de segurança) das Indústrias Wayne, com controle de acesso baseado em perfis de usuário.

---

## 🚀 Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React 19 + TypeScript + Vite |
| UI | Material UI v6 + Tailwind CSS v4 |
| HTTP Client | Axios |
| Validação | Zod |
| Roteamento | React Router v7 |
| Backend | Flask + APIFlask |
| Autenticação | Flask-JWT-Extended |
| ORM | SQLAlchemy + Flask-Migrate |
| Banco de Dados | SQLite |
| Segurança | Flask-Bcrypt + Flask-CORS |
| Validação API | Marshmallow |

---

## ⚙️ Instalação e Execução

### Pré-requisitos
- Python 3.10+
- Node.js 18+

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Linux/Mac
venv\Scripts\activate         # Windows
pip install -r requirements.txt
flask db upgrade
flask run
```

> Servidor disponível em: `http://127.0.0.1:5000`  
> Os seeds com usuários e recursos são executados automaticamente na primeira inicialização.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

> Aplicação disponível em: `http://localhost:5173`

### Variáveis de Ambiente

Crie um arquivo `.env` na pasta `backend/`:

```env
FLASK_ENV=development
SECRET_KEY=sua-chave-secreta
JWT_SECRET_KEY=sua-chave-jwt
CORS_ORIGINS=http://localhost:5173
```

> `CORS_ORIGINS` aceita múltiplas origens separadas por vírgula.  
> Exemplo: `CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173`

Crie também um arquivo `.env` na pasta `frontend/`:

```env
VITE_API_URL=http://127.0.0.1:5000
```

> Se não definir `VITE_API_URL`, o frontend usa `http://127.0.0.1:5000` como fallback.

---

## 🔐 Credenciais de Acesso

> **Senha padrão para todos os usuários:** `Wayne@2024`

### 👑 Administradores — Acesso Total (recomendado para avaliação)

| Usuário | E-mail | Acesso |
|---------|--------|--------|
| `bruce_wayne` | bruce.wayne@wayneind.com | Dashboard + Recursos + Painel Admin |
| `james_gordon` | james.gordon@wayneind.com | Dashboard + Recursos + Painel Admin |

### 🧑‍💼 Gerentes — Acesso Intermediário

| Usuário | E-mail |
|---------|--------|
| `alfred_pennyworth` | alfred@wayneind.com |
| `lucius_fox` | lucius.fox@wayneind.com |
| `kate_kane` | kate.kane@wayneind.com |

### 👷 Funcionários — Acesso Básico

| Usuário | E-mail |
|---------|--------|
| `clark_kent` | clark.kent@wayneind.com |
| `diana_prince` | diana.prince@wayneind.com |
| `barry_allen` | barry.allen@wayneind.com |
| `victor_stone` | victor.stone@wayneind.com |
| `hal_jordan` | hal.jordan@wayneind.com |

---

## 🗂️ Funcionalidades por Perfil

| Funcionalidade | employed | manager | security_admin |
|----------------|----------|---------|----------------|
| Login / Logout | ✅ | ✅ | ✅ |
| Dashboard | ✅ | ✅ | ✅ |
| Listar Recursos | ✅ | ✅ | ✅ |
| Criar / Editar / Excluir Recurso | ❌ | ✅ | ✅ |
| Alterar Status do Recurso | ❌ | ✅ | ✅ |
| Painel de Usuários | ❌ | ✅ | ✅ |

---

## 🗺️ Estrutura do Projeto

```
projeto_final_infinity/
├── backend/
│   ├── app/
│   │   ├── controllers/       # Blueprints (rotas)
│   │   ├── models/            # Modelos SQLAlchemy
│   │   ├── schemas/           # Schemas Marshmallow
│   │   ├── services/          # Lógica de negócio
│   │   ├── seed/              # Dados iniciais
│   │   └── extensions.py
│   ├── config.py
│   └── run.py
└── frontend/
    └── src/
        ├── contexts/          # AuthContext
        ├── lib/               # axiosInstance
        ├── pages/             # Dashboard, Resources, Admin, Login
        ├── schemas/           # Zod schemas
        └── App.tsx
```

---

## 🔌 Endpoints da API

Base URL: `http://127.0.0.1:5000`

Todos os endpoints (exceto `/users/login` e `/users/register`) exigem o header:
```
Authorization: Bearer <access_token>
```

### Autenticação
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/users/register` | Registra usuário |
| POST | `/users/login` | Login — retorna JWT |
| GET | `/users/me` | Dados do usuário autenticado |

### Recursos
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/resources/` | Lista todos os recursos |
| GET | `/resources/?category=equipment` | Filtra por categoria |
| GET | `/resources/?status=active` | Filtra por status |
| GET | `/resources/<id>` | Busca um recurso |
| POST | `/resources/` | Cria um recurso |
| PATCH | `/resources/<id>` | Atualiza um recurso |
| PATCH | `/resources/<id>/status` | Altera o status |
| DELETE | `/resources/<id>` | Remove um recurso |

### Usuários
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/admin/users` | Lista usuários (manager+) |
| DELETE | `/admin/users/<id>` | Remove usuário (manager+) |

---

## 🌱 Seeds

Os dados são inseridos automaticamente ao iniciar o servidor pela primeira vez.

- **10 usuários** distribuídos entre os 3 perfis
- **28 recursos** entre equipamentos, veículos e dispositivos de segurança
- Status variados: 22 ativos, 4 em manutenção, 2 inativos

Para resetar o banco (SQLite):

```bash
rm backend/*.db
flask db upgrade
flask run
```

---

## 📋 Requisitos Atendidos

- ✅ Sistema de controle de acesso com autenticação JWT
- ✅ Autorização por perfil (employed / manager / security_admin)
- ✅ Interface de gerenciamento de recursos (CRUD completo)
- ✅ Dashboard com estatísticas por categoria e status
- ✅ Integração eficaz entre frontend e backend
- ✅ Código organizado e documentado

---

## 🛠️ Ajustes de Portabilidade (Entrega)

Para melhorar a chance de funcionar em diferentes computadores, este projeto recebeu os seguintes ajustes:

1. **Frontend com URL da API por variável de ambiente**
   - Arquivo: `frontend/src/lib/axios.ts`
   - Usa `VITE_API_URL` e mantém fallback para ambiente local.

2. **Backend com CORS configurável por variável de ambiente**
   - Arquivo: `backend/app/__init__.py`
   - Usa `CORS_ORIGINS` (uma ou várias origens separadas por vírgula).

3. **README alinhado aos endpoints reais de autenticação**
   - Correção da referência antiga de `/auth/login` para `/users/login`.

---

<div align="center">
  <sub>Desenvolvido por <strong>João Vitor</strong> · Infinity School · 2026</sub>
</div>
