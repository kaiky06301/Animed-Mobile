import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAnimed } from '../state/AnimedContext';
import { calcularNivel, progressoNivel } from '../utils/nivel';
import { cores } from '../theme/cores';

export default function HomeScreen({ navigation }: any) {
  const { estado } = useAnimed();
  const nivel = calcularNivel(estado.pontos);
  const prog = progressoNivel(estado.pontos);

  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text style={st.ola}>Olá, {estado.tutorNome.split(' ')[0]} 👋</Text>
      <Text style={st.sub}>Cuide do seu pet e ganhe recompensas</Text>

      <View style={st.cardPontos}>
        <Text style={st.nivelEmoji}>{nivel.emoji}</Text>
        <Text style={st.nivelNome}>{nivel.nome}</Text>
        <Text style={st.pontos}>{estado.pontos} pts</Text>
        {nivel.desconto > 0 && (
          <View style={st.badge}>
            <Text style={st.badgeTxt}>{nivel.desconto}% de desconto nos parceiros</Text>
          </View>
        )}
        <View style={st.barraFundo}>
          <View style={[st.barraFill, { width: (`${Math.round(prog.percentual * 100)}%` as any) }]} />
        </View>
        <Text style={st.progTxt}>
          {prog.proximoNivel
            ? `Faltam ${prog.faltam} pts para ${prog.proximoNivel}`
            : 'Você atingiu o nível máximo! 🎉'}
        </Text>
      </View>

      {estado.pet ? (
        <View style={st.card}>
          <Text style={st.cardTitulo}>Seu pet</Text>
          <Text style={st.petNome}>🐾 {estado.pet.nome}</Text>
          <Text style={st.petInfo}>{estado.pet.especie} · {estado.pet.raca || 'SRD'}</Text>
          <Text style={st.petInfo}>
            {estado.pet.idade || 'idade —'} · {estado.pet.peso ? estado.pet.peso + ' kg' : 'peso —'}
          </Text>
          <Pressable style={st.botaoSec} onPress={() => navigation.navigate('CadastroPet')}>
            <Text style={st.botaoSecTxt}>Editar pet</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable style={st.cta} onPress={() => navigation.navigate('CadastroPet')}>
          <Ionicons name="paw" size={22} color={cores.fundo} />
          <Text style={st.ctaTxt}>Cadastrar meu pet (+50 pts)</Text>
        </Pressable>
      )}

      <Text style={[st.cardTitulo, { marginTop: 24 }]}>Atalhos</Text>
      <View style={st.atalhos}>
        <Atalho icone="medkit" texto="Cuidados" onPress={() => navigation.navigate('Cuidados')} />
        <Atalho icone="gift" texto="Recompensas" onPress={() => navigation.navigate('Recompensas')} />
        <Atalho icone="list" texto="Histórico" onPress={() => navigation.navigate('Historico')} />
      </View>
    </ScrollView>
  );
}

function Atalho({ icone, texto, onPress }: any) {
  return (
    <Pressable style={st.atalho} onPress={onPress}>
      <Ionicons name={icone} size={26} color={cores.primaria} />
      <Text style={st.atalhoTxt}>{texto}</Text>
    </Pressable>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  ola: { color: cores.texto, fontSize: 24, fontWeight: 'bold' },
  sub: { color: cores.textoSec, fontSize: 14, marginTop: 4, marginBottom: 20 },
  cardPontos: {
    backgroundColor: cores.card, borderRadius: 20, padding: 22, alignItems: 'center',
    borderWidth: 1, borderColor: cores.borda,
  },
  nivelEmoji: { fontSize: 40 },
  nivelNome: { color: cores.destaque, fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  pontos: { color: cores.texto, fontSize: 38, fontWeight: 'bold', marginTop: 2 },
  badge: { backgroundColor: cores.primariaEscura, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, marginTop: 8 },
  badgeTxt: { color: cores.texto, fontSize: 12, fontWeight: '600' },
  barraFundo: { width: '100%', height: 10, backgroundColor: cores.cardClaro, borderRadius: 6, marginTop: 18, overflow: 'hidden' },
  barraFill: { height: 10, backgroundColor: cores.primaria, borderRadius: 6 },
  progTxt: { color: cores.textoSec, fontSize: 13, marginTop: 8 },
  card: { backgroundColor: cores.card, borderRadius: 18, padding: 18, marginTop: 20, borderWidth: 1, borderColor: cores.borda },
  cardTitulo: { color: cores.texto, fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  petNome: { color: cores.texto, fontSize: 20, fontWeight: 'bold' },
  petInfo: { color: cores.textoSec, fontSize: 14, marginTop: 2 },
  botaoSec: { marginTop: 14, alignSelf: 'flex-start', borderWidth: 1, borderColor: cores.primaria, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 8 },
  botaoSecTxt: { color: cores.primaria, fontWeight: '600' },
  cta: { flexDirection: 'row', gap: 10, backgroundColor: cores.primaria, borderRadius: 16, padding: 18, marginTop: 20, alignItems: 'center', justifyContent: 'center' },
  ctaTxt: { color: cores.fundo, fontSize: 16, fontWeight: 'bold' },
  atalhos: { flexDirection: 'row', gap: 12 },
  atalho: { flex: 1, backgroundColor: cores.card, borderRadius: 16, paddingVertical: 18, alignItems: 'center', borderWidth: 1, borderColor: cores.borda },
  atalhoTxt: { color: cores.texto, fontSize: 13, marginTop: 6, fontWeight: '600' },
});
