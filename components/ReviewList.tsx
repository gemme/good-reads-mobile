import { FlatList, Text, View } from 'react-native';
import { useState, useEffect } from 'react';
import type { Review } from '../types/review';
import { URL } from '../constants';

interface ReviewListProps {
  bookId: string;
}

export const ReviewList: React.FC<ReviewListProps> = ({ bookId }) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    async function fetchBookById() {
      try {
        ///api/reviews/book/:bookId?page=1&limit=10
        const response = await fetch(
          URL + 'api/reviews/book/' + bookId + '?page=1&limit=10',
        );
        const data = await response.json();
        console.log(data);
        setReviews(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchBookById();
  }, []);

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => {
        return (
          <View>
            <Text>{item.user.firstName}</Text>
            <Text>{item.title}</Text>
            <Text>{item.comment}</Text>
            <Text>{item.rating}</Text>
          </View>
        );
      }}
    />
  );
};
