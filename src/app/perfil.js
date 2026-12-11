import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contextos/AuthContext';
import { useTema } from '../contextos/TemaContext';

export default function Perfil() {
  const { usuario, logout } = useAuth();
  const { temaEscuro, alternarTema, cores } = useTema();
  const router = useRouter();

  const nome = usuario?.nome || 'Usuário';
  const email = usuario?.email || 'E-mail não disponível';
  const inicial = nome.charAt(0).toUpperCase();

  return (
    <SafeAreaView style={[styles.tela, { backgroundColor: cores.fundo }]}>
      <View
        style={[
          styles.cabecalho,
          { backgroundColor: cores.card, borderBottomColor: cores.borda },
        ]}
      >
        <Text style={[styles.tituloTela, { color: cores.texto }]}>Perfil</Text>
      </View>

      <View style={styles.conteudo}>
        <View style={styles.blocoSuperior}>
          <View
            style={[
              styles.cartaoUsuario,
              { backgroundColor: cores.card, borderColor: cores.borda },
            ]}
          >
            <View style={[styles.avatar, { backgroundColor: cores.avatarBg }]}>
              <Text style={[styles.textoAvatar, { color: cores.avatarTexto }]}>
                {inicial}
              </Text>
            </View>
            <Text style={[styles.nome, { color: cores.texto }]}>{nome}</Text>
            <Text style={[styles.email, { color: cores.textoSecundario }]}>
              {email}
            </Text>
          </View>

          <Pressable
            onPress={alternarTema}
            style={({ pressed }) => [
              styles.botaoTema,
              { backgroundColor: cores.card, borderColor: cores.borda },
              pressed && styles.pressionado,
            ]}
          >
            <Text style={[styles.textoBotaoTema, { color: cores.texto }]}>
              {temaEscuro ? 'Mudar para Tema Claro' : 'Mudar para Tema Escuro'}
            </Text>
          </Pressable>
        </View>

        <Pressable
          onPress={logout}
          style={({ pressed }) => [
            styles.botaoSair,
            pressed && styles.pressionado,
          ]}
        >
          <Text style={styles.textoBotaoSair}>Sair da conta</Text>
        </Pressable>
      </View>

      <View
        style={[
          styles.barraInferior,
          { backgroundColor: cores.card, borderTopColor: cores.borda },
        ]}
      >
        <Pressable onPress={() => router.replace('/')} style={styles.aba}>
          <Text style={[styles.textoAba, { color: cores.textoSecundario }]}>
            Tarefas
          </Text>
        </Pressable>

        <Pressable
          style={[styles.aba, { backgroundColor: cores.abaAtivaBg }]}
        >
          <Text style={[styles.textoAba, { color: cores.primaria }]}>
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
  cabecalho: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  tituloTela: {
    fontSize: 22,
    fontWeight: '800',
  },
  conteudo: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  blocoSuperior: {
    gap: 14,
  },
  cartaoUsuario: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    gap: 6,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  textoAvatar: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  nome: {
    fontSize: 20,
    fontWeight: '700',
  },
  email: {
    fontSize: 15,
  },
  botaoTema: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  textoBotaoTema: {
    fontWeight: '700',
    fontSize: 15,
  },
  botaoSair: {
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  pressionado: {
    opacity: 0.85,
  },
  textoBotaoSair: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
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