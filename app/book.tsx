import { router } from 'expo-router';
import { Back, Heading, Page } from '../src/ui';
export default function Book() {
  return <Page><Back onPress={() => router.back()} /><Heading>Book a table</Heading></Page>;
}
