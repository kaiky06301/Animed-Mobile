import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAnimed } from '../state/AnimedContext';
import { cores } from '../theme/cores';

type Acao = { tipo: string; titulo: string; pontos: number; icone: any; descricao: string };

const ACOES: Acao[] = [
  { tipo: 'REGISTRO_VACINA', titulo: 'Registrar vacina', pontos: 30, icone: 'shield-checkmark', descricao: 'Vacina registrada' },
  { tipo: 'REGISTRO_CONSULTA', titulo: 'Registrar consulta', pontos: 40, icone: 'medkit', descricao: 'Consulta registrada' },
  { tipo: 'CHECKUP', titulo: 'Check-up realizado', pontos: 60, icone: 'pulse', descricao: 'Check-up realizado' },
  { tipo: 'ATUALIZAR_PESO', titulo: 'Atualizar peso', pontos: 10, icone: 'fitness', descricao: 'Peso atualizado' },
  { tipo: 'AGENDAR', titulo: 'Agendar consulta', pontos: 15, icone: 'calendar', descricao: 'Consulta agendada' },
];

export default function CuidadosScreen() {
  const { estado, registrarAcao } = useAnimed();
  const [feedback, setFeedback] = useState('');

  async function fazer(a: Acao) {
    const alvo = estado.pet ? `${a.descricao} (${estado.pet.nome})` : a.descricao;
    await registrarAcao(a.tipo, a.pontos, alvo);
    setFeedback(`+${a.pontos} pts — ${a.titulo}! 🎉`);
    setTimeout(() => setFeedback(''), 1800);
  }

  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text style={st.titulo}>Ações de cuidado</Text>
      <Text style={st.sub}>Cada cuidado com o pet vira pontos no Animed</Text>

      {feedback !== '' && (
        <View style={st.feedbackBox}>
          <Text style={st.feedbackTxt}>{feedback}</Text>
        </View>
      )}

      {ACOES.map((a) => (
        <Pressable key={a.tipo} style={st.item} onPress={() => fazer(a)}>
          <View style={st.iconeBox}>
            <Ionicons name={a.icone} size={22} color={cores.primaria} />
          </View>
          <Text style={st.itemTitulo}>{a.titulo}</Text>
          <View style={st.pontosBox}>
            <Text style={st.pontosTxt}>+{a.pontos}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  titulo: { color: cores.texto, fontSize: 22, fontWeight: 'bold' },
  sub: { color: cores.textoSec, fontSize: 13, marginTop: 4, marginBottom: 16 },
  feedbackBox: { backgroundColor: cores.primariaEscura, borderRadius: 12, padding: 12, marginBottom: 14 },
  feedbackTxt: { color: cores.texto, fontWeight: '700', textAlign: 'center' },
  item: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: cores.card, borderRadius: 14,
    padding: 14, marginBottom: 12, borderWidth: 1, borderColor: cores.borda,
  },
  iconeBox: { width: 42, height: 42, borderRadius: 21, backgroundColor: cores.cardClaro, alignItems: 'center', justifyContent: 'center' },
  itemTitulo: { color: cores.texto, fontSize: 15, fontWeight: '600', marginLeft: 14, flex: 1 },
  pontosBox: { backgroundColor: cores.cardClaro, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6 },
  pontosTxt: { color: cores.destaque, fontWeight: 'bold' },
});
