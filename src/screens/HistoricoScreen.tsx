import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAnimed } from '../state/AnimedContext';
import { cores, sombra } from '../theme/cores';

export default function HistoricoScreen() {
  const { estado } = useAnimed();

  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <Text style={st.titulo}>Histórico de pontos</Text>
      <Text style={st.sub}>{estado.pontos} pts acumulados · {estado.historico.length} registros</Text>

      {estado.historico.length === 0 ? (
        <View style={st.vazio}>
          <Ionicons name="sparkles-outline" size={42} color={cores.textoSec} />
          <Text style={st.vazioTxt}>Nada por aqui ainda. Cadastre seu pet e registre cuidados para ganhar pontos!</Text>
        </View>
      ) : (
        estado.historico.map((l) => (
          <View key={l.id} style={[st.item, sombra]}>
            <View style={st.bolinha} />
            <View style={{ flex: 1 }}>
              <Text style={st.itemDesc}>{l.descricao}</Text>
              <Text style={st.itemData}>{l.data}</Text>
            </View>
            <Text style={st.itemPontos}>+{l.pontos}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  titulo: { color: cores.texto, fontSize: 24, fontWeight: '800' },
  sub: { color: cores.textoSec, fontSize: 13, marginTop: 4, marginBottom: 18 },
  vazio: { alignItems: 'center', marginTop: 60, paddingHorizontal: 24 },
  vazioTxt: { color: cores.textoSec, textAlign: 'center', marginTop: 14, lineHeight: 21 },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: cores.card, borderRadius: 16, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: cores.borda },
  bolinha: { width: 10, height: 10, borderRadius: 5, backgroundColor: cores.primaria, marginRight: 12 },
  itemDesc: { color: cores.texto, fontSize: 14, fontWeight: '700' },
  itemData: { color: cores.textoSec, fontSize: 12, marginTop: 2 },
  itemPontos: { color: cores.destaque, fontSize: 16, fontWeight: '800' },
});
