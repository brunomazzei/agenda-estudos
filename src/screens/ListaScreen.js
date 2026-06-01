import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

// Desafio 7: recebe toggleConcluida para marcar tarefas como concluídas
export default function ListaScreen({ tarefas, toggleConcluida }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tarefas cadastradas</Text>

      {tarefas.length === 0 ? (
        <Text style={styles.vazio}>Nenhuma tarefa cadastrada até o momento.</Text>
      ) : (
        <FlatList
          data={tarefas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            // Desafio 7: card muda de visual quando a tarefa está concluída
            <View style={[styles.card, item.concluida && styles.cardConcluido]}>
              <View style={styles.cabecalho}>
                <Text
                  style={[styles.disciplina, item.concluida && styles.textoConcluido]}
                >
                  {item.disciplina}
                </Text>
                {/* Desafio 7: badge de status */}
                <View style={[styles.badge, item.concluida ? styles.badgeConcluido : styles.badgePendente]}>
                  <Text style={styles.badgeTexto}>
                    {item.concluida ? 'Concluída' : 'Pendente'}
                  </Text>
                </View>
              </View>

              <Text style={[styles.descricao, item.concluida && styles.textoConcluido]}>
                {item.descricao}
              </Text>
              <Text style={styles.data}>Data prevista: {item.data}</Text>

              {/* Desafio 7: botão para alternar status */}
              <TouchableOpacity
                style={[styles.botaoStatus, item.concluida && styles.botaoDesfazer]}
                onPress={() => toggleConcluida(item.id)}
              >
                <Text style={styles.botaoStatusTexto}>
                  {item.concluida ? 'Desfazer conclusão' : 'Marcar como concluída'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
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
  vazio: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    marginTop: 30,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#1565C0',
    elevation: 2,
  },
  // Desafio 7: estilo do card quando concluído
  cardConcluido: {
    backgroundColor: '#F1F8E9',
    borderLeftColor: '#2E7D32',
    opacity: 0.85,
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  disciplina: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565C0',
    flex: 1,
  },
  // Desafio 7: texto riscado para itens concluídos
  textoConcluido: {
    textDecorationLine: 'line-through',
    color: '#777',
  },
  descricao: {
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
  },
  data: {
    fontSize: 14,
    color: '#555',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    marginLeft: 8,
  },
  badgePendente: {
    backgroundColor: '#FFF3E0',
  },
  badgeConcluido: {
    backgroundColor: '#E8F5E9',
  },
  badgeTexto: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#555',
  },
  botaoStatus: {
    backgroundColor: '#1565C0',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  botaoDesfazer: {
    backgroundColor: '#757575',
  },
  botaoStatusTexto: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
});
