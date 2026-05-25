import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useAnimed } from '../state/AnimedContext';
import { calcularNivel } from '../utils/nivel';
import { PRODUTOS, Produto } from '../data/parceiros';
import { cores } from '../theme/cores';

export default function RecompensasScreen() {
  const { estado, comprar } = useAnimed();
  const nivel = calcularNivel(estado.pontos);
  const [feedback, setFeedback] = useState('');

  function precoFinal(p: Produto): number {
    return p.preco * (1 - nivel.desconto / 100);
  }

  async function onComprar(p: Produto) {
    const final = precoFinal(p);
    const pontos = Math.max(1, Math.floor(final / 10)); // 1 ponto a cada R$10
    await comprar(p.nome, pontos);
    setFeedback(`Compra registrada! +${pontos} pts 🎉`);
    setTimeout(() => setFeedback(''), 1800);
  }

  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <View style={st.topo}>
        <Text style={st.topoNivel}>{nivel.emoji} {nivel.nome}</Text>
        <Text style={st.topoDesc}>
          {nivel.desconto > 0 ? `${nivel.desconto}% de desconto ativo` : 'Suba de nível para ganhar desconto'}
        </Text>
      </View>

      {feedback !== '' && (
        <View style={st.feedbackBox}><Text style={st.feedbackTxt}>{feedback}</Text></View>
      )}

      {PRODUTOS.map((p) => {
        const final = precoFinal(p);
        const temDesc = nivel.desconto > 0;
        return (
          <View key={p.id} style={st.item}>
            <Text style={st.emoji}>{p.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={st.nome}>{p.nome}</Text>
              <Text style={st.loja}>{p.loja}</Text>
              <View style={st.precos}>
                {temDesc && <Text style={st.precoVelho}>R$ {p.preco.toFixed(2)}</Text>}
                <Text style={st.precoFinal}>R$ {final.toFixed(2)}</Text>
              </View>
            </View>
            <Pressable style={st.botao} onPress={() => onComprar(p)}>
              <Text style={st.botaoTxt}>Comprar</Text>
            </Pressable>
          </View>
        );
      })}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  topo: { backgroundColor: cores.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: cores.borda, marginBottom: 16 },
  topoNivel: { color: cores.destaque, fontSize: 18, fontWeight: 'bold' },
  topoDesc: { color: cores.textoSec, marginTop: 4 },
  feedbackBox: { backgroundColor: cores.primariaEscura, borderRadius: 12, padding: 12, marginBottom: 14 },
  feedbackTxt: { color: cores.texto, fontWeight: '700', textAlign: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: cores.card, borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: cores.borda },
  emoji: { fontSize: 30, marginRight: 12 },
  nome: { color: cores.texto, fontSize: 15, fontWeight: '600' },
  loja: { color: cores.textoSec, fontSize: 12, marginTop: 2 },
  precos: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  precoVelho: { color: cores.textoSec, fontSize: 12, textDecorationLine: 'line-through' },
  precoFinal: { color: cores.sucesso, fontSize: 16, fontWeight: 'bold' },
  botao: { backgroundColor: cores.primaria, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 10, marginLeft: 10 },
  botaoTxt: { color: cores.fundo, fontWeight: 'bold' },
});
