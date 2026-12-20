import { router } from 'expo-router';
import { Text } from 'react-native';
import { Action, Heading, Page, ui } from '../../src/ui';
export default function Bookings() {
  return (
    <Page tab>
      <Heading>My Bookings</Heading>
      <Text style={ui.body}>No reservations on this device yet.</Text>
      <Action title="Book a table" onPress={() => router.push('/book')} />
    </Page>
  );
}
