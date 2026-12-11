import { StyleSheet } from 'react-native';

export default function criarEstilosLogin(cores) {
  return StyleSheet.create({
    tela: {
      flex: 1,
      backgroundColor: cores.fundo,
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
      color: cores.primaria,
      textAlign: 'center',
    },
    subtitulo: {
      fontSize: 15,
      color: cores.textoSecundario,
      textAlign: 'center',
      marginBottom: 16,
    },
    rotulo: {
      fontSize: 14,
      fontWeight: 'bold',
      color: cores.texto,
      marginTop: 16,
      marginBottom: 6,
    },
    campo: {
      backgroundColor: cores.card,
      borderWidth: 1,
      borderColor: cores.borda,
      color: cores.texto,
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
      color: cores.primaria,
      fontWeight: 'bold',
    },
    erro: {
      color: '#EF4444',
      marginTop: 12,
    },
    botao: {
      backgroundColor: cores.primaria,
      borderRadius: 10,
      paddingVertical: 14,
      alignItems: 'center',
      marginTop: 24,
    },
    botaoPressionado: {
      opacity: 0.85,
    },
    textoBotao: {
      color: cores.escuro ? '#0F172A' : '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
  });
}