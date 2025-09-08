import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { BookDetails } from '../../components/BookDetails';
import { BookReviewList } from '../../components/BookReviewList';

export default function BookDetailsScreen() {
  const { _id } = useLocalSearchParams<{ _id: string }>();
  return (
    <View>
      <BookDetails _id={_id} />
      <BookReviewList bookId={_id} />
    </View>
  );
}

///bookdetails/123
//[_id] = 123
