import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  conteudo: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    width: 88,
    height: 88,
    alignSelf: 'center',
    marginBottom: 12,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1B5E9A',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 16,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 16,
    marginBottom: 6,
  },
  campo: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  linhaSenha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  campoSenha: {
    flex: 1,
  },
  botaoOlho: {
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  textoOlho: {
    color: '#1B5E9A',
    fontWeight: 'bold',
  },
  erro: {
    color: '#B91C1C',
    marginTop: 12,
  },
  botao: {
    backgroundColor: '#1B5E9A',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  botaoPressionado: {
    backgroundColor: '#164A7A',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});