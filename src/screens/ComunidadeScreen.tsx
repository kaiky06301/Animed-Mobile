import React, { useState } from 'react';
import { View, Text, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores, sombra } from '../theme/cores';

type Post = { id: string; autor: string; raca: string; texto: string; imagem: string; curtidas: number };

const POSTS: Post[] = [
  {
    id: '1', autor: 'Marina', raca: 'Golden Retriever', curtidas: 42,
    texto: 'Dica: escovar o pelo 2x por semana evita nós e diminui a queda. O Thor ama! 🐾',
    imagem: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=70',
  },
  {
    id: '2', autor: 'Carlos', raca: 'Gato Persa', curtidas: 31,
    texto: 'Meu Persa só bebe água em fonte. Hidratou muito melhor e os pelos estão mais bonitos 💧',
    imagem: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=70',
  },
  {
    id: '3', autor: 'Beatriz', raca: 'Bulldog Francês', curtidas: 58,
    texto: 'Atenção no calor: raças braquicefálicas sofrem mais. Passeios cedinho ou no fim da tarde! ☀️',
    imagem: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=600&q=70',
  },
  {
    id: '4', autor: 'Rafael', raca: 'SRD (adotado)', curtidas: 77,
    texto: 'Adotar é o melhor que existe! Esse foi resgate e hoje é puro amor. Vacinas em dia pelo Animed ✅',
    imagem: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=600&q=70',
  },
];

export default function ComunidadeScreen() {
  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <Text style={st.titulo}>Comunidade Animed</Text>
      <Text style={st.sub}>Tutores trocando experiências e dicas por raça 🐶🐱</Text>

      {POSTS.map((p) => (
        <Post key={p.id} post={p} />
      ))}
    </ScrollView>
  );
}

function Post({ post }: { post: Post }) {
  const [curtido, setCurtido] = useState(false);
  const total = post.curtidas + (curtido ? 1 : 0);
  return (
    <View style={[st.card, sombra]}>
      <View style={st.header}>
        <View style={st.avatar}><Text style={st.avatarTxt}>{post.autor.charAt(0)}</Text></View>
        <View>
          <Text style={st.autor}>{post.autor}</Text>
          <View style={st.tag}><Text style={st.tagTxt}>{post.raca}</Text></View>
        </View>
      </View>
      <Image source={{ uri: post.imagem }} style={st.imagem} resizeMode="cover" />
      <Text style={st.texto}>{post.texto}</Text>
      <Pressable style={st.curtir} onPress={() => setCurtido(!curtido)}>
        <Ionicons name={curtido ? 'heart' : 'heart-outline'} size={20} color={curtido ? cores.perigo : cores.textoSec} />
        <Text style={st.curtirTxt}>{total} curtidas</Text>
      </Pressable>
    </View>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  titulo: { color: cores.texto, fontSize: 24, fontWeight: '800' },
  sub: { color: cores.textoSec, fontSize: 13, marginTop: 4, marginBottom: 18 },
  card: { backgroundColor: cores.card, borderRadius: 20, padding: 14, marginBottom: 16, borderWidth: 1, borderColor: cores.borda },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: cores.secundaria, alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { color: cores.texto, fontWeight: '800', fontSize: 16 },
  autor: { color: cores.texto, fontWeight: '800', fontSize: 15 },
  tag: { backgroundColor: cores.cardClaro, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start', marginTop: 3 },
  tagTxt: { color: cores.primaria, fontSize: 11, fontWeight: '700' },
  imagem: { width: '100%', height: 200, borderRadius: 14, backgroundColor: cores.cardClaro },
  texto: { color: cores.texto, fontSize: 14, lineHeight: 20, marginTop: 12 },
  curtir: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  curtirTxt: { color: cores.textoSec, fontSize: 13, fontWeight: '600' },
});
