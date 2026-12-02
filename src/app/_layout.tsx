import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PreferenciasProvider } from '@/preferencias/PreferenciasContext';
import { cores, fonteSerifa } from '@/tema/noite';

/**
 * Navegação raiz.
 * - (abas): Oratório, Oração, Plano e Configurações.
 * - terco e liturgia: telas de oração empilhadas por cima das abas,
 *   sem barra de abas, como pede o "modo oração" da especificação.
 */
export default function LayoutRaiz() {
  return (
    <PreferenciasProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: cores.nicho },
          headerTintColor: cores.ouro,
          headerTitleStyle: { color: cores.marfim, fontFamily: fonteSerifa },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: cores.parede },
        }}
      >
        <Stack.Screen name="(abas)" options={{ headerShown: false, title: 'Oratório' }} />
        <Stack.Screen name="terco" options={{ title: 'Terço guiado' }} />
        <Stack.Screen name="liturgia" options={{ title: 'Liturgia do dia' }} />
      </Stack>
    </PreferenciasProvider>
  );
}
