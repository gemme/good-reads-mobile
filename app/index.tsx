import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useState, useEffect } from 'react';
import { URL } from '../constants';
import type { Book } from '../types/book';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BookListItem } from '../components/BookListItem';
import { useRouter } from 'expo-router';

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const router = useRouter();

  const fetchBooks = async () => {
    if (loading || !hasMore) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        URL + 'api/books?page=' + page + '&limit=10',
      );
      const data = await response.json();
      setBooks((prevData) => [...prevData, ...data]);
      setPage((prevPage) => prevPage + 1);

      if (data.length === 0) {
        setHasMore(false);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text>Book List</Text>
      <StatusBar style="auto" />

      <FlatList
        data={books} // [item, item, item ]
        //render Props
        renderItem={({ item }) => {
          const { coverImage, title, author, averageRating, _id, isbn } = item;
          return (
            <TouchableOpacity
              onPress={() =>
                router.navigate({
                  pathname: '/bookdetails/[_id]',
                  params: { _id: item._id },
                })
              }
            >
              <BookListItem
                coverImage={coverImage}
                title={title}
                author={author}
                averageRating={averageRating}
              />
            </TouchableOpacity>
          );
          //return <BookListItem {...item}/>
        }}
        keyExtractor={(item, index) => `${item._id}-${index}`}
        onEndReached={fetchBooks}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => {
          if (loading) {
            return <ActivityIndicator size={'large'} />;
          }
        }}
      />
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
  button: {
    backgroundColor: 'blue',
  },
  listContainer: {
    paddingTop: 30,
  },
  textContainer: {
    marginLeft: 10,
    flexDirection: 'column',
  },
  listItem: {
    marginTop: 10,
    flexDirection: 'row',
  },
});
