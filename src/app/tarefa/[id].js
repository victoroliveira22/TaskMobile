import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import api from '../../api';
import { useTema } from '../../contextos/TemaContext';

const CORES_PRIORIDADE = {
  alta: { borda: '#DC2626', fundo: '#FEE2E2', texto: '#991B1B' },
  media: { borda: '#D97706', fundo: '#FEF3C7', texto: '#92400E' },
  baixa: { borda: '#16A34A', fundo: '#DCFCE7', texto: '#166534' },
};

function normalizarTexto(valor) {
  return String(valor || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function obterCorPrioridade(prioridade) {
  const chave = normalizarTexto(prioridade);

  return (
    CORES_PRIORIDADE[chave] || {
      borda: '#64748B',
      fundo: '#F1F5F9',
      texto: '#334155',
    }
  );
}

function extrairLista(resposta, chave) {
  if (Array.isArray(resposta?.data)) return resposta.data;
  return resposta?.data?.[chave] || resposta?.data?.data || [];
}

export default function DetalheTarefa() {
  const { id } = useLocalSearchParams();
  const { cores } = useTema();

  const [tarefa, setTarefa] = useState(null);
  const [prioridades, setPrioridades] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarTudo() {
      try {
        const buscarTarefa = async () => {
          try {
            const resposta = await api.get(`/tarefas/${id}`);
            return resposta.data;
          } catch {
            const lista = await api.get('/tarefas');
            const tarefas = extrairLista(lista, 'tarefas');
            return tarefas.find((t) => String(t.id) === String(id)) || null;
          }
        };

        const [tarefaEncontrada, respPrioridades, respUsuarios, respProjetos] =
          await Promise.all([
            buscarTarefa(),
            api.get('/prioridades'),
            api.get('/usuarios'),
            api.get('/projetos'),
          ]);

        setTarefa(tarefaEncontrada);
        setPrioridades(extrairLista(respPrioridades, 'prioridades'));
        setUsuarios(extrairLista(respUsuarios, 'usuarios'));
        setProjetos(extrairLista(respProjetos, 'projetos'));
      } catch (erro) {
        console.error('Erro ao buscar detalhes da tarefa:', erro);
      } finally {
        setCarregando(false);
      }
    }

    if (id) carregarTudo();
  }, [id]);

  if (carregando) {
    return (
      <View style={[styles.centralizado, { backgroundColor: cores.fundo }]}>
        <ActivityIndicator size="large" color={cores.primaria} />
      </View>
    );
  }

  if (!tarefa) {
    return (
      <View style={[styles.centralizado, { backgroundColor: cores.fundo }]}>
        <Text style={[styles.vazio, { color: cores.textoSecundario }]}>
          Tarefa #{id} não encontrada.
        </Text>
      </View>
    );
  }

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
    null;

  const cor = obterCorPrioridade(nomePrioridade);

  const usuarioObj =
    tarefa.usuario_id != null
      ? usuarios.find((u) => String(u.id) === String(tarefa.usuario_id))
      : null;

  const nomeResponsavel =
    usuarioObj?.nome ||
    tarefa.usuario?.nome ||
    tarefa.responsavel ||
    tarefa.criador ||
    'Não atribuído';

  const projetoObj =
    tarefa.projeto_id != null
      ? projetos.find((proj) => String(proj.id) === String(tarefa.projeto_id))
      : null;

  const nomeProjeto =
    projetoObj?.nome ||
    projetoObj?.titulo ||
    tarefa.projeto?.nome ||
    'Sem projeto';

  const tituloTarefa = tarefa.texto || tarefa.titulo || 'Tarefa sem título';
  const statusColuna =
    tarefa.coluna ||
    tarefa.status ||
    (tarefa.concluida ? 'CONCLUÍDO' : 'PENDENTE');

  return (
    <View style={[styles.tela, { backgroundColor: cores.fundo }]}>
      <View
        style={[
          styles.cartao,
          { backgroundColor: cores.card, borderColor: cores.borda },
        ]}
      >
        <View style={styles.badges}>
          <View
            style={[styles.badgeStatus, { backgroundColor: cores.avatarBg }]}
          >
            <Text style={[styles.textoStatus, { color: cores.avatarTexto }]}>
              {statusColuna}
            </Text>
          </View>

          {nomePrioridade ? (
            <View
              style={[styles.badgePrioridade, { backgroundColor: cor.fundo }]}
            >
              <Text style={[styles.textoPrioridade, { color: cor.texto }]}>
                Prioridade {nomePrioridade}
              </Text>
            </View>
          ) : null}
        </View>

        <Text style={[styles.titulo, { color: cores.texto }]}>
          {tituloTarefa}
        </Text>

        {tarefa.descricao ? (
          <Text style={[styles.descricao, { color: cores.textoSecundario }]}>
            {tarefa.descricao}
          </Text>
        ) : null}

        <View style={[styles.divisor, { backgroundColor: cores.borda }]} />

        <View style={styles.secaoInfo}>
          <View style={styles.linhaInfo}>
            <Text style={[styles.rotulo, { color: cores.textoSecundario }]}>
              Projeto
            </Text>
            <Text style={[styles.valor, { color: cores.texto }]}>
              {nomeProjeto}
            </Text>
          </View>

          <View style={styles.linhaInfo}>
            <Text style={[styles.rotulo, { color: cores.textoSecundario }]}>
              Responsável
            </Text>
            <Text style={[styles.valor, { color: cores.texto }]}>
              {nomeResponsavel}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 20,
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartao: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    gap: 14,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badgeStatus: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  textoStatus: {
    fontWeight: '700',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  badgePrioridade: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  textoPrioridade: {
    fontWeight: '700',
    fontSize: 12,
    textTransform: 'capitalize',
  },
  titulo: {
    fontSize: 22,
    fontWeight: '700',
  },
  descricao: {
    fontSize: 16,
    lineHeight: 24,
  },
  divisor: {
    height: 1,
    marginVertical: 4,
  },
  secaoInfo: {
    gap: 10,
  },
  linhaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rotulo: {
    fontSize: 14,
    fontWeight: '600',
  },
  valor: {
    fontSize: 14,
    fontWeight: '700',
  },
  vazio: {
    fontSize: 16,
  },
});