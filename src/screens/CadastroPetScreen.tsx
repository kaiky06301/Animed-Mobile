import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useAnimed, Pet } from '../state/AnimedContext';
import { cores } from '../theme/cores';

const ESPECIES = ['Cachorro', 'Gato', 'Outro'];

export default function CadastroPetScreen({ navigation }: any) {
  const { estado, salvarPet } = useAnimed();
  const atual = estado.pet;

  const [nome, setNome] = useState(atual?.nome ?? '');
  const [especie, setEspecie] = useState(atual?.especie ?? 'Cachorro');
  const [raca, setRaca] = useState(atual?.raca ?? '');
  const [idade, setIdade] = useState(atual?.idade ?? '');
  const [peso, setPeso] = useState(atual?.peso ?? '');
  const [historico, setHistorico] = useState(atual?.historico ?? '');
  const [erro, setErro] = useState('');
  const [feedback, setFeedback] = useState('');

  async function onSalvar() {
    if (nome.trim() === '') {
      setErro('Dê um nome ao seu pet 🐾');
      return;
    }
    setErro('');
    const pet: Pet = {
      nome: nome.trim(),
      especie,
      raca: raca.trim(),
      idade: idade.trim(),
      peso: peso.trim(),
      historico: historico.trim(),
    };
    const ganho = await salvarPet(pet);
    setFeedback(ganho > 0 ? `Pet salvo! Você ganhou +${ganho} pontos 🎉` : 'Pet atualizado com sucesso!');
    setTimeout(() => navigation.navigate('Home'), 1100);
  }

  return (
    <ScrollView style={st.tela} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text style={st.titulo}>Conte sobre o seu pet</Text>
      <Text style={st.sub}>Preencher tudo dá +150 pts (cadastro + perfil completo)</Text>

      <Text style={st.label}>Nome *</Text>
      <TextInput style={st.input} placeholder="Ex: Thor" placeholderTextColor={cores.textoSec}
        value={nome} onChangeText={setNome} />

      <Text style={st.label}>Espécie</Text>
      <View style={st.linha}>
        {ESPECIES.map((e) => (
          <Pressable key={e} onPress={() => setEspecie(e)}
            style={[st.chip, especie === e && st.chipAtivo]}>
            <Text style={[st.chipTxt, especie === e && st.chipTxtAtivo]}>{e}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={st.label}>Raça</Text>
      <TextInput style={st.input} placeholder="Ex: Golden Retriever" placeholderTextColor={cores.textoSec}
        value={raca} onChangeText={setRaca} />

      <Text style={st.label}>Idade</Text>
      <TextInput style={st.input} placeholder="Ex: 3 anos" placeholderTextColor={cores.textoSec}
        value={idade} onChangeText={setIdade} />

      <Text style={st.label}>Peso (kg)</Text>
      <TextInput style={st.input} placeholder="Ex: 28" placeholderTextColor={cores.textoSec}
        value={peso} onChangeText={setPeso} keyboardType="decimal-pad" />

      <Text style={st.label}>Histórico de saúde</Text>
      <TextInput style={[st.input, st.area]} placeholder="Vacinas, alergias, cirurgias..."
        placeholderTextColor={cores.textoSec} value={historico} onChangeText={setHistorico} multiline />

      {erro !== '' && <Text style={st.erro}>{erro}</Text>}
      {feedback !== '' && <Text style={st.feedback}>{feedback}</Text>}

      <Pressable style={st.botao} onPress={onSalvar}>
        <Text style={st.botaoTxt}>Salvar pet</Text>
      </Pressable>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  titulo: { color: cores.texto, fontSize: 22, fontWeight: 'bold' },
  sub: { color: cores.textoSec, fontSize: 13, marginTop: 4, marginBottom: 16 },
  label: { color: cores.texto, fontSize: 14, fontWeight: '600', marginTop: 14, marginBottom: 6 },
  input: {
    backgroundColor: cores.card, borderColor: cores.borda, borderWidth: 1, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12, color: cores.texto, fontSize: 15,
  },
  area: { height: 90, textAlignVertical: 'top' },
  linha: { flexDirection: 'row', gap: 10 },
  chip: { borderWidth: 1, borderColor: cores.borda, borderRadius: 20, paddingHorizontal: 18, paddingVertical: 10, backgroundColor: cores.card },
  chipAtivo: { backgroundColor: cores.primaria, borderColor: cores.primaria },
  chipTxt: { color: cores.textoSec, fontWeight: '600' },
  chipTxtAtivo: { color: cores.fundo },
  erro: { color: cores.perigo, marginTop: 14, fontWeight: '600' },
  feedback: { color: cores.sucesso, marginTop: 14, fontWeight: '600' },
  botao: { backgroundColor: cores.primaria, borderRadius: 16, padding: 16, alignItems: 'center', marginTop: 22 },
  botaoTxt: { color: cores.fundo, fontSize: 16, fontWeight: 'bold' },
});
