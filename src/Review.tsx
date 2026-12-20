import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Stepper } from './controls';
import { dateLabel, type Request, type Slot, type Table } from './domain/availability';
import { menu, money } from './domain/menu';
import {
  canPreOrder, makeOrder, maxQuantity, startTime, subtotal, total, type PreOrder, type Quantities,
} from './domain/orders';
import { Action, Back, Heading, Notice, Page, ui } from './ui';

export function VisitSummary({ request, table }: { request: Request; table: Table }) {
  return (
    <View style={ui.group}>
      <Text style={ui.section}>{dateLabel(request.date)} · {request.time}</Text>
      <Text style={ui.label}>Table {table.number} · {request.guests} {request.guests === 1 ? 'guest' : 'guests'}</Text>
      <Text style={ui.body}>{request.customer.name} · {request.customer.phone}</Text>
    </View>
  );
}

export function OrderSummary({ order, slot }: { order?: PreOrder; slot: Slot }) {
  return (
    <View style={ui.group}>
      {order ? order.items.map(line => (
        <View key={line.item.id} style={ui.spread}>
          <Text style={ui.body}>{line.quantity} × {line.item.name}</Text>
          <Text style={ui.price}>{money(subtotal(line))}</Text>
        </View>
      )) : <Text style={ui.body}>Table only · No food selected</Text>}
      <View style={ui.divider} />
      <View style={ui.spread}>
        <Text style={ui.label}>Total</Text>
        <Text style={ui.section}>{money(order ? total(order) : 0)}</Text>
      </View>
      {order && <Text style={ui.body}>Kitchen starts at {startTime(order, slot)} · Tashkent</Text>}
    </View>
  );
}

type ReviewProps = {
  request: Request;
  table: Table;
  quantities: Quantities;
  change: (counts: Quantities) => void;
  back: () => void;
  confirm: () => void;
  saving: boolean;
  error: string;
};

export function Review({ request, table, quantities, change, back, confirm, saving, error }: ReviewProps) {
  const [expanded, setExpanded] = useState(false);
  const featured = menu.filter(item => item.id === 'plov' || item.id === 'achichuk' || quantities[item.id] > 0);
  const visible = expanded ? menu : featured;
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(timer);
  }, []);
  const open = canPreOrder(request, Math.max(now, Date.now()));
  const order = makeOrder(quantities);
  const blocked = !open && !!order;
  return (
    <Page>
      {!saving && <Back label="Change details" onPress={back} />}
      <Heading>Pre-order</Heading>
      <View style={ui.panel}>
        <Text style={ui.eyebrow}>TABLE AVAILABLE</Text>
        <VisitSummary request={request} table={table} />
      </View>
      {open ? (
        <View pointerEvents={saving ? 'none' : 'auto'} style={ui.group}>
          <Text style={ui.body}>Add dishes or book just the table.</Text>
          {visible.map(item => (
            <View key={item.id} style={[ui.panel, ui.spread, { padding: 12 }]}>
              <View style={{ gap: 4 }}>
                <Text style={ui.label}>{item.name}</Text>
                <Text style={ui.price}>{money(item.priceUZS)}</Text>
              </View>
              <Stepper label={item.name} value={quantities[item.id] ?? 0} min={0} max={maxQuantity}
                onChange={n => change({ ...quantities, [item.id]: n })} />
            </View>
          ))}
          {featured.length < menu.length && (
            <Pressable accessibilityRole="button" accessibilityState={{ expanded }}
              style={ui.back} onPress={() => setExpanded(!expanded)}>
              <Text style={ui.link}>{expanded ? 'Show fewer dishes' : 'Show all dishes'}</Text>
            </Pressable>
          )}
        </View>
      ) : (
        <>
          <Notice>Less than two hours remain. You can still book a table without food or choose a later time.</Notice>
          {order && <Action title="Remove all dishes" secondary disabled={saving} onPress={() => change({})} />}
        </>
      )}
      <View style={ui.panel}>
        <OrderSummary order={order} slot={request} />
      </View>
      {!!error && <Notice>{error}</Notice>}
      <Action title={saving ? 'Saving…' : 'Confirm booking'} disabled={blocked || saving} onPress={confirm} />
    </Page>
  );
}
