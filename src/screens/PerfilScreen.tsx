import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useAnimed } from '../state/AnimedContext';
import { calcularNivel } from '../utils/nivel';
import { cores } from '../theme/cores';

export default function PerfilScreen() {
  const { estado, resetar } = useAnimed();
  const nivel = calcularNivel(estado.pontos);
  const [confirmar, setConfirmar] = useState(false);

  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <View style={st.avatar}>
        <Text style={st.avatarTxt}>{estado.tutorNome.charAt(0)}</Text>
      </View>
      <Text style={st.nome}>{estado.tutorNome}</Text>
      <Text style={st.nivel}>{nivel.emoji} {nivel.nome} · {estado.pontos} pts</Text>

      <View style={st.card}>
        <Linha rotulo="Plano" valor="Gratuito" />
        <Linha rotulo="Desconto atual" valor={`${nivel.desconto}%`} />
        <Linha rotulo="Pet cadastrado" valor={estado.pet ? estado.pet.nome : 'Nenhum'} />
        <Linha rotulo="Ações registradas" valor={String(estado.historico.length)} />
      </View>

      {!confirmar ? (
        <Pressable style={st.botaoReset} onPress={() => setConfirmar(true)}>
          <Text style={st.botaoResetTxt}>Resetar meus dados</Text>
        </Pressable>
      ) : (
        <View style={st.confirmaBox}>
          <Text style={st.confirmaTxt}>Apagar pet, pontos e histórico?</Text>
          <View style={st.confirmaLinha}>
            <Pressable style={[st.confirmaBtn, { borderColor: cores.borda }]} onPress={() => setConfirmar(false)}>
              <Text style={{ color: cores.texto, fontWeight: '600' }}>Cancelar</Text>
            </Pressable>
            <Pressable style={[st.confirmaBtn, { backgroundColor: cores.perigo, borderColor: cores.perigo }]}
              onPress={async () => { await resetar(); setConfirmar(false); }}>
              <Text style={{ color: cores.texto, fontWeight: '700' }}>Apagar tudo</Text>
            </Pressable>
          </View>
        </View>
      )}

      <Text style={st.rodape}>Animed · solução para o Challenge da Clyvo VET</Text>
    </ScrollView>
  );
}

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <View style={st.linha}>
      <Text style={st.linhaRotulo}>{rotulo}</Text>
      <Text style={st.linhaValor}>{valor}</Text>
    </View>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: cores.primaria, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  avatarTxt: { color: cores.fundo, fontSize: 34, fontWeight: 'bold' },
  nome: { color: cores.texto, fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 12 },
  nivel: { color: cores.destaque, textAlign: 'center', marginTop: 4 },
  card: { backgroundColor: cores.card, borderRadius: 16, padding: 8, marginTop: 22, borderWidth: 1, borderColor: cores.borda },
  linha: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, paddingHorizontal: 12 },
  linhaRotulo: { color: cores.textoSec, fontSize: 14 },
  linhaValor: { color: cores.texto, fontSize: 14, fontWeight: '600' },
  botaoReset: { borderWidth: 1, borderColor: cores.perigo, borderRadius: 14, padding: 14, alignItems: 'center', marginTop: 24 },
  botaoResetTxt: { color: cores.perigo, fontWeight: '700' },
  confirmaBox: { marginTop: 24, backgroundColor: cores.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: cores.borda },
  confirmaTxt: { color: cores.texto, textAlign: 'center', marginBottom: 12, fontWeight: '600' },
  confirmaLinha: { flexDirection: 'row', gap: 10 },
  confirmaBtn: { flex: 1, borderWidth: 1, borderRadius: 12, padding: 12, alignItems: 'center' },
  rodape: { color: cores.textoSec, fontSize: 12, textAlign: 'center', marginTop: 30 },
});
