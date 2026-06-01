import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function CadastroScreen({ adicionarTarefa, navigation }) {
  const [disciplina, setDisciplina] = useState('');
  const [descricao, setDescricao] = useState('');
  const [data, setData] = useState('');

  function salvarTarefa() {
    if (!disciplina.trim() || !descricao.trim() || !data.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos antes de salvar.');
      return;
    }

    // Desafio 2: descrição precisa ter pelo menos 10 caracteres
    if (descricao.trim().length < 10) {
      Alert.alert(
        'Descrição muito curta',
        'A descrição da tarefa precisa ter pelo menos 10 caracteres. Seja mais detalhado!'
      );
      return;
    }

    const novaTarefa = {
      id: Date.now().toString(),
      disciplina,
      descricao,
      data,
      concluida: false,
    };

    adicionarTarefa(novaTarefa);
    setDisciplina('');
    setDescricao('');
    setData('');
    Alert.alert('Sucesso', 'Tarefa cadastrada com sucesso!');
    navigation.navigate('Lista');
  }

  // Desafio 2: feedback em tempo real do limite mínimo
  const descricaoValida = descricao.trim().length >= 10;
  const descricaoDigitada = descricao.trim().length > 0;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Tarefa</Text>

      <Text style={styles.label}>Disciplina</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: Desenvolvimento Mobile"
        value={disciplina}
        onChangeText={setDisciplina}
      />

      <Text style={styles.label}>Descrição da tarefa</Text>
      <TextInput
        style={[
          styles.input,
          styles.areaTexto,
          descricaoDigitada && !descricaoValida && styles.inputErro,
        ]}
        placeholder="Ex.: Finalizar tela de login (mínimo 10 caracteres)"
        value={descricao}
        onChangeText={setDescricao}
        multiline
      />
      {/* Desafio 2: contador de caracteres e mensagem de orientação */}
      <Text style={[
        styles.contador,
        descricaoDigitada && !descricaoValida ? styles.contadorErro : styles.contadorOk,
      ]}>
        {descricao.trim().length}/10 caracteres mínimos
      </Text>

      <Text style={styles.label}>Data prevista</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: 10/06/2026"
        value={data}
        onChangeText={setData}
      />

      <TouchableOpacity style={styles.botao} onPress={salvarTarefa}>
        <Text style={styles.textoBotao}>Salvar tarefa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F7FA',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1565C0',
    textAlign: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 4,
    fontSize: 16,
  },
  inputErro: {
    borderColor: '#C62828',
  },
  areaTexto: {
    height: 90,
    textAlignVertical: 'top',
  },
  contador: {
    fontSize: 12,
    marginBottom: 12,
    textAlign: 'right',
  },
  contadorErro: {
    color: '#C62828',
  },
  contadorOk: {
    color: '#2E7D32',
  },
  botao: {
    backgroundColor: '#1565C0',
    padding: 14,
    borderRadius: 8,
    marginTop: 8,
  },
  textoBotao: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
