import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, Image, ImageBackground } from 'react-native';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

const BASE_URL = 'http://10.0.2.2:3000';

const OrdersScreen = () => {
  const [orders, setOrders] = useState([]);
  const [expandedOrders, setExpandedOrders] = useState({});
  const { token } = useSelector(state => state.user);

	const [refresh, setRefresh] = useState(0);

useFocusEffect(
    React.useCallback(() => {
      fetchOrders();
    }, [token, refresh])
  );

useEffect(() => {
  if (token) fetchOrders();
}, [token]);

  const fetchOrders = async () => {
    console.log('Fetching orders with token:', token);
    try {
      const response = await fetch(`${BASE_URL}/orders/all?t=${Date.now()}`, {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Cache-Control': 'no-cache',
        },
      });
      const json = await response.json();
      if (response.ok) {
        const ordersArray = Array.isArray(json) ? json : json.orders || [];
        console.log('First order:', JSON.stringify(ordersArray[0]));
        setOrders([...ordersArray]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const toggleExpand = (orderId) => {
    setExpandedOrders(prev => ({ ...prev, [orderId]: !prev[orderId] }));
  };

	const updateOrderStatus = async (orderId, status) => {
    try {
      const isPaid = status === 'paid' || status === 'delivered' ? 1 : 0;
      const isDelivered = status === 'delivered' ? 1 : 0;
      console.log('Updating order:', orderId, 'isPaid:', isPaid, 'isDelivered:', isDelivered);
      const response = await fetch(`${BASE_URL}/orders/updateorder`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ orderID: orderId, isPaid, isDelivered }),
      });
      console.log('Response status:', response.status);
      const json = await response.json();
      console.log('Response body:', json);
      if (response.ok) {
        setTimeout(() => setRefresh(prev => prev + 1), 500);
        Alert.alert('Success', `Order marked as ${status}`);
      }
    } catch (error) {
      console.error('Update error:', error);
      Alert.alert('Error', 'Could not update order');
    }
  };

  const getStatus = (order) => {
    if (order.is_delivered) return 'delivered';
    if (order.is_paid) return 'paid';
    return 'new';
  };

  const renderOrder = ({ item }) => {
    const isExpanded = expandedOrders[item.id];
    const products = JSON.parse(item.order_items);
    const status = getStatus(item);
    const totalItems = products.reduce((sum, p) => sum + p.quantity, 0);
    const totalPrice = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

    return (
      <View style={styles.orderItem}>
        <TouchableOpacity style={styles.orderHeader} onPress={() => toggleExpand(item.id)}>
          <Text style={styles.orderText}>Order #{item.id} | {totalItems} items | ${totalPrice.toFixed(2)}</Text>
          <Text style={styles.statusText}>{status}</Text>
          <Ionicons name={isExpanded ? 'chevron-up' : 'chevron-down'} size={20} />
        </TouchableOpacity>
        {isExpanded && (
          <View style={styles.orderDetails}>
            {products.map((product, index) => (
              <View key={index} style={styles.productRow}>
                <Image source={{ uri: `${BASE_URL}${product.image}` }} style={styles.productImage} />
                <Text style={styles.productTitle} numberOfLines={2}>{product.title}</Text>
                <Text>x{product.quantity}</Text>
              </View>
            ))}
            {status === 'new' && (
              <TouchableOpacity style={styles.payButton} onPress={() => updateOrderStatus(item.id, 'paid')}>
                <Text style={styles.buttonText}>Pay</Text>
              </TouchableOpacity>
            )}
            {status === 'paid' && (
              <TouchableOpacity style={styles.receiveButton} onPress={() => updateOrderStatus(item.id, 'delivered')}>
                <Text style={styles.buttonText}>Receive</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    );
  };

  const newOrders = orders.filter(o => getStatus(o) === 'new');
  const paidOrders = orders.filter(o => getStatus(o) === 'paid');
  const deliveredOrders = orders.filter(o => getStatus(o) === 'delivered');

  return (
      <ImageBackground
    source={require('../image/ordering.jpg')}
    style={styles.background}
    resizeMode="cover"
  >
    <View style={styles.container}>
      <FlatList
        data={[...newOrders, ...paidOrders, ...deliveredOrders]}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderOrder}
        ListEmptyComponent={<Text style={styles.emptyText}>No orders yet</Text>}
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
  orderItem: { 
  backgroundColor: '#f0f0f0', 
  borderRadius: 8, 
  marginBottom: 10, 
  overflow: 'hidden' 
},
  orderHeader: { 
  flexDirection: 'row', 
  justifyContent: 'space-between', 
  alignItems: 'center', 
  padding: 15 
},
  orderText: { 
  fontSize: 14, 
  flex: 1 
},
  statusText: { 
  fontSize: 12, 
  color: 'gray', 
  marginHorizontal: 10 
},
  orderDetails: { 
  padding: 15, 
  borderTopWidth: 1, 
  borderTopColor: '#ddd' 
},
  productRow: { 
  flexDirection: 'row', 
  alignItems: 'center', 
  marginBottom: 10 
},
  productImage: { 
  width: 50, 
  height: 50, 
  resizeMode: 'contain', 
  marginRight: 10 
},
  productTitle: { 
  flex: 1, 
  fontSize: 12 
},
  payButton: { 
  backgroundColor: '#0000ff', 
  padding: 10, 
  borderRadius: 8,
  marginTop: 10 
},
  receiveButton: { 
  backgroundColor: 'green', 
  padding: 10, 
  borderRadius: 8, 
  marginTop: 10 
},
  buttonText: { 
  color: 'white', 
  textAlign: 'center', 
  fontSize: 14 
},
  emptyText: { 
  textAlign: 'center', 
  fontSize: 16, 
  color: 'gray', 
  marginTop: 20 
},
background: {
   flex: 1,
   width: '100%',
   height: '100%'
},
});

export default OrdersScreen;