import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BookList } from '../../components/BookList';

export default function App() {
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#f0f0f0' }]}>
      <BookList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // flexDirection: column
    // backgroundColor
    alignItems: 'center',
    // align-items
    justifyContent: 'center',
    paddingTop: 10,
  },
});
