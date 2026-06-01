import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './src/screens/HomeScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import ListaScreen from './src/screens/ListaScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  const [tarefas, setTarefas] = useState([]);

  function adicionarTarefa(novaTarefa) {
    setTarefas([...tarefas, novaTarefa]);
  }

  // Desafio 7: alterna o status de concluída da tarefa pelo id
  function toggleConcluida(id) {
    setTarefas(tarefas.map((t) =>
      t.id === id ? { ...t, concluida: !t.concluida } : t
    ));
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1565C0' },
          headerTintColor: '#fff',
          tabBarActiveTintColor: '#1565C0',
          tabBarInactiveTintColor: '#777',
        }}
      >
        {/* Desafio 6: passa tarefas para HomeScreen exibir o contador */}
        <Tab.Screen
          name="Início"
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        >
          {(props) => <HomeScreen {...props} tarefas={tarefas} />}
        </Tab.Screen>

        <Tab.Screen
          name="Cadastro"
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="add-circle" size={size} color={color} />
            ),
          }}
        >
          {(props) => (
            <CadastroScreen {...props} adicionarTarefa={adicionarTarefa} />
          )}
        </Tab.Screen>

        <Tab.Screen
          name="Lista"
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="list" size={size} color={color} />
            ),
          }}
        >
          {(props) => (
            <ListaScreen {...props} tarefas={tarefas} toggleConcluida={toggleConcluida} />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
