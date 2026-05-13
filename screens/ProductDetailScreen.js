import React, { useState, useEffect } from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet, ScrollView, TouchableOpacity, ImageBackground } from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const ProductDetailScreen = ({ route }) => {
  const [product, setProduct] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const { productId } = route.params;
  const dispatch = useDispatch();

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
      const json = await response.json();
      setProduct(json);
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
    <ScrollView style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <View style={styles.content}>
          <Image source={{ uri: product.image }} style={styles.image} />
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.description}>{product.description}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => dispatch(addToCart(product))}
          >
            <Text style={styles.buttonText}>Add to Shopping Cart</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
   </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { 
  flex: 1, 
  padding: 20 
},
  content: {
  alignItems: 'center' 
},
  image: { 
  width: 200, 
  height: 200, 
  resizeMode: 'contain', 
  marginBottom: 20 
},
  title: { 
  fontSize: 18, 
  fontWeight: 'bold', 
  textAlign: 'center', 
  marginBottom: 10 
},
  price: { 
  fontSize: 22, 
  color: 'green', 
  marginBottom: 10 
},
  description: { 
  fontSize: 14, 
  textAlign: 'center', 
  marginBottom: 20 
},
  button: { 
  backgroundColor: 'rgba(0, 0, 0, 0.45)', 
  padding: 15, 
  borderRadius: 8, 
  width: '100%' 
},
  buttonText: { 
  color: 'white', 
  textAlign: 'center', 
  fontSize: 16 
},
background: {
   flex: 1,
   width: '100%',
   height: '100%'
},
});

export default ProductDetailScreen;