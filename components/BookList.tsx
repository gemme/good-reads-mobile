import { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { BookListItem } from './BookListItem';
import { useRouter } from 'expo-router';
import type { Book } from '../types/book';
import { URL } from '../constants';
import { Button } from '@/components/ui/button';
import { ListSkeleton } from './ListSkeleton';
import { Input } from '@/components/ui/input';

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

  const fetchInitialBooks = async () => {
    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      const response = await fetch(URL + 'api/books?page=1&limit=5');
      const data = await response.json();
      setBooks(data);
      setPage(2);
    } catch (error) {
      console.error(error);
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
      await new Promise((resolve) => setTimeout(resolve, 500));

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
    } finally {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchInitialBooks();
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
      <FlatList
        data={loading ? Array(5).fill({}) : books} // [item, item, item ]
        //render Props
        renderItem={renderItem}
        keyExtractor={(item, index) =>
          loading ? `skeleton-${index}` : item._id + '-' + index
        }
        onEndReached={fetchMoreBooks}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => {
          if (isLoadingMore) {
            return (
              <>
                {Array(5)
                  .fill({})
                  .map((_, index) => (
                    <ListSkeleton key={index} />
                  ))}
              </>
            );
          }
        }}
      />
    </View>
  );
};
