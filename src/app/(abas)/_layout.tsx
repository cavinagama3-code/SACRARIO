import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { cores, fonteSerifa } from '@/tema/noite';

/** As quatro áreas do alpha (Oratório, Rezar, Plano, Configurações). Abas só com texto, sem ícones, por enquanto. */
export default function LayoutAbas() {
  return (
    <Tabs
      backBehavior="history"
      screenOptions={{
        headerStyle: { backgroundColor: cores.nicho },
        headerTintColor: cores.ouro,
        headerTitleStyle: { color: cores.marfim, fontFamily: fonteSerifa },
        tabBarStyle: {
          backgroundColor: cores.nicho,
          borderTopColor: 'rgba(217, 180, 90, 0.35)',
          minHeight: 60,
        },
        tabBarActiveTintColor: cores.ouro,
        tabBarInactiveTintColor: cores.marfimSuave,
        tabBarIconStyle: { display: 'none' },
        tabBarLabelStyle: { fontSize: 13, fontWeight: '600' },
        tabBarItemStyle: { justifyContent: 'center', paddingHorizontal: 2 },
        sceneStyle: { backgroundColor: cores.parede },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Oratório', headerShown: false }} />
      <Tabs.Screen name="oracao" options={{ title: 'Rezar' }} />
      <Tabs.Screen name="plano" options={{ title: 'Plano', headerTitle: 'Plano do dia' }} />
      <Tabs.Screen
        name="configuracoes"
        options={{
          title: 'Configurações',
          // "Configurações" é o rótulo mais longo: encolhe para caber em telas estreitas e com fonte grande.
          tabBarLabel: ({ color }) => (
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              style={{ color, fontSize: 12, fontWeight: '600' }}
            >
              Configurações
            </Text>
          ),
        }}
      />
    </Tabs>
  );
}
