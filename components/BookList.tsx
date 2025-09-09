import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { BookListItem } from './BookListItem';
import { useRouter } from 'expo-router';
import type { Book } from '../types/book';
import { URL } from '../constants';
import { Button } from '@/components/ui/button';
import { ListSkeleton } from './ListSkeleton';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Feather } from '@expo/vector-icons';

interface BookListProps {
  // No props needed for now
}

export const BookList: React.FC<BookListProps> = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const router = useRouter();
  const [error, setError] = useState('');

  const fetchInitialBooks = async () => {
    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      const response = await fetch(URL + 'api/books?page=1&limit=5');
      const data = await response.json();
      //throw new Error('something happened');

      setBooks(data);
      setPage(2);
    } catch (error) {
      console.log('hay un error');
      console.error(error);
      setError('Error in the book request');
    } finally {
      setLoading(false);
    }
  };

  const fetchMoreBooks = async () => {
    if (isLoadingMore || !hasMore) {
      return;
    }

    try {
      setIsLoadingMore(true);
      //await new Promise((resolve) => setTimeout(resolve, 1000));

      const response = await fetch(
        URL + 'api/books/?page=' + page + '&limit=5',
      );
      const data = await response.json();

      setBooks((prevData) => [...prevData, ...data]);
      setPage((prevPage) => prevPage + 1);

      if (data.length === 0) {
        setHasMore(false);
      }
    } catch (error) {
      console.error(error);
      if (error as Error) {
        setError((error as Error).message);
      }
    } finally {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchInitialBooks();
    // mounting phase
  }, []);

  const renderItem = ({ item }: { item: Book }) => {
    if (loading) {
      return <ListSkeleton />;
    }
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
          coverImage={item?.coverImage}
          title={item?.title}
          author={item?.author}
          averageRating={item?.averageRating}
        />
      </TouchableOpacity>
    );

    //return <BookListItem {...item}/>
  };

  return (
    <View>
      {error ? (
        <Alert
          variant="destructive"
          icon={<Feather name="alert-circle" size={24} color="#ef4444" />}
          className="mb-4"
        >
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            There was a problem with your request.
          </AlertDescription>
        </Alert>
      ) : (
        <FlatList
          data={books} // [item, item, item ]
          //render Props
          renderItem={renderItem}
          keyExtractor={(item, index) =>
            loading ? `skeleton-${index}` : item._id + '-' + index
          }
          onEndReached={() => {
            if (!hasMore) {
              return;
            }
            fetchMoreBooks();
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={() => {
            if (isLoadingMore) {
              return <ActivityIndicator size={'small'} />;
            }
          }}
          ListEmptyComponent={() => <Text>No data</Text>}
          onRefresh={() => fetchInitialBooks()}
          refreshing={loading}
        />
      )}
    </View>
  );
};
