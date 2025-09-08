import { View, Text, Modal, StyleSheet } from 'react-native';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Rating } from './Rating';
import { useState } from 'react';
import { URL } from '../constants';

interface AddReviewProps {
  bookId: string;
  setVisible: (visible: boolean) => void;
  visible: boolean;
}

export const AddReviewModal = ({
  bookId,
  setVisible,
  visible,
}: AddReviewProps) => {
  const [rating, setRating] = useState(2);
  const [comment, setComment] = useState('');
  const [title, setTitle] = useState('');
  const token =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6Im1hbnVlbEBnbWFpbC5jb20iLCJzdWIiOiI2OGJhM2Y1NmFlOTgxYzgwZDA2ZGE0MDMiLCJpYXQiOjE3NTczMTc0MjgsImV4cCI6MTc1NzQwMzgyOH0.jqlwxcT5XzbxPpr6kGj2Kawf26YWyitXeq6nbYq0Zm4';
  //const [modalVisible, setModalVisible] = useState(false);

  const submitReview = () => {
    console.log('Submitting review...', { bookId, rating, comment, title });
    fetch(URL + 'api/reviews', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        bookId,
        rating,
        comment,
        title,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Success:', data);
      })
      .catch((error) => {
        console.error('Error:', error);
      })
      .finally(() => {
        setVisible(false);
      });
  };

  const handleClose = () => {
    setVisible(false);
  };

  const handleSubmit = () => {
    // Handle review submission logic here
    console.log({ bookId, rating, comment, title });
    submitReview();
  };
  return (
    <Modal
      animationType="slide"
      presentationStyle="fullScreen"
      visible={visible}
      onRequestClose={() => {
        setVisible(!visible);
      }}
    >
      <View style={styles.centeredView}>
        <Text style={styles.modalText}>Add Review</Text>
        <View style={styles.inputContainer}>
          <Input
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />
          <Input
            placeholder="Comment"
            value={comment}
            onChangeText={setComment}
            style={styles.input}
          />
        </View>
        <Rating rating={rating} onRatingChange={setRating} />
        <View style={styles.buttonContainer}>
          <Button
            variant={'outline'}
            onPress={() => {
              handleClose();
            }}
            style={{ marginTop: 10, marginBottom: 10 }}
          >
            <Text>Close</Text>
          </Button>
          <Button variant={'outline'} onPress={handleSubmit}>
            <Text>Submit Review</Text>
          </Button>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  inputContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: 300,
    marginBottom: 15,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    width: '100%',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '70%',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
});
