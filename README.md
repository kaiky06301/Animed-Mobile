# Animed Mobile — App de Gamificação para Tutores de Pets

App mobile do **Animed** — Challenge FIAP 2026, disciplina **Mobile Application Development** (1ª Sprint). Solução para o Challenge da empresa parceira **Clyvo VET**.

O Animed é voltado ao **TUTOR**: transforma o cuidado com o pet numa jornada **gamificada**. Cada ação de cuidado vira pontos, que sobem o nível do tutor e desbloqueiam **descontos** em pet shops parceiros.

## 👥 Integrantes
- Erick Bernardes Bradaschia — RM 565733
- Gabriel Santos Claudino — RM 564054
- Jonathan Moreira Gomes — RM 565060
- Kaiky de Oliveira Silva (líder) — RM 566067
- Lucas Fortes de Lima — RM 559523

## 🎮 Como funciona (gamificação)
- **Cadastrar o pet** (+50 pts) e **completar o perfil** (+100 pts)
- **Registrar** vacinas, consultas, check-ups e mais → pontos
- **Níveis:** 🥉 Básico (0–99, 0%) · 🥈 Cuidador (100–499, 5%) · 🥇 Tutor Premium (500+, 15%)
- **Comprar** em parceiros com o desconto do seu nível aplicado

## 📱 Telas (6)
Home (dashboard com pontos/nível) · Cadastro de Pet · Cuidados · Recompensas · Histórico · Perfil

## ✅ Requisitos da disciplina atendidos
- **Navegação entre telas:** React Navigation (Bottom Tabs + Native Stack) — **6 rotas**
- **Formulário com manipulação de estado:** cadastro do pet controlado por `useState`
- **Armazenamento local (AsyncStorage):** pontos, pet e histórico persistem entre sessões
- **Protótipo visual completo:** layout coerente em todas as telas, tema escuro

## 🧰 Tecnologias
React Native · Expo · TypeScript · React Navigation · AsyncStorage · Expo Vector Icons

## ▶️ Como executar
```bash
npm install
npm run web        # abre no navegador (localhost:8081)
# ou:
npx expo start     # escaneie o QR Code com o app Expo Go no celular
```

## 🗂️ Estrutura
```
.
├── App.tsx                      # navegação (tabs + stack)
├── src/
│   ├── state/AnimedContext.tsx  # estado global + AsyncStorage
│   ├── utils/nivel.ts           # regras de pontos/níveis/desconto
│   ├── data/parceiros.ts        # catálogo de produtos (mock)
│   ├── theme/cores.ts           # paleta
│   └── screens/                 # Home, CadastroPet, Cuidados, Recompensas, Historico, Perfil
└── README.md
```
