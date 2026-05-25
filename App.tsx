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
  Recompensas: 'gift',
  Historico: 'list',
  Perfil: 'person',
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: cores.card },
        headerTitleStyle: { color: cores.texto },
        headerTintColor: cores.texto,
        tabBarStyle: { backgroundColor: cores.card, borderTopColor: cores.borda },
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: cores.textoSec,
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={ICONES[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Animed' }} />
      <Tab.Screen name="Cuidados" component={CuidadosScreen} />
      <Tab.Screen name="Recompensas" component={RecompensasScreen} />
      <Tab.Screen name="Historico" component={HistoricoScreen} options={{ title: 'Histórico' }} />
      <Tab.Screen name="Perfil" component={PerfilScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AnimedProvider>
        <NavigationContainer theme={tema}>
          <Stack.Navigator>
            <Stack.Screen name="Principal" component={Tabs} options={{ headerShown: false }} />
            <Stack.Screen
              name="CadastroPet"
              component={CadastroPetScreen}
              options={{
                title: 'Cadastrar Pet',
                headerStyle: { backgroundColor: cores.card },
                headerTintColor: cores.texto,
              }}
            />
          </Stack.Navigator>
          <StatusBar style="light" />
        </NavigationContainer>
      </AnimedProvider>
    </SafeAreaProvider>
  );
}
