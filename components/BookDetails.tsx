import { useEffect, useState } from 'react';
import { URL } from '../constants';
import type { Book } from '../types/book';
import { View, Text, Image, StyleSheet, ActivityIndicator } from 'react-native';

interface BookDetailsProps {
  _id: string;
}

export const BookDetails: React.FC<BookDetailsProps> = ({ _id }) => {
  const [book, setBook] = useState<Book>({} as Book);
  const [loadingImage, setLoadingImage] = useState(false);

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
      <View style={styles.imageContainer}>
        {loadingImage && <ActivityIndicator size={'small'} />}
        <Image
          resizeMode="cover"
          source={
            coverImage ? { uri: coverImage } : require('../assets/icon.png')
          }
          style={{ width: 300, height: 300 }}
          height={300}
          width={300}
          onLoadStart={() => {
            console.log('onLoadStart');
            setLoadingImage(true);
          }}
          onLoadEnd={() => {
            console.log('onLoadEnd');
            setLoadingImage(false);
          }}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.textLabel}>
          Title: <Text>{title}</Text>
        </Text>
        <Text style={styles.textLabel}>
          Author: <Text>{author}</Text>
        </Text>
        <Text style={styles.textLabel}>{averageRating}</Text>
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
