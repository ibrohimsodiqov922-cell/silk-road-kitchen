import { router } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';
import { checkAvailability, initialRequest, type Availability, type Slot } from '../src/domain/availability';
import { NoTable, VisitForm } from '../src/VisitForm';
import { Back, Heading, Page, ui } from '../src/ui';

export default function Book() {
  const [request, setRequest] = useState(() => initialRequest(Date.now()));
  const [result, setResult] = useState<Availability>();
  function edit(slot?: Slot) {
    if (slot) setRequest({ ...request, ...slot });
    setResult(undefined);
  }
  if (result?.kind === 'full') return <NoTable slot={request} alternative={result.alternative} edit={edit} />;
  if (result?.kind === 'available') return (
    <Page>
      <Back onPress={() => edit()} />
      <Heading>Pre-order</Heading>
      <Text style={ui.label}>Table {result.table.number} available</Text>
    </Page>
  );
  return <VisitForm request={request} change={setRequest} error={result?.message ?? ''}
    check={() => setResult(checkAvailability(request, [], Date.now()))} back={() => router.back()} />;
}
