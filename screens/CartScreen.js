import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ImageBackground  } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity } from '../store/cartSlice';

const CartScreen = () => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Your shopping cart is empty</Text>
      </View>
    );
  }

  return (
  <ImageBackground
    source={require('../image/cartBackground.jpg')}
    style={styles.background}
    resizeMode="cover"
  >
    <View style={styles.container}>
      <View style={styles.summary}>
        <Text style={styles.summaryText}>Total Items: {totalItems}</Text>
        <Text style={styles.summaryText}>Total Cost: ${totalCost.toFixed(2)}</Text>
      </View>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
            <View style={styles.controls}>
              <TouchableOpacity
                style={styles.button}
                onPress={() => dispatch(decreaseQuantity(item.id))}
              >
                <Text style={styles.buttonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.quantity}>{item.quantity}</Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => dispatch(increaseQuantity(item.id))}
              >
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { 
  flex: 1, 
  padding: 20 
},
  emptyContainer: { 
  flex: 1, 
  justifyContent: 'center', 
  alignItems: 'center' 
},
  emptyText: { 
  fontSize: 18, 
  color: 'gray' 
},
  summary: { 
  padding: 10,
  backgroundColor: 'rgba(0, 0, 0, 0.45)', 
  borderRadius: 8, 
  marginBottom: 10 
},
  summaryText: { 
  fontSize: 16, 
  fontWeight: 'bold',
   color: 'white'
},
  item: { 
  padding: 15, 
  marginVertical: 8, 
  backgroundColor: 'rgba(0, 0, 0, 0.45)', 
  borderRadius: 8 
},
  title: { 
  fontSize: 14,
  marginBottom: 10,
  color: 'white'
},
  controls: { 
  flexDirection: 'row', 
  alignItems: 'center' 
},
  button: { 
  backgroundColor: 'rgba(0, 0, 0, 0.45)', 
  padding: 8, 
  borderRadius: 5 
},
  buttonText: { 
  color: 'white',
  fontSize: 18, 
  fontWeight: 'bold'
},
  quantity: { 
  fontSize: 18,
  marginHorizontal: 15,
  color: 'white'   
},
background: {
   flex: 1,
   width: '100%',
   height: '100%'
},
});

export default CartScreen; 
