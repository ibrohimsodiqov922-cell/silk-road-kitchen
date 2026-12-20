import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Choice, Stepper } from './controls';
import { dates, dateLabel, times, visitTime, type Request, type Slot } from './domain/availability';
import { Action, Back, colors, Heading, Notice, Page, ui } from './ui';

type FormProps = {
  request: Request;
  change: (request: Request) => void;
  check: () => void;
  back: () => void;
  error: string;
};

export function VisitForm({ request, change, check, back, error }: FormProps) {
  const now = Date.now();
  const { date, time, guests, customer } = request;

  function selectDate(next: string) {
    const first = times.find(t => visitTime({ date: next, time: t }) > now);
    const expired = visitTime({ date: next, time }) <= now;
    change({ ...request, date: next, time: expired && first ? first : time });
  }

  return (
    <Page>
      <Back onPress={back} />
      <Heading>Book a table</Heading>
      <Text style={ui.label}>{dateLabel(date)} {date.slice(0, 4)} · Tashkent</Text>
      <View style={styles.dates}>
        {dates(now).map(d => (
          <Choice variant="date" key={d} text={dateLabel(d)} selected={d === date}
            disabled={visitTime({ date: d, time: '21:00' }) <= now} onPress={() => selectDate(d)} />
        ))}
      </View>
      <Text style={ui.label}>Time · Two-hour sitting</Text>
      <View style={styles.times}>
        {times.map(t => (
          <Choice variant="time" key={t} text={t} selected={t === time} disabled={visitTime({ date, time: t }) <= now}
            onPress={() => change({ ...request, time: t })} />
        ))}
      </View>
      <View style={ui.spread}>
        <Text style={ui.label}>Guests</Text>
        <Stepper label="guests" value={guests} min={1} max={8} onChange={n => change({ ...request, guests: n })} />
      </View>
      <View style={ui.group}>
        <Text style={ui.label}>Name</Text>
        <TextInput accessibilityLabel="Name" style={styles.input} value={customer.name} autoCapitalize="words"
          maxLength={60} onChangeText={name => change({ ...request, customer: { ...customer, name } })} />
      </View>
      <View style={ui.group}>
        <Text style={ui.label}>Phone</Text>
        <TextInput accessibilityLabel="Phone" style={styles.input} keyboardType="phone-pad" maxLength={28}
          value={customer.phone} onChangeText={phone => change({ ...request, customer: { ...customer, phone } })} />
      </View>
      <Text style={ui.body}>Demo only · Pre-order 2+ hours ahead.</Text>
      {!!error && <Notice>{error}</Notice>}
      <Action title="Check availability" onPress={check} />
    </Page>
  );
}

export function NoTable({ slot, alternative, edit }: {
  slot: Slot; alternative?: Slot; edit: (alternative?: Slot) => void;
}) {
  return (
    <Page>
      <Back onPress={() => edit()} />
      <Heading>No free table</Heading>
      <Text style={ui.section}>{dateLabel(slot.date)} · {slot.time} · {slot.guests} {slot.guests === 1 ? 'guest' : 'guests'}</Text>
      <Text style={ui.body}>All tables large enough for your group are taken. Your booking has not been saved.</Text>
      {alternative ? (
        <View style={ui.panel}>
          <Text style={ui.label}>Next available time</Text>
          <Text style={ui.section}>{dateLabel(alternative.date)} · {alternative.time}</Text>
          <Action title={'Try ' + alternative.time} onPress={() => edit(alternative)} />
        </View>
      ) : <Notice>No later time is free in the next 14 days. Try an earlier visit.</Notice>}
      <Action title="Change details" secondary onPress={() => edit()} />
    </Page>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: colors.white, borderColor: colors.edge, borderWidth: 1,
    padding: 14, borderRadius: 14, fontSize: 18, color: colors.ink, minHeight: 54 },
  dates: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  times: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
