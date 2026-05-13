import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Provider, useSelector } from 'react-redux';
import { Alert } from 'react-native';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store/store';
import CategoryScreen from './screens/CategoryScreen';
import ProductListScreen from './screens/ProductListScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import CartScreen from './screens/CartScreen';
import AuthScreen from './screens/AuthScreen';
import UserProfileScreen from './screens/UserProfileScreen';
import OrdersScreen from './screens/OrdersScreen';
import SplashScreen from './screens/SplashScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function ProductsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Category" component={CategoryScreen} />
      <Stack.Screen name="ProductList" component={ProductListScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
    </Stack.Navigator>
  );
}

function AppTabs() {
  const cartItems = useSelector(state => state.cart.items);
  const { token } = useSelector(state => state.user);
  const [newOrdersCount, setNewOrdersCount] = useState(0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (token) fetchNewOrdersCount();
  }, [token]);

  const fetchNewOrdersCount = async () => {
    try {
      const response = await fetch(`http://10.0.2.2:3000/orders/all?t=${Date.now()}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const json = await response.json();
      if (response.ok) {
        const orders = Array.isArray(json) ? json : json.orders || [];
        const newOrders = orders.filter(o => !o.is_paid && !o.is_delivered);
        setNewOrdersCount(newOrders.length);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleProtectedPress = (e, routeName) => {
    if (!token) {
      e.preventDefault();
      Alert.alert('Login Required', 'Please sign in to access this feature');
    }
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Products') iconName = 'storefront-outline';
          else if (route.name === 'Cart') iconName = 'cart-outline';
          else if (route.name === 'Orders') iconName = 'list-outline';
          else if (route.name === 'Profile') iconName = 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Products" component={ProductsStack} />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        listeners={{ tabPress: (e) => handleProtectedPress(e, 'Cart') }}
        options={{ tabBarBadge: totalItems > 0 ? totalItems : undefined }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        listeners={{ tabPress: (e) => handleProtectedPress(e, 'Orders') }}
        options={{ tabBarBadge: newOrdersCount > 0 ? newOrdersCount : undefined }}
      />
      <Tab.Screen
        name="Profile"
        component={token ? UserProfileScreen : AuthScreen}
      />
    </Tab.Navigator>
  );
}

function Main() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <NavigationContainer>
      <AppTabs />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Main />
      </PersistGate>
    </Provider>
  );
}