import { Image, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
interface BookListItemProps {
  title: string;
  author: string;
  coverImage: string;
  averageRating: number;
}

export const BookListItem: React.FC<BookListItemProps> = ({
  coverImage,
  title,
  author,
  averageRating,
}) => {
  const [loadingImage, setLoadingImage] = useState(false);
  return (
    <>
      <View style={styles.itemContainer}>
        <View
          style={{
            position: 'relative',
            width: 50,
            height: 100,
          }}
        >
          {loadingImage && <ActivityIndicator size={100} />}
          {coverImage && (
            <Image
              resizeMode="cover"
              source={{ uri: coverImage }}
              style={{ width: 50, height: 100 }}
              onLoadStart={() => {
                console.log('onLoadStart');
                setLoadingImage(true);
              }}
              onLoadEnd={() => {
                console.log('onLoadEnd');
                setLoadingImage(false);
              }}
              onLoad={() => {
                console.log('onLoad');
                setLoadingImage(false);
              }}
              onError={() => {
                console.log('onError');
                setLoadingImage(false);
              }}
              onPartialLoad={() => {
                console.log('onPartialLoad');
                setLoadingImage(false);
              }}
            />
          )}
          {!coverImage && (
            <Image
              resizeMode="cover"
              source={require('../assets/icon.png')}
              style={{ width: 50, height: 100 }}
            />
          )}
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.itemTitle}>{title}</Text>
          <Text style={styles.itemAuthorBookTitleText}>{`by ${author}`}</Text>
          <Text style={styles.text}>{`Average Rating: ${averageRating}`}</Text>
        </View>
      </View>

      <Separator className="my-0" />
    </>
  );
};

const styles = StyleSheet.create({
  textContainer: {
    fontFamily: 'Helvetica',
    paddingLeft: 20,
    paddingRight: 10,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
    flexWrap: 'wrap',
    maxWidth: 250,
  },
  itemAuthorBookTitleText: {
    fontSize: 12,
    marginBottom: 4,
    color: '#555',
    fontWeight: '400',
    flexWrap: 'wrap',
    maxWidth: 250,
  },
  text: {
    fontSize: 14,
    marginBottom: 4,
    color: '#333',
    fontWeight: '500',
    flexWrap: 'wrap',
    maxWidth: 250,
  },
  itemContainer: {
    flexDirection: 'row',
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
