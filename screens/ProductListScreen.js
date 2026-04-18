import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Image, StyleSheet, ImageBackground } from 'react-native';

const ProductListScreen = ({ navigation, route }) => {
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const { category } = route.params;

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/category/${category}`);
      const json = await response.json();
      console.log(json.image);
      setProducts(json);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
  <ImageBackground
    source={require('../image/background.jpg')}
    style={styles.background}
    resizeMode="cover"
  >
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            >
              <Image source={{ uri: item.image }} style={styles.image} />
              <Text style={styles.text}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
     </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { 
  flex: 1, 
  padding: 20
 },
  item: { 
  flexDirection: 'row', 
  alignItems: 'center', 
  padding: 10, 
  marginVertical: 8, 
  backgroundColor: 'rgba(0, 0, 0, 0.45)', 
  borderRadius: 8 
},
  image: { 
  width: 50,
  height: 50,
  resizeMode: 'contain', 
  marginRight: 10 
},
  text: { 
  fontSize: 14, 
  flex: 1,
  color: 'white' 
},
background: {
   flex: 1,
   width: '100%',
   height: '100%'
},
});

export default ProductListScreen;