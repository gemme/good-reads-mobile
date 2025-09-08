import { View, Text } from 'react-native';

interface RatingProps {
  rating: number;
  onRatingChange: (rating: number) => void;
}

export const Rating = ({ rating, onRatingChange }: RatingProps) => {
  return (
    <View>
      <Text>Rating: {rating}</Text>
    </View>
  );
};
