import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../api';
import { useAuth } from '../contextos/AuthContext';
import styles from './tarefas.styles';

export default function Tarefas() {
  const { usuario, logout } = useAuth();
  const [total, setTotal] = useState(0);

  useEffect(() => {
    async function buscarTarefas() {
      try {
        const resposta = await api.get('/tarefas');
        const lista = resposta.data.tarefas || resposta.data || [];
        setTotal(lista.length);
      } catch (e) {
        console.log('Erro ao buscar tarefas:', e.message);
      }
    }

    buscarTarefas();
  }, []);

  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Minhas tarefas</Text>
        <Text style={styles.saudacao}>Olá, {usuario?.nome}!</Text>
        <Text style={styles.info}>Você tem {total} tarefa(s) na API.</Text>

        <Pressable
          onPress={logout}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botaoSair,
            pressed && styles.botaoSairPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Sair</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}