import { View, Text, StyleSheet } from 'react-native';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from './ui/separator';
import { Rating } from './Rating';

interface BookReviewListItemProps {
  userName: string;
  title: string;
  comment: string;
  rating: number;
}

export const BookReviewListItem = ({
  userName,
  title,
  comment,
  rating,
}: BookReviewListItemProps) => {
  return (
    <View style={styles.itemContainer}>
      <View style={styles.avatarContainer}>
        <Avatar>
          <AvatarFallback>JS</AvatarFallback>
        </Avatar>
        <Text> {userName}</Text>
        <Text> rated it </Text>
        <Rating rating={rating} />
        <Text> stars</Text>
      </View>

      <Text style={styles.reviewComment}>{comment}</Text>
      <Separator className="my-4 " />
    </View>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  textUsername: {
    fontWeight: 'bold',
    marginRight: 8,
  },
  reviewComment: {
    fontStyle: 'italic',
    color: '#555',
    marginBottom: 8,
    lineHeight: 20,
    fontSize: 14,
    fontWeight: '400',
    flexWrap: 'wrap',
    maxWidth: 300,
    marginLeft: 4,
    marginRight: 4,
    marginTop: 8,
    textAlign: 'left',
    backgroundColor: '#f9f9f9',
  },
  itemContainer: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});
