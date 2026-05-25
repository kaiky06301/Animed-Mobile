import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAnimed } from '../state/AnimedContext';
import { calcularNivel, progressoNivel } from '../utils/nivel';
import { cores, sombra } from '../theme/cores';

function emojiPet(especie?: string) {
  if (especie === 'Gato') return '🐱';
  if (especie === 'Cachorro') return '🐶';
  return '🐾';
}

export default function HomeScreen({ navigation }: any) {
  const { estado } = useAnimed();
  const nivel = calcularNivel(estado.pontos);
  const prog = progressoNivel(estado.pontos);
  const inicial = estado.tutorNome.charAt(0).toUpperCase();

  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <View style={st.header}>
        <View>
          <Text style={st.ola}>Olá, {estado.tutorNome.split(' ')[0]} 👋</Text>
          <Text style={st.sub}>Vamos cuidar do seu pet?</Text>
        </View>
        <View style={st.avatar}><Text style={st.avatarTxt}>{inicial}</Text></View>
      </View>

      <View style={[st.hero, sombra]}>
        <View style={st.heroTopo}>
          <View style={st.pill}><Text style={st.pillTxt}>{nivel.emoji} {nivel.nome}</Text></View>
          {nivel.desconto > 0 && (
            <View style={st.descPill}><Text style={st.descTxt}>{nivel.desconto}% OFF</Text></View>
          )}
        </View>
        <Text style={st.pontos}>{estado.pontos}</Text>
        <Text style={st.pontosLabel}>pontos Animed</Text>
        <View style={st.barraFundo}>
          <View style={[st.barraFill, { width: (`${Math.round(prog.percentual * 100)}%`) as any }]} />
        </View>
        <Text style={st.progTxt}>
          {prog.proximoNivel ? `Faltam ${prog.faltam} pts para ${prog.proximoNivel} 🚀` : 'Nível máximo atingido! 🎉'}
        </Text>
      </View>

      {estado.pet ? (
        <View style={[st.cardPet, sombra]}>
          <View style={st.petAvatar}><Text style={{ fontSize: 30 }}>{emojiPet(estado.pet.especie)}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={st.petNome}>{estado.pet.nome}</Text>
            <Text style={st.petInfo}>{estado.pet.especie} · {estado.pet.raca || 'SRD'}</Text>
            <Text style={st.petInfo}>{estado.pet.idade || 'idade —'} · {estado.pet.peso ? estado.pet.peso + ' kg' : 'peso —'}</Text>
          </View>
          <Pressable hitSlop={10} onPress={() => navigation.navigate('CadastroPet')}>
            <Ionicons name="create-outline" size={24} color={cores.primaria} />
          </Pressable>
        </View>
      ) : (
        <Pressable style={[st.cta, sombra]} onPress={() => navigation.navigate('CadastroPet')}>
          <Ionicons name="paw" size={22} color={cores.fundo} />
          <Text style={st.ctaTxt}>Cadastrar meu pet · +50 pts</Text>
        </Pressable>
      )}

      <Pressable style={[st.plano, sombra]} onPress={() => navigation.navigate('Planos')}>
        <Ionicons name="diamond" size={20} color={cores.laranja} />
        <View style={{ flex: 1 }}>
          <Text style={st.planoTitulo}>Plano {estado.plano}</Text>
          <Text style={st.planoSub}>{estado.plano === 'Premium' ? 'Você tem o melhor plano 👑' : 'Toque para ver os planos e fazer upgrade'}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={cores.textoSec} />
      </Pressable>

      <Text style={st.secao}>Ganhe pontos</Text>
      <View style={st.atalhos}>
        <Atalho cor={cores.primaria} icone="medkit" texto="Cuidados" onPress={() => navigation.navigate('Cuidados')} />
        <Atalho cor={cores.destaque} icone="gift" texto="Recompensas" onPress={() => navigation.navigate('Recompensas')} />
        <Atalho cor={cores.secundaria} icone="bar-chart" texto="Histórico" onPress={() => navigation.navigate('Historico')} />
      </View>
    </ScrollView>
  );
}

function Atalho({ cor, icone, texto, onPress }: any) {
  return (
    <Pressable style={[st.atalho, sombra]} onPress={onPress}>
      <View style={[st.atalhoIcone, { backgroundColor: cor + '22' }]}>
        <Ionicons name={icone} size={24} color={cor} />
      </View>
      <Text style={st.atalhoTxt}>{texto}</Text>
    </Pressable>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  ola: { color: cores.texto, fontSize: 24, fontWeight: '800' },
  sub: { color: cores.textoSec, fontSize: 14, marginTop: 2 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: cores.primaria, alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { color: cores.fundo, fontSize: 22, fontWeight: '800' },
  hero: { backgroundColor: cores.card, borderRadius: 26, padding: 22, borderWidth: 1, borderColor: cores.borda },
  heroTopo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pill: { backgroundColor: cores.cardClaro, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7 },
  pillTxt: { color: cores.texto, fontWeight: '700', fontSize: 13 },
  descPill: { backgroundColor: cores.destaque, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
  descTxt: { color: '#3A2D00', fontWeight: '800', fontSize: 12 },
  pontos: { color: cores.texto, fontSize: 56, fontWeight: '900', marginTop: 14, letterSpacing: -1 },
  pontosLabel: { color: cores.textoSec, fontSize: 14, marginTop: -4 },
  barraFundo: { width: '100%', height: 12, backgroundColor: cores.cardClaro, borderRadius: 8, marginTop: 18, overflow: 'hidden' },
  barraFill: { height: 12, backgroundColor: cores.primaria, borderRadius: 8 },
  progTxt: { color: cores.textoSec, fontSize: 13, marginTop: 10 },
  cardPet: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: cores.card, borderRadius: 22, padding: 16, marginTop: 18, borderWidth: 1, borderColor: cores.borda },
  petAvatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: cores.cardClaro, alignItems: 'center', justifyContent: 'center' },
  petNome: { color: cores.texto, fontSize: 19, fontWeight: '800' },
  petInfo: { color: cores.textoSec, fontSize: 13, marginTop: 1 },
  cta: { flexDirection: 'row', gap: 10, backgroundColor: cores.primaria, borderRadius: 20, padding: 18, marginTop: 18, alignItems: 'center', justifyContent: 'center' },
  ctaTxt: { color: cores.fundo, fontSize: 16, fontWeight: '800' },
  plano: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: cores.card, borderRadius: 18, padding: 16, marginTop: 14, borderWidth: 1, borderColor: cores.laranja + '55' },
  planoTitulo: { color: cores.texto, fontSize: 15, fontWeight: '800' },
  planoSub: { color: cores.textoSec, fontSize: 12, marginTop: 1 },
  secao: { color: cores.texto, fontSize: 17, fontWeight: '800', marginTop: 26, marginBottom: 12 },
  atalhos: { flexDirection: 'row', gap: 12 },
  atalho: { flex: 1, backgroundColor: cores.card, borderRadius: 20, paddingVertical: 18, alignItems: 'center', borderWidth: 1, borderColor: cores.borda },
  atalhoIcone: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  atalhoTxt: { color: cores.texto, fontSize: 13, fontWeight: '700' },
});
