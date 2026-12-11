import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from '../contextos/AuthContext';
import { TemaProvider, useTema } from '../contextos/TemaContext';

function Rotas() {
  const { logado, carregando } = useAuth();
  const { temaEscuro, cores } = useTema();

  if (carregando) {
    return (
      <View style={[styles.carregando, { backgroundColor: cores.fundo }]}>
        <ActivityIndicator size="large" color={cores.primaria} />
      </View>
    );
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={logado}>
          <Stack.Screen
            name="index"
            options={{ animation: 'none', title: 'Tarefas' }}
          />
          <Stack.Screen name="perfil" options={{ animation: 'none' }} />
          <Stack.Screen
            name="tarefa/[id]"
            options={{
              headerShown: true,
              title: 'Detalhes da Tarefa',
              headerBackTitle: 'Tarefas',
              headerTintColor: cores.primaria,
              headerTransparent: false,
              headerStyle: { backgroundColor: cores.card },
            }}
          />
        </Stack.Protected>

        <Stack.Protected guard={!logado}>
          <Stack.Screen name="login" />
        </Stack.Protected>
      </Stack>
      <StatusBar style={temaEscuro ? 'light' : 'dark'} />
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <TemaProvider>
          <Rotas />
        </TemaProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});