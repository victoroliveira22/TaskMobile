import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useTema } from '../contextos/TemaContext';

const CORES_POR_PRIORIDADE = {
  alta: '#EF4444',
  media: '#F59E0B',
  baixa: '#10B981',
};

function normalizarTexto(valor) {
  return String(valor || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export default function Cartaotarefa({
  tarefa,
  prioridades = [],
  usuarios = [],
  projetos = [],
  onPress,
}) {
  const router = useRouter();
  const { cores } = useTema();

  const temIdPrioridade =
    tarefa.idprioridade !== undefined &&
    tarefa.idprioridade !== null &&
    tarefa.idprioridade !== '';

  const prioridadeTextoTarefa = normalizarTexto(tarefa.prioridade);

  const prioridadeObj = prioridades.find((p) => {
    if (temIdPrioridade && p.id != null) {
      return String(p.id) === String(tarefa.idprioridade);
    }
    if (prioridadeTextoTarefa) {
      const nomeItem = normalizarTexto(p.nome || p.titulo || p.prioridade);
      return nomeItem !== '' && nomeItem === prioridadeTextoTarefa;
    }
    return false;
  });

  const nomePrioridade =
    prioridadeObj?.nome ||
    prioridadeObj?.titulo ||
    tarefa.prioridade ||
    'Sem prioridade';

  const chaveCor = normalizarTexto(nomePrioridade);
  const corCard = CORES_POR_PRIORIDADE[chaveCor] || cores.textoSecundario;

  const usuarioObj =
    tarefa.usuario_id != null
      ? usuarios.find((u) => String(u.id) === String(tarefa.usuario_id))
      : null;

  const nomeCriador =
    usuarioObj?.nome || tarefa.usuario?.nome || tarefa.criador || null;

  const projetoObj =
    tarefa.projeto_id != null
      ? projetos.find((proj) => String(proj.id) === String(tarefa.projeto_id))
      : null;

  const nomeProjeto =
    projetoObj?.nome || projetoObj?.titulo || tarefa.projeto?.nome || null;

  const tituloTarefa = tarefa.texto || tarefa.titulo || 'Tarefa sem título';
  const statusColuna = tarefa.coluna || tarefa.status || '';

  const abrirTarefa = () => {
    if (onPress) {
      onPress(tarefa);
      return;
    }
    if (tarefa?.id != null) {
      router.push(`/tarefa/${tarefa.id}`);
    }
  };

  return (
    <Pressable
      onPress={abrirTarefa}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: cores.card,
          borderColor: cores.borda,
          borderLeftColor: corCard,
        },
        pressed && styles.pressionado,
      ]}
    >
      <View style={styles.topo}>
        <View
          style={[
            styles.badge,
            {
              backgroundColor: `${corCard}22`,
              borderColor: corCard,
            },
          ]}
        >
          <View style={[styles.ponto, { backgroundColor: corCard }]} />
          <Text style={[styles.badgeTexto, { color: corCard }]}>
            {nomePrioridade}
          </Text>
        </View>

        {statusColuna ? (
          <Text style={[styles.coluna, { color: cores.textoSecundario }]}>
            {statusColuna}
          </Text>
        ) : null}
      </View>

      <Text style={[styles.titulo, { color: cores.texto }]}>{tituloTarefa}</Text>

      <View style={styles.rodape}>
        {nomeProjeto ? (
          <Text style={[styles.meta, { color: cores.textoSecundario }]}>
            Projeto: {nomeProjeto}
          </Text>
        ) : null}

        {nomeCriador ? (
          <Text style={[styles.meta, { color: cores.textoSecundario }]}>
            Por: {nomeCriador}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 5,
    borderWidth: 1,
    gap: 8,
  },
  pressionado: {
    opacity: 0.75,
  },
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    gap: 6,
  },
  ponto: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  badgeTexto: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  coluna: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  titulo: {
    fontSize: 16,
    fontWeight: '600',
  },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  meta: {
    fontSize: 12,
  },
});