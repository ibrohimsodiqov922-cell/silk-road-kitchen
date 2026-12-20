import { router } from 'expo-router';
import { useState } from 'react';
import { Choice } from '../../src/controls';
import { Image, Pressable, Text, View } from 'react-native';
import { art } from '../../src/art';
import { categories, menu, money } from '../../src/domain/menu';
import { Action, Heading, Page, ui } from '../../src/ui';

export default function Menu() {
  const [filter, setFilter] = useState('All');
  const visible = categories.filter(category => filter === 'All' || category === filter);
  return (
    <Page tab>
      <Heading>Menu</Heading>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {['All', ...categories].map(category => (
          <Choice key={category} text={category === 'Main dishes' ? 'Mains' : category}
            selected={filter === category} onPress={() => setFilter(category)} />
        ))}
      </View>
      {visible.map(category => (
        <View key={category} style={ui.group}>
          <Text accessibilityRole="header" style={ui.section}>{category}</Text>
          {menu.filter(item => item.category === category).map(dish => (
            <Pressable key={dish.id} accessibilityRole="button"
              accessibilityLabel={dish.name + ', ' + money(dish.priceUZS)}
              style={({ pressed }) => [ui.panel, ui.row, pressed && ui.faded]}
              onPress={() => router.push({ pathname: '/dish', params: { id: dish.id } })}>
              <Image source={art[dish.id]} style={{ width: 74, height: 74, borderRadius: 14 }} />
              <View style={ui.grow}>
                <Text style={ui.label}>{dish.name}</Text>
                <Text style={ui.price}>{money(dish.priceUZS)}</Text>
              </View>
              <Text style={ui.link}>›</Text>
            </Pressable>
          ))}
        </View>
      ))}
      <Action title="Book a table" onPress={() => router.push('/book')} />
    </Page>
  );
}
