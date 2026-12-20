import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { BackHandler, Text, View } from 'react-native';
import { checkAvailability, initialRequest, type Availability, type Slot } from '../src/domain/availability';
import { reserve, type Booking } from '../src/domain/bookings';
import { initialQuantities } from '../src/domain/orders';
import { LoadingHistory, store, useHistory } from '../src/history';
import { OrderSummary, Review, VisitSummary } from '../src/Review';
import { NoTable, VisitForm } from '../src/VisitForm';
import { Action, Heading, Page, ui } from '../src/ui';

export default function Book() {
  const { dish } = useLocalSearchParams<{ dish?: string }>();
  const { state, history, saving } = useHistory();
  const [request, setRequest] = useState(() => initialRequest(Date.now()));
  const [quantities, setQuantities] = useState(() => initialQuantities(dish));
  const [quote, setQuote] = useState<Availability>();
  const [confirmed, setConfirmed] = useState<Booking>();
  const [error, setError] = useState('');
  const submitting = useRef(false);

  function edit(slot?: Slot) {
    if (slot) setRequest({ ...request, ...slot });
    setError('');
    setQuote(undefined);
  }

  useFocusEffect(useCallback(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (submitting.current && !confirmed) return true;
      if (confirmed || !quote || quote.kind === 'invalid') return false;
      setQuote(undefined);
      setError('');
      return true;
    });
    return () => sub.remove();
  }, [confirmed, quote]));

  async function submit() {
    if (submitting.current) return;
    submitting.current = true;
    setError('');
    const result = await store.save(current => reserve(current, request, quantities, Date.now()));
    if (result.kind === 'saved') {
      setConfirmed(result.booking);
      return;
    }
    submitting.current = false;
    if (result.kind === 'full') setQuote(result);
    else setError(result.message);
  }

  if (state !== 'ready') return <LoadingHistory />;
  if (confirmed) return (
    <Page>
      <Heading>Booking confirmed</Heading>
      <Text style={ui.eyebrow}>YOUR REFERENCE</Text>
      <Text style={ui.title}>{confirmed.id}</Text>
      <View style={ui.panel}>
        <VisitSummary request={confirmed} table={confirmed.table} />
        <View style={ui.divider} />
        <OrderSummary order={confirmed.preOrder} slot={confirmed} />
      </View>
      <Text style={ui.body}>Saved on this device for the class demo.</Text>
      <Action title="My Bookings" onPress={() => router.dismissTo('/bookings')} />
      <Action title="Home" secondary onPress={() => router.dismissTo('/')} />
    </Page>
  );
  if (quote?.kind === 'full') {
    return <NoTable slot={request} alternative={quote.alternative} edit={edit} />;
  }
  if (quote?.kind === 'available') {
    return <Review request={request} table={quote.table} quantities={quantities}
      change={value => { setQuantities(value); setError(''); }} back={() => edit()}
      confirm={submit} saving={saving} error={error} />;
  }
  return (
    <VisitForm request={request} change={value => { setRequest(value); setQuote(undefined); }}
      error={quote?.message ?? ''} check={() => setQuote(checkAvailability(request, history.bookings, Date.now()))}
      back={() => router.canGoBack() ? router.back() : router.replace('/')} />
  );
}
