// Regras de gamificacao do Animed: faixas de pontos -> nivel -> desconto.
export type Nivel = {
  nome: string;
  desconto: number; // em %
  emoji: string;
};

export function calcularNivel(pontos: number): Nivel {
  if (pontos >= 500) return { nome: 'Tutor Premium', desconto: 15, emoji: '🥇' };
  if (pontos >= 100) return { nome: 'Cuidador', desconto: 5, emoji: '🥈' };
  return { nome: 'Básico', desconto: 0, emoji: '🥉' };
}

export type Progresso = {
  proximoNivel: string | null;
  faltam: number;        // pontos que faltam para o proximo nivel
  percentual: number;    // 0 a 1, progresso dentro da faixa atual
};

export function progressoNivel(pontos: number): Progresso {
  if (pontos >= 500) {
    return { proximoNivel: null, faltam: 0, percentual: 1 };
  }
  if (pontos >= 100) {
    return {
      proximoNivel: 'Tutor Premium',
      faltam: 500 - pontos,
      percentual: (pontos - 100) / (500 - 100),
    };
  }
  return {
    proximoNivel: 'Cuidador',
    faltam: 100 - pontos,
    percentual: pontos / 100,
  };
}
