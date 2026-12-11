import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import api from '../api';
import { useAuth } from '../contextos/AuthContext';
import { useTema } from '../contextos/TemaContext';
import Cartaotarefa from './cartaotarefa';

export default function MinhasTarefas() {
  const router = useRouter();
  const { logado, carregando: carregandoAuth } = useAuth();
  const { cores } = useTema();

  const [tarefas, setTarefas] = useState([]);
  const [prioridades, setPrioridades] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState('');

  const extrairLista = (resposta, chave) => {
    if (Array.isArray(resposta?.data)) return resposta.data;
    return resposta?.data?.[chave] || resposta?.data?.data || [];
  };

  const carregarTudo = useCallback(async (silencioso = false) => {
    try {
      if (!silencioso) setCarregando(true);
      setErro('');

      const [respTarefas, respPrioridades, respUsuarios, respProjetos] =
        await Promise.all([
          api.get('/tarefas'),
          api.get('/prioridades'),
          api.get('/usuarios'),
          api.get('/projetos'),
        ]);

      setTarefas(extrairLista(respTarefas, 'tarefas'));
      setPrioridades(extrairLista(respPrioridades, 'prioridades'));
      setUsuarios(extrairLista(respUsuarios, 'usuarios'));
      setProjetos(extrairLista(respProjetos, 'projetos'));
    } catch (e) {
      console.error('Erro ao buscar dados do backend:', e);
      setErro('Não foi possível carregar os dados do servidor.');
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  useEffect(() => {
    if (carregandoAuth) return;

    if (logado) {
      carregarTudo();
    } else {
      setCarregando(false);
    }
  }, [carregandoAuth, logado, carregarTudo]);

  const onRefresh = () => {
    setAtualizando(true);
    carregarTudo(true);
  };

  if (carregando) {
    return (
      <SafeAreaView
        style={[styles.centralizado, { backgroundColor: cores.fundo }]}
      >
        <ActivityIndicator size="large" color={cores.primaria} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.tela, { backgroundColor: cores.fundo }]}>
      <View
        style={[
          styles.cabecalho,
          { backgroundColor: cores.card, borderBottomColor: cores.borda },
        ]}
      >
        <Text style={[styles.tituloTela, { color: cores.texto }]}>
          Tarefas
        </Text>
      </View>

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      <FlatList
        data={tarefas}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        refreshControl={
          <RefreshControl
            refreshing={atualizando}
            onRefresh={onRefresh}
            tintColor={cores.primaria}
          />
        }
        renderItem={({ item }) => (
          <Cartaotarefa
            tarefa={item}
            prioridades={prioridades}
            usuarios={usuarios}
            projetos={projetos}
          />
        )}
        ListEmptyComponent={
          <Text style={[styles.vazio, { color: cores.textoSecundario }]}>
            Nenhuma tarefa encontrada.
          </Text>
        }
      />

      <View
        style={[
          styles.barraInferior,
          { backgroundColor: cores.card, borderTopColor: cores.borda },
        ]}
      >
        <Pressable
          style={[styles.aba, { backgroundColor: cores.abaAtivaBg }]}
        >
          <Text style={[styles.textoAba, { color: cores.primaria }]}>
            Tarefas
          </Text>
        </Pressable>

        <Pressable onPress={() => router.replace('/perfil')} style={styles.aba}>
          <Text style={[styles.textoAba, { color: cores.textoSecundario }]}>
            Perfil
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cabecalho: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  tituloTela: {
    fontSize: 22,
    fontWeight: '800',
  },
  lista: {
    padding: 16,
    gap: 12,
  },
  erro: {
    color: '#DC2626',
    textAlign: 'center',
    marginTop: 12,
  },
  vazio: {
    textAlign: 'center',
    marginTop: 32,
  },
  barraInferior: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  aba: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
  },
  textoAba: {
    fontSize: 14,
    fontWeight: '700',
  },
});