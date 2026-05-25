import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAnimed } from '../state/AnimedContext';
import { cores, sombra } from '../theme/cores';

type Acao = { tipo: string; titulo: string; pontos: number; icone: any; cor: string; descricao: string };

const ACOES: Acao[] = [
  { tipo: 'REGISTRO_VACINA', titulo: 'Registrar vacina', pontos: 30, icone: 'shield-checkmark', cor: '#2EE6A8', descricao: 'Vacina registrada' },
  { tipo: 'REGISTRO_CONSULTA', titulo: 'Registrar consulta', pontos: 40, icone: 'medkit', cor: '#8B7CF6', descricao: 'Consulta registrada' },
  { tipo: 'CHECKUP', titulo: 'Check-up realizado', pontos: 60, icone: 'pulse', cor: '#FFD166', descricao: 'Check-up realizado' },
  { tipo: 'ATUALIZAR_PESO', titulo: 'Atualizar peso', pontos: 10, icone: 'fitness', cor: '#5AC8FA', descricao: 'Peso atualizado' },
  { tipo: 'AGENDAR', titulo: 'Agendar consulta', pontos: 15, icone: 'calendar', cor: '#FF9F6B', descricao: 'Consulta agendada' },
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
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <Text style={st.titulo}>Ações de cuidado</Text>
      <Text style={st.sub}>Cada cuidado com o pet vira pontos no Animed</Text>

      {feedback !== '' && (
        <View style={[st.feedbackBox, sombra]}><Text style={st.feedbackTxt}>{feedback}</Text></View>
      )}

      {ACOES.map((a) => (
        <Pressable key={a.tipo} style={[st.item, sombra]} onPress={() => fazer(a)}>
          <View style={[st.iconeBox, { backgroundColor: a.cor + '22' }]}>
            <Ionicons name={a.icone} size={22} color={a.cor} />
          </View>
          <Text style={st.itemTitulo}>{a.titulo}</Text>
          <View style={st.pontosBox}><Text style={st.pontosTxt}>+{a.pontos}</Text></View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  titulo: { color: cores.texto, fontSize: 24, fontWeight: '800' },
  sub: { color: cores.textoSec, fontSize: 13, marginTop: 4, marginBottom: 18 },
  feedbackBox: { backgroundColor: cores.primariaEscura, borderRadius: 14, padding: 14, marginBottom: 14 },
  feedbackTxt: { color: cores.texto, fontWeight: '800', textAlign: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: cores.card, borderRadius: 18, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: cores.borda },
  iconeBox: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  itemTitulo: { color: cores.texto, fontSize: 15, fontWeight: '700', marginLeft: 14, flex: 1 },
  pontosBox: { backgroundColor: cores.cardClaro, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 7 },
  pontosTxt: { color: cores.destaque, fontWeight: '800' },
});
