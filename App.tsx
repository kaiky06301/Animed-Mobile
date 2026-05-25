import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { AnimedProvider } from './src/state/AnimedContext';
import { cores } from './src/theme/cores';
import HomeScreen from './src/screens/HomeScreen';
import CadastroPetScreen from './src/screens/CadastroPetScreen';
import CuidadosScreen from './src/screens/CuidadosScreen';
import RecompensasScreen from './src/screens/RecompensasScreen';
import HistoricoScreen from './src/screens/HistoricoScreen';
import PerfilScreen from './src/screens/PerfilScreen';
import PlanosScreen from './src/screens/PlanosScreen';
import ComunidadeScreen from './src/screens/ComunidadeScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const tema = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: cores.fundo,
    card: cores.card,
    text: cores.texto,
    border: cores.borda,
    primary: cores.primaria,
  },
};

const ICONES: Record<string, any> = {
  Home: 'home',
  Cuidados: 'medkit',
  Comunidade: 'people',
  Recompensas: 'gift',
  Perfil: 'person',
};

const headerCfg = {
  headerStyle: { backgroundColor: cores.card },
  headerTitleStyle: { color: cores.texto },
  headerTintColor: cores.texto,
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...headerCfg,
        tabBarStyle: { backgroundColor: cores.card, borderTopColor: cores.borda, height: 60, paddingBottom: 8, paddingTop: 6 },
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: cores.textoSec,
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={ICONES[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Animed' }} />
      <Tab.Screen name="Cuidados" component={CuidadosScreen} />
      <Tab.Screen name="Comunidade" component={ComunidadeScreen} />
      <Tab.Screen name="Recompensas" component={RecompensasScreen} />
      <Tab.Screen name="Perfil" component={PerfilScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AnimedProvider>
        <NavigationContainer theme={tema}>
          <Stack.Navigator screenOptions={headerCfg}>
            <Stack.Screen name="Principal" component={Tabs} options={{ headerShown: false }} />
            <Stack.Screen name="CadastroPet" component={CadastroPetScreen} options={{ title: 'Cadastrar Pet' }} />
            <Stack.Screen name="Planos" component={PlanosScreen} options={{ title: 'Planos' }} />
            <Stack.Screen name="Historico" component={HistoricoScreen} options={{ title: 'Histórico' }} />
          </Stack.Navigator>
          <StatusBar style="light" />
        </NavigationContainer>
      </AnimedProvider>
    </SafeAreaProvider>
  );
}
