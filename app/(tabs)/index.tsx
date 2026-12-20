import { router } from 'expo-router';
import { Image, Text, View } from 'react-native';
import { Action, Heading, Page, ui } from '../../src/ui';

export default function Home() {
  return (
    <Page tab>
      <Text style={ui.eyebrow}>TASHKENT  /  FAMILY DINING</Text>
      <Heading>Silk Road Kitchen</Heading>
      <View style={{ width: '100%', aspectRatio: 1.6 }}>
        <Image source={require('../../assets/courtyard.png')} accessibilityLabel="Illustrated restaurant courtyard"
          style={{ width: '100%', height: '100%', borderRadius: 24 }} />
      </View>
      <View style={ui.group}>
        <Text style={ui.section}>Daily 11:00–23:00</Text>
        <Text style={ui.body}>Join us for plov, handmade manti and fresh salads. Order at least two hours ahead so we can start cooking in time.</Text>
      </View>
      <Action title="Book a table" onPress={() => router.push('/book')} />
      <Action title="View menu" secondary onPress={() => router.navigate('/menu')} />
      <Text style={ui.body}>Class demo · Reservations stay on this device.</Text>
    </Page>
  );
}
