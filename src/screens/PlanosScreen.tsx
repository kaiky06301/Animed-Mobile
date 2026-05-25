import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAnimed, Plano } from '../state/AnimedContext';
import { cores, sombra } from '../theme/cores';

type PlanoInfo = { nome: Plano; preco: string; cor: string; emoji: string; beneficios: string[] };

const PLANOS: PlanoInfo[] = [
  {
    nome: 'Gratuito', preco: 'R$ 0', cor: cores.textoSec, emoji: '🆓',
    beneficios: ['Cadastro do pet', 'Lembretes básicos', 'Pontuação inicial'],
  },
  {
    nome: 'Intermediário', preco: 'R$ 14,90/mês', cor: cores.laranja, emoji: '💼',
    beneficios: ['Tudo do Gratuito', 'Relatórios personalizados', 'Gamificação completa', 'Alertas inteligentes'],
  },
  {
    nome: 'Premium', preco: 'R$ 29,90/mês', cor: cores.destaque, emoji: '👑',
    beneficios: ['Tudo do Intermediário', 'Telemedicina (em breve)', 'IA personalizada', 'Suporte prioritário'],
  },
];

export default function PlanosScreen() {
  const { estado, escolherPlano } = useAnimed();

  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <Text style={st.titulo}>Escolha seu plano</Text>
      <Text style={st.sub}>Comece grátis e evolua quando quiser</Text>

      {PLANOS.map((p) => {
        const ativo = estado.plano === p.nome;
        return (
          <View key={p.nome} style={[st.card, sombra, { borderColor: ativo ? p.cor : cores.borda, borderWidth: ativo ? 2 : 1 }]}>
            <View style={st.topo}>
              <Text style={st.emoji}>{p.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={st.nome}>{p.nome}</Text>
                <Text style={[st.preco, { color: p.cor }]}>{p.preco}</Text>
              </View>
              {ativo && <View style={[st.badge, { backgroundColor: p.cor }]}><Text style={st.badgeTxt}>ATUAL</Text></View>}
            </View>

            {p.beneficios.map((b) => (
              <View key={b} style={st.linha}>
                <Ionicons name="checkmark-circle" size={18} color={p.cor} />
                <Text style={st.beneficio}>{b}</Text>
              </View>
            ))}

            <Pressable
              style={[st.botao, ativo ? st.botaoAtivo : { backgroundColor: p.cor }]}
              onPress={() => escolherPlano(p.nome)}
              disabled={ativo}
            >
              <Text style={[st.botaoTxt, { color: ativo ? cores.textoSec : cores.fundo }]}>
                {ativo ? 'Plano atual' : `Escolher ${p.nome}`}
              </Text>
            </Pressable>
          </View>
        );
      })}

      <Text style={st.rodape}>💡 Para pet shops parceiros: modelo híbrido (taxa base + comissão por venda gerada pelo app).</Text>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  titulo: { color: cores.texto, fontSize: 24, fontWeight: '800' },
  sub: { color: cores.textoSec, fontSize: 13, marginTop: 4, marginBottom: 18 },
  card: { backgroundColor: cores.card, borderRadius: 22, padding: 18, marginBottom: 16 },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  emoji: { fontSize: 30 },
  nome: { color: cores.texto, fontSize: 18, fontWeight: '800' },
  preco: { fontSize: 14, fontWeight: '700', marginTop: 2 },
  badge: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5 },
  badgeTxt: { color: cores.fundo, fontWeight: '800', fontSize: 11 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  beneficio: { color: cores.textoSec, fontSize: 14 },
  botao: { borderRadius: 14, padding: 14, alignItems: 'center', marginTop: 10 },
  botaoAtivo: { backgroundColor: cores.cardClaro },
  botaoTxt: { fontSize: 15, fontWeight: '800' },
  rodape: { color: cores.textoSec, fontSize: 12, marginTop: 8, lineHeight: 18, textAlign: 'center' },
});
