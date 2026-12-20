import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { cancel, canCancel } from '../../src/domain/bookings';
import { LoadingHistory, store, useHistory } from '../../src/history';
import { OrderSummary, VisitSummary } from '../../src/Review';
import { Action, Heading, Notice, Page, ui } from '../../src/ui';

export default function Bookings() {
  const { state, history, saving } = useHistory();
  const [pending, setPending] = useState('');
  const [error, setError] = useState('');

  async function cancelVisit(id: string) {
    setError('');
    const result = await store.save(current => cancel(current, id, Date.now()));
    if (result.kind === 'invalid') setError(result.message);
    else setPending('');
  }

  if (state !== 'ready') return <LoadingHistory />;
  return (
    <Page tab>
      <Heading>My Bookings</Heading>
      {history.bookings.length === 0 && (
        <Text style={ui.body}>No reservations on this device yet. Book your first visit below.</Text>
      )}
      {history.bookings.map(booking => (
        <View style={ui.panel} key={booking.id}>
          <View style={ui.spread}>
            <Text style={ui.eyebrow}>{booking.id}</Text>
            <Text style={ui.label}>{booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}</Text>
          </View>
          <VisitSummary request={booking} table={booking.table} />
          <View style={ui.divider} />
          <OrderSummary order={booking.preOrder} slot={booking} />
          {pending === booking.id ? (
            <>
              <Text style={ui.label}>Release this table and cancel any dishes?</Text>
              {!!error && <Notice>{error}</Notice>}
              <Action title="Keep booking" disabled={saving} onPress={() => setPending('')} />
              <Action title="Yes, cancel booking" secondary disabled={saving} onPress={() => cancelVisit(booking.id)} />
            </>
          ) : canCancel(booking, Date.now()) && (
            <Action title="Cancel booking" secondary disabled={saving} onPress={() => {
              setPending(booking.id);
              setError('');
            }} />
          )}
        </View>
      ))}
      <Action title="Book a table" disabled={saving} onPress={() => router.push('/book')} />
    </Page>
  );
}
