import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet, ImageBackground } from 'react-native';

const CategoryScreen = ({ navigation }) => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products/categories');
      const json = await response.json();
      setCategories(json);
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
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => navigation.navigate('ProductList', { category: item })}
            >
              <Text style={styles.text}>{item}</Text>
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
   padding: 15, 
   marginVertical: 8, 
   backgroundColor: 'rgba(0, 0, 0, 0.45)', 
   borderRadius: 8 
},
  text: { 
  fontSize: 18, 
  textTransform: 'capitalize' 
},
background: {
   flex: 1,
   width: '100%',
   height: '100%',
},
});

export default CategoryScreen;