import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { BookListItem } from './BookListItem';
import { useRouter } from 'expo-router';
import type { Book } from '../types/book';
import { URL } from '../constants';

interface BookListProps {
  // No props needed for now
}

export const BookList: React.FC<BookListProps> = () => {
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
    <View>
      <Text>Book List</Text>
      <StatusBar style="auto" />

      <FlatList
        data={books} // [item, item, item ]
        //render Props
        renderItem={({ item }) => {
          const { coverImage, title, author, averageRating } = item;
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
    </View>
  );
};
