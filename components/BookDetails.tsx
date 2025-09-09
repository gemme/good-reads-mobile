import { useEffect, useState } from 'react';
import { URL } from '../constants';
import type { Book } from '../types/book';
import { View, Text, Image, StyleSheet, ActivityIndicator } from 'react-native';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { useRouter } from 'expo-router';
import { AddBookReviewModal } from './AddBookReviewModal';

interface BookDetailsProps {
  _id: string;
}

export const BookDetails: React.FC<BookDetailsProps> = ({ _id }) => {
  const [book, setBook] = useState<Book>({} as Book);
  const [loadingImage, setLoadingImage] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function fetchBookById() {
      try {
        const response = await fetch(URL + 'api/books/' + _id);
        const data = await response.json();
        console.log(data);
        setBook(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchBookById();
  }, []);

  const { author, coverImage, title, averageRating } = book;

  return (
    <View>
      <Carousel
        indicatorStyle="dots"
        showControls={false}
        //showIndicators={false}
      >
        <CarouselContent>
          <CarouselItem className="px-4">
            <View className="relative items-center justify-center">
              {loadingImage && <ActivityIndicator size={'small'} />}
              <Image
                source={{ uri: coverImage }}
                className="w-64 h-96 rounded-lg"
                resizeMode="cover"
                onLoadStart={() => {
                  console.log('onLoadStart');
                  setLoadingImage(true);
                }}
                onLoadEnd={() => {
                  console.log('onLoadEnd');
                  setLoadingImage(false);
                }}
              />
              <View className="absolute bottom-0 left-0 right-0 p-4 bg-black/50 rounded-b-lg">
                <Text className="text-white text-lg font-semibold mb-1">
                  {title}
                </Text>
                <Text className="text-white/80 text-sm">by {author}</Text>
              </View>
            </View>
          </CarouselItem>
        </CarouselContent>
      </Carousel>

      <View style={styles.textContainer}>
        <Text style={styles.textLabel}>
          Title: <Text>{title}</Text>
        </Text>
        <Text style={styles.textLabel}>
          Author: <Text>{author}</Text>
        </Text>
        <Text style={styles.textLabel}>{averageRating}</Text>
        <Button
          className="mt-4"
          variant="outline"
          onPress={() => {
            setModalVisible(true);
          }}
        >
          <Text>Add Review</Text>
        </Button>
        <AddBookReviewModal
          bookId={_id}
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  textContainer: {
    marginTop: 30,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listItem: {
    marginTop: 10,
    flexDirection: 'row',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  textLabel: {
    fontWeight: 600,
  },
});
