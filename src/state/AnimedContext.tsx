// Estado global do Animed com persistencia em AsyncStorage.
// Mantem o tutor, o plano, o pet, os pontos e o historico de acoes.
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = '@animed_estado_v2';

export type Plano = 'Gratuito' | 'Intermediário' | 'Premium';

export type Pet = {
  nome: string;
  especie: string;
  raca: string;
  idade: string;
  peso: string;
  historico: string;
};

export type Lancamento = {
  id: string;
  tipo: string;
  pontos: number;
  descricao: string;
  data: string;
};

export type Estado = {
  tutorNome: string;
  plano: Plano;
  pet: Pet | null;
  pontos: number;
  historico: Lancamento[];
};

const ESTADO_INICIAL: Estado = {
  tutorNome: 'Tutor Animed',
  plano: 'Gratuito',
  pet: null,
  pontos: 0,
  historico: [],
};

type ContextoAnimed = {
  estado: Estado;
  carregando: boolean;
  salvarPet: (pet: Pet) => Promise<number>;
  registrarAcao: (tipo: string, pontos: number, descricao: string) => Promise<void>;
  comprar: (produtoNome: string, pontos: number) => Promise<void>;
  escolherPlano: (plano: Plano) => Promise<void>;
  resetar: () => Promise<void>;
};

const Ctx = createContext<ContextoAnimed | undefined>(undefined);

function criarLancamento(tipo: string, pontos: number, descricao: string): Lancamento {
  return {
    id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
    tipo,
    pontos,
    descricao,
    data: new Date().toLocaleDateString('pt-BR'),
  };
}

export function AnimedProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>(ESTADO_INICIAL);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE);
        if (salvo) setEstado({ ...ESTADO_INICIAL, ...JSON.parse(salvo) });
      } catch (e) {
        // primeira execucao ou storage indisponivel
      }
      setCarregando(false);
    })();
  }, []);

  async function persistir(novo: Estado) {
    setEstado(novo);
    try {
      await AsyncStorage.setItem(CHAVE, JSON.stringify(novo));
    } catch (e) {
      // ignora falha de escrita (modo demonstrativo)
    }
  }

  async function salvarPet(pet: Pet): Promise<number> {
    const primeiraVez = estado.pet === null;
    const novosLancamentos: Lancamento[] = [];
    let ganho = 0;

    if (primeiraVez) {
      novosLancamentos.push(criarLancamento('CADASTRO_PET', 50, `Cadastro do pet ${pet.nome}`));
      ganho += 50;
      if (pet.raca && pet.idade && pet.peso && pet.historico) {
        novosLancamentos.push(criarLancamento('PERFIL_COMPLETO', 100, 'Perfil do pet 100% completo'));
        ganho += 100;
      }
    }

    await persistir({
      ...estado,
      pet,
      pontos: estado.pontos + ganho,
      historico: [...novosLancamentos, ...estado.historico],
    });
    return ganho;
  }

  async function registrarAcao(tipo: string, pontos: number, descricao: string) {
    const lanc = criarLancamento(tipo, pontos, descricao);
    await persistir({
      ...estado,
      pontos: estado.pontos + pontos,
      historico: [lanc, ...estado.historico],
    });
  }

  async function comprar(produtoNome: string, pontos: number) {
    const lanc = criarLancamento('COMPRA_PARCEIRO', pontos, `Compra: ${produtoNome}`);
    await persistir({
      ...estado,
      pontos: estado.pontos + pontos,
      historico: [lanc, ...estado.historico],
    });
  }

  async function escolherPlano(plano: Plano) {
    await persistir({ ...estado, plano });
  }

  async function resetar() {
    await persistir(ESTADO_INICIAL);
  }

  return (
    <Ctx.Provider
      value={{ estado, carregando, salvarPet, registrarAcao, comprar, escolherPlano, resetar }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useAnimed(): ContextoAnimed {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAnimed deve ser usado dentro de <AnimedProvider>');
  return ctx;
}
