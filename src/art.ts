import type { ImageSourcePropType } from 'react-native';

// Static requires let Metro bundle every illustration for offline use.
export const art: Record<string, ImageSourcePropType> = {
  plov: require('../assets/plov.png'),
  manti: require('../assets/manti.png'),
  achichuk: require('../assets/achichuk.png'),
  spring: require('../assets/spring.png'),
  samsa: require('../assets/samsa.png'),
  tea: require('../assets/tea.png'),
};
