import {
    Image,
    View,
    Text,
    StyleSheet,
    ActivityIndicator
} from 'react-native';
import { useState } from 'react';

interface BookListItemProps {
  title: string;
  author: string;
  coverImage: string;
  averageRating: number;
}

export const BookListItem:React.FC<BookListItemProps> = ({
    coverImage,
    title,
    author,
    averageRating
}) => {
    const [loadingImage, setLoadingImage] = useState(false);
    return (
        <View style={styles.listItem}>
          <View style={{
            position: 'relative',
            width:100, 
            height: 100
          }}>  
{
              loadingImage
              ? <ActivityIndicator  size={'small'}/>
              : <Image
                        resizeMode='cover'
                        source={coverImage?{uri: coverImage}:require('../assets/icon.png')} 
                        style={{width: 100, height: 100}} height={100} width={100} 
                        onLoadStart={()=>{
                          console.log('onLoadStart');
                          setLoadingImage(true)
                        }}
                        onLoadEnd={()=>{
                          console.log('onLoadEnd');
                          setLoadingImage(false)
                        }}
                        />
            }
          </View>
            
                      
                      <View style={styles.textContainer}>
                        <Text>{title}</Text>
                        <Text>{author}</Text>
                        <Text>{averageRating}</Text>
                      </View>
                      
                    </View>
    )
}

const styles = StyleSheet.create({
  textContainer: {
    marginLeft: 10,
    flexDirection: 'column'
  },
  listItem: {
    marginTop: 10,
    flexDirection: 'row'
  }
})