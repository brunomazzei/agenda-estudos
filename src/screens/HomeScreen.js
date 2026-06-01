import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// Desafio 6: recebe tarefas para exibir contador na tela inicial
export default function HomeScreen({ navigation, tarefas }) {
  const concluidas = tarefas.filter((t) => t.concluida).length;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Agenda de Estudos</Text>
      <Text style={styles.texto}>
        Aplicativo simples para cadastrar tarefas de estudo e acompanhar as atividades planejadas.
      </Text>

      {/* Desafio 6: contador de tarefas */}
      <View style={styles.contadorBox}>
        <Text style={styles.contadorNumero}>{tarefas.length}</Text>
        <Text style={styles.contadorLabel}>
          {tarefas.length === 1 ? 'tarefa cadastrada' : 'tarefas cadastradas'}
        </Text>
        {tarefas.length > 0 && (
          <Text style={styles.contadorConcluidas}>
            {concluidas} concluída{concluidas !== 1 ? 's' : ''}
          </Text>
        )}
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.textoBotao}>Cadastrar nova tarefa</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, styles.botaoSecundario]}
        onPress={() => navigation.navigate('Lista')}
      >
        <Text style={styles.textoBotao}>Ver tarefas cadastradas</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#F5F7FA',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1565C0',
    textAlign: 'center',
  },
  texto: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
    color: '#333',
  },
  contadorBox: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#90CAF9',
  },
  contadorNumero: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#1565C0',
  },
  contadorLabel: {
    fontSize: 16,
    color: '#1565C0',
    marginTop: 4,
  },
  contadorConcluidas: {
    fontSize: 14,
    color: '#2E7D32',
    marginTop: 4,
    fontWeight: 'bold',
  },
  botao: {
    backgroundColor: '#1565C0',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  botaoSecundario: {
    backgroundColor: '#2E7D32',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});
