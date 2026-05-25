# Animed Mobile — App de Gamificação para Tutores de Pets

App mobile do **Animed** — Challenge FIAP 2026, disciplina **Mobile Application Development**. Solução para o Challenge da empresa parceira **Clyvo VET**.

O Animed é voltado ao **TUTOR**: transforma o cuidado com o pet numa jornada **gamificada** — cada ação de cuidado vira pontos, que sobem o nível do tutor e desbloqueiam **descontos** em pet shops parceiros.

## 👥 Integrantes
- Erick Bernardes Bradaschia — RM 565733
- Gabriel Santos Claudino — RM 564054
- Jonathan Moreira Gomes — RM 565060
- Kaiky de Oliveira Silva (líder) — RM 566067
- Lucas Fortes de Lima — RM 559523

## 🎮 Gamificação
- **Cadastrar o pet** (+50 pts) e **completar o perfil** (+100 pts)
- **Registrar** vacinas, consultas, check-ups → pontos
- **Níveis:** 🥉 Básico (0–99, 0%) · 🥈 Cuidador (100–499, 5%) · 🥇 Tutor Premium (500+, 15%)
- **Comprar** em parceiros com o desconto do seu nível aplicado

## 💳 Monetização (B2C)
Tela de **Planos com 3 versões**: 🆓 **Gratuito** · 💼 **Intermediário** (R$ 14,90) · 👑 **Premium** (R$ 29,90).
Para pet shops (B2B): modelo híbrido — taxa base + comissão por venda gerada pelo app.

## 👥 Diferencial — Comunidade
Feed de **tutores trocando dicas por raça**, com fotos reais — engajamento e retenção contínuos.

## 📱 Telas (8)
Home (dashboard) · Cadastro de Pet · Cuidados · **Comunidade** · Recompensas · Histórico · Perfil · **Planos**

## ✅ Requisitos da disciplina atendidos
- **Navegação entre telas:** React Navigation (Bottom Tabs + Native Stack) — **8 rotas**
- **Formulário com manipulação de estado:** cadastro do pet com `useState`
- **Armazenamento local (AsyncStorage):** plano, pet, pontos e histórico persistem entre sessões
- **Protótipo visual completo:** tema escuro moderno, imagens reais, sombras e identidade própria

## 🧰 Tecnologias
React Native · Expo · TypeScript · React Navigation · AsyncStorage · Expo Vector Icons

## ▶️ Como executar
```bash
npm install
npm run web        # abre no navegador
# ou:
npx expo start     # escaneie o QR Code com o app Expo Go no celular
```

## 🗂️ Estrutura
```
.
├── App.tsx                      # navegação (tabs + stack)
├── src/
│   ├── state/AnimedContext.tsx  # estado global + AsyncStorage (pontos, plano, pet, histórico)
│   ├── utils/nivel.ts           # regras de pontos/níveis/desconto
│   ├── data/parceiros.ts        # catálogo de produtos (mock)
│   ├── theme/cores.ts           # paleta (verde-menta + laranja + dourado)
│   └── screens/                 # Home, CadastroPet, Cuidados, Comunidade, Recompensas, Historico, Perfil, Planos
└── README.md
```
