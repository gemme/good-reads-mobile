import { View, Text, Modal, StyleSheet } from 'react-native';
import { Button } from '@/components/ui/button';
import { Input } from './ui/input';
import { TextArea } from './ui/textarea';
import { useState } from 'react';
import { URL } from '@/constants';
import { Rating } from './Rating';
import { useSession } from '@/providers/AuthContext';

type AddBookReviewModalProps = {
  bookId: string;
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
};

/* interface Props {
    name?: string;
}

interface AddBookReviewModalProps2 extends Props{
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
}; */

export const AddBookReviewModal: React.FC<AddBookReviewModalProps> = ({
  bookId,
  modalVisible,
  setModalVisible,
}) => {
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(0);
  const { session } = useSession();
  const characterLimit = 200;

  const accessToken = JSON.parse(session ?? '').access_token;

  const addReview = async () => {
    try {
      const response = await fetch(URL + 'api/reviews', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + accessToken,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bookId,
          title,
          comment,
          rating,
        }),
      });
      const data = await response.json();
      console.log(data);
      setModalVisible(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(false);
      }}
    >
      <View style={styles.modalContainer}>
        <Text>Add Review</Text>
        <View style={styles.inputContainer}>
          <Input
            style={styles.input}
            onChangeText={setTitle}
            placeholder="Title"
            value={title}
          />
          <TextArea
            style={styles.input}
            value={comment}
            placeholder="Type your message here..."
            numberOfLines={5}
            maxLength={characterLimit}
            onChangeText={setComment}
          />
          <Text className="text-sm text-muted-foreground text-right mt-1">
            {comment.length}/{characterLimit}
          </Text>

          <Rating rating={rating} onRatingChange={setRating} size="large" />
        </View>
        <View style={styles.buttonContainer}>
          <Button variant="outline" onPress={() => setModalVisible(false)}>
            <Text className="text-foreground dark:text-foreground">Close</Text>
          </Button>
          <Button
            variant="outline"
            onPress={() => {
              addReview();
            }}
          >
            <Text className="text-foreground dark:text-foreground">Ok</Text>
          </Button>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 20,
  },
  inputContainer: {
    width: '80%',
  },
  input: {
    marginTop: 20,
  },
});
