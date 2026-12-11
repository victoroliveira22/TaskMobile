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
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B5E9A',
    marginBottom: 8,
  },
  saudacao: {
    fontSize: 18,
    color: '#1E293B',
    marginBottom: 4,
  },
  info: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 24,
  },
  botaoSair: {
    backgroundColor: '#B91C1C',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  botaoSairPressionado: {
    backgroundColor: '#991B1B',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});