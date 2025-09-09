import { FlatList, Text, View, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import type { Review } from '../types/review';
import { URL } from '../constants';
import { BookReviewListItem } from './BookReviewListItem';

interface BookReviewListProps {
  bookId: string;
}

export const BookReviewList: React.FC<BookReviewListProps> = ({ bookId }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  async function fetchInitialBookReviews() {
    try {
      setLoading(true);
      const response = await fetch(
        URL + 'api/reviews/book/' + bookId + '?page=1&limit=10',
      );
      const data = await response.json();
      console.log(data);
      setReviews(data);
      setPage(2);
      setHasMore(data.length > 0);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const fetchMoreBookReviews = async () => {
    // Implement pagination if needed
    try {
      if (isLoadingMore || !hasMore) {
        return;
      }
      setIsLoadingMore(true);
      const response = await fetch(
        URL + 'api/reviews/book/' + bookId + '?page=' + page + '&limit=10',
      );
      const data = await response.json();
      console.log(data);
      setReviews((prevReviews) => [...prevReviews, ...data]);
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
    fetchInitialBookReviews();
  }, [bookId]);

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => {
        return (
          <BookReviewListItem
            userName={item.user.firstName}
            title={item.title}
            comment={item.comment}
            rating={item.rating}
          />
        );
      }}
      keyExtractor={(item) => item._id}
      onEndReached={() => {
        if (!hasMore) {
          return;
        }
        fetchMoreBookReviews();
      }}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        isLoadingMore ? <ActivityIndicator size="small" /> : null
      }
      ListEmptyComponent={
        !loading ? <Text>No reviews available for this book.</Text> : null
      }
      refreshing={loading}
      onRefresh={fetchInitialBookReviews}
    />
  );
};
