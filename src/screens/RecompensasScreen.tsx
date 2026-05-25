import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useAnimed } from '../state/AnimedContext';
import { calcularNivel } from '../utils/nivel';
import { PRODUTOS, Produto } from '../data/parceiros';
import { cores, sombra } from '../theme/cores';

export default function RecompensasScreen() {
  const { estado, comprar } = useAnimed();
  const nivel = calcularNivel(estado.pontos);
  const [feedback, setFeedback] = useState('');

  const precoFinal = (p: Produto) => p.preco * (1 - nivel.desconto / 100);

  async function onComprar(p: Produto) {
    const final = precoFinal(p);
    const pontos = Math.max(1, Math.floor(final / 10));
    await comprar(p.nome, pontos);
    setFeedback(`Compra registrada! +${pontos} pts 🎉`);
    setTimeout(() => setFeedback(''), 1800);
  }

  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <View style={[st.topo, sombra]}>
        <Text style={st.topoNivel}>{nivel.emoji} {nivel.nome}</Text>
        <Text style={st.topoDesc}>
          {nivel.desconto > 0 ? `${nivel.desconto}% de desconto ativo nos parceiros` : 'Suba de nível para desbloquear desconto'}
        </Text>
      </View>

      {feedback !== '' && (
        <View style={[st.feedbackBox, sombra]}><Text style={st.feedbackTxt}>{feedback}</Text></View>
      )}

      {PRODUTOS.map((p) => {
        const final = precoFinal(p);
        const temDesc = nivel.desconto > 0;
        return (
          <View key={p.id} style={[st.item, sombra]}>
            <View style={st.emojiBox}><Text style={{ fontSize: 26 }}>{p.emoji}</Text></View>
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
  topo: { backgroundColor: cores.card, borderRadius: 18, padding: 18, borderWidth: 1, borderColor: cores.borda, marginBottom: 16 },
  topoNivel: { color: cores.destaque, fontSize: 18, fontWeight: '800' },
  topoDesc: { color: cores.textoSec, marginTop: 4 },
  feedbackBox: { backgroundColor: cores.primariaEscura, borderRadius: 14, padding: 14, marginBottom: 14 },
  feedbackTxt: { color: cores.texto, fontWeight: '800', textAlign: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: cores.card, borderRadius: 18, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: cores.borda },
  emojiBox: { width: 48, height: 48, borderRadius: 14, backgroundColor: cores.cardClaro, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  nome: { color: cores.texto, fontSize: 15, fontWeight: '700' },
  loja: { color: cores.textoSec, fontSize: 12, marginTop: 2 },
  precos: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  precoVelho: { color: cores.textoSec, fontSize: 12, textDecorationLine: 'line-through' },
  precoFinal: { color: cores.sucesso, fontSize: 16, fontWeight: '800' },
  botao: { backgroundColor: cores.primaria, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 11, marginLeft: 10 },
  botaoTxt: { color: cores.fundo, fontWeight: '800' },
});
