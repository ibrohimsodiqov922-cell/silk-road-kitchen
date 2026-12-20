import { router, useLocalSearchParams } from 'expo-router';
import { Image, Text, View } from 'react-native';
import { art } from '../src/art';
import { findDish, money } from '../src/domain/menu';
import { Action, Back, Heading, Page, ui } from '../src/ui';

export default function Dish() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const dish = findDish(id);
  function back() {
    if (router.canGoBack()) router.back();
    else router.replace('/menu');
  }
  if (!dish) return <Page><Back onPress={back} /><Heading>Dish unavailable</Heading></Page>;

  return (
    <Page>
      <Back onPress={back} />
      <Text style={ui.eyebrow}>DISH DETAILS</Text>
      <View style={{ width: '100%', aspectRatio: 1, maxWidth: 425, alignSelf: 'center' }}>
        <Image source={art[dish.id]} accessibilityLabel={'Illustration of ' + dish.name}
          style={{ width: '100%', height: '100%', borderRadius: 24 }} />
      </View>
      <Heading>{dish.name}</Heading>
      <View style={ui.spread}>
        <Text style={ui.body}>{dish.category}</Text>
        <Text style={ui.price}>{money(dish.priceUZS)}</Text>
      </View>
      <Text style={ui.label}>Preparation · {dish.prepMinutes} min</Text>
      <Text style={ui.body}>{dish.description}</Text>
      <Action title="Book with this dish"
        onPress={() => router.push({ pathname: '/book', params: { dish: dish.id } })} />
    </Page>
  );
}
