import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAnimed } from '../state/AnimedContext';
import { calcularNivel } from '../utils/nivel';
import { cores, sombra } from '../theme/cores';

export default function PerfilScreen({ navigation }: any) {
  const { estado, resetar } = useAnimed();
  const nivel = calcularNivel(estado.pontos);
  const [confirmar, setConfirmar] = useState(false);

  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <View style={st.avatar}>
        <Text style={st.avatarTxt}>{estado.tutorNome.charAt(0)}</Text>
      </View>
      <Text style={st.nome}>{estado.tutorNome}</Text>
      <Text style={st.nivel}>{nivel.emoji} {nivel.nome} · {estado.pontos} pts</Text>

      <View style={[st.card, sombra]}>
        <Linha rotulo="Plano" valor={estado.plano} />
        <Linha rotulo="Desconto atual" valor={`${nivel.desconto}%`} />
        <Linha rotulo="Pet cadastrado" valor={estado.pet ? estado.pet.nome : 'Nenhum'} />
        <Linha rotulo="Ações registradas" valor={String(estado.historico.length)} />
      </View>

      <Pressable style={[st.botaoNav, sombra]} onPress={() => navigation.navigate('Planos')}>
        <Ionicons name="diamond-outline" size={20} color={cores.laranja} />
        <Text style={st.botaoNavTxt}>Ver planos e fazer upgrade</Text>
        <Ionicons name="chevron-forward" size={18} color={cores.textoSec} />
      </Pressable>

      <Pressable style={[st.botaoNav, sombra]} onPress={() => navigation.navigate('Historico')}>
        <Ionicons name="bar-chart-outline" size={20} color={cores.secundaria} />
        <Text style={st.botaoNavTxt}>Ver histórico de pontos</Text>
        <Ionicons name="chevron-forward" size={18} color={cores.textoSec} />
      </Pressable>

      {!confirmar ? (
        <Pressable style={st.botaoReset} onPress={() => setConfirmar(true)}>
          <Text style={st.botaoResetTxt}>Resetar meus dados</Text>
        </Pressable>
      ) : (
        <View style={[st.confirmaBox, sombra]}>
          <Text style={st.confirmaTxt}>Apagar pet, pontos e histórico?</Text>
          <View style={st.confirmaLinha}>
            <Pressable style={[st.confirmaBtn, { borderColor: cores.borda }]} onPress={() => setConfirmar(false)}>
              <Text style={{ color: cores.texto, fontWeight: '700' }}>Cancelar</Text>
            </Pressable>
            <Pressable style={[st.confirmaBtn, { backgroundColor: cores.perigo, borderColor: cores.perigo }]}
              onPress={async () => { await resetar(); setConfirmar(false); }}>
              <Text style={{ color: cores.texto, fontWeight: '800' }}>Apagar tudo</Text>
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
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: cores.primaria, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  avatarTxt: { color: cores.fundo, fontSize: 36, fontWeight: '900' },
  nome: { color: cores.texto, fontSize: 20, fontWeight: '800', textAlign: 'center', marginTop: 12 },
  nivel: { color: cores.destaque, textAlign: 'center', marginTop: 4, fontWeight: '600' },
  card: { backgroundColor: cores.card, borderRadius: 18, padding: 8, marginTop: 22, borderWidth: 1, borderColor: cores.borda },
  linha: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 13, paddingHorizontal: 12 },
  linhaRotulo: { color: cores.textoSec, fontSize: 14 },
  linhaValor: { color: cores.texto, fontSize: 14, fontWeight: '700' },
  botaoNav: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: cores.card, borderRadius: 16, padding: 16, marginTop: 12, borderWidth: 1, borderColor: cores.borda },
  botaoNavTxt: { color: cores.texto, fontSize: 14, fontWeight: '700', flex: 1 },
  botaoReset: { borderWidth: 1, borderColor: cores.perigo, borderRadius: 14, padding: 14, alignItems: 'center', marginTop: 22 },
  botaoResetTxt: { color: cores.perigo, fontWeight: '800' },
  confirmaBox: { marginTop: 22, backgroundColor: cores.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: cores.borda },
  confirmaTxt: { color: cores.texto, textAlign: 'center', marginBottom: 12, fontWeight: '700' },
  confirmaLinha: { flexDirection: 'row', gap: 10 },
  confirmaBtn: { flex: 1, borderWidth: 1, borderRadius: 12, padding: 12, alignItems: 'center' },
  rodape: { color: cores.textoSec, fontSize: 12, textAlign: 'center', marginTop: 30 },
});
