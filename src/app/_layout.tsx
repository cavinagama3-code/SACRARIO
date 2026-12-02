import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { OracaoProvider } from '@/oracao/OracaoContext';
import { PreferenciasProvider } from '@/preferencias/PreferenciasContext';
import { cores, fonteSerifa } from '@/tema/noite';

/**
 * Navegação raiz.
 * - (abas): Oratório, Rezar, Plano e Configurações.
 * - rezando/[id] (terço passo a passo), devocao/[id] e liturgia: telas empilhadas por cima
 *   das abas, sem barra de abas, como pede o "modo oração" da especificação.
 */
export default function LayoutRaiz() {
  return (
    <PreferenciasProvider>
      <OracaoProvider>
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
          <Stack.Screen name="rezando/[id]" options={{ title: 'Rezar' }} />
          <Stack.Screen name="devocao/[id]" options={{ title: 'Rezar' }} />
          <Stack.Screen name="liturgia" options={{ title: 'Liturgia do dia' }} />
        </Stack>
      </OracaoProvider>
    </PreferenciasProvider>
  );
}
