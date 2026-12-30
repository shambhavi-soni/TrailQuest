import { useFonts } from '@expo-google-fonts/eb-garamond';
import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';

export default function TabLayout() {
  const [fontsLoaded] = useFonts({
    EBGaramond: require('@expo-google-fonts/eb-garamond').EBGaramond_400Regular,
    EBGaramondMedium: require('@expo-google-fonts/eb-garamond').EBGaramond_500Medium,
    EBGaramondSemiBold: require('@expo-google-fonts/eb-garamond').EBGaramond_600SemiBold,
    EBGaramondBold: require('@expo-google-fonts/eb-garamond').EBGaramond_700Bold,
    EBGaramondItalic: require('@expo-google-fonts/eb-garamond').EBGaramond_400Regular_Italic,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#D6B46A',
        tabBarInactiveTintColor: '#A3A18F',
        tabBarStyle: {
          backgroundColor: '#1F302C',
          borderTopColor: '#526052',
          height: 68,
          paddingTop: 8,
          paddingBottom: 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'World',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'sparkles',
                android: 'auto_awesome',
                web: 'auto_awesome',
              }}
              tintColor={color}
              size={23}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="quests"
        options={{
          title: 'Quests',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'scroll',
                android: 'article',
                web: 'article',
              }}
              tintColor={color}
              size={23}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="characters"
        options={{
          title: 'Character',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'person.crop.circle',
                android: 'account_circle',
                web: 'account_circle',
              }}
              tintColor={color}
              size={23}
            />
          ),
        }}
      />
    </Tabs>
  );
}