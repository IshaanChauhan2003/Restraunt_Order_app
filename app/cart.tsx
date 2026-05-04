import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    mealFor: string;
    description?: string;
}

export default function CartScreen() {
    const params = useLocalSearchParams<{ cartData?: string; restaurantName?: string; tableId?: string; prefilledItem?: string }>();
    const router = useRouter();

    let initialCartItems: CartItem[] = [];
    let initialRestaurantName = params.restaurantName || 'Restaurant';

    if (params.cartData) {
        initialCartItems = JSON.parse(params.cartData);
    } else if (params.prefilledItem) {
        const item = JSON.parse(params.prefilledItem);
        initialCartItems = [item];
        initialRestaurantName = item.restaurantName || initialRestaurantName;
    }

    const cartItems = initialCartItems;
    const restaurantName = initialRestaurantName;
    const tableId = params.tableId || '01';

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<'now' | 'later'>('now');

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    const handleCheckout = () => {
        // Navigate to status screen
        router.push({
            pathname: '/status',
            params: {
                cartData: params.cartData,
                restaurantName,
                tableId,
                customerName: name,
                customerPhone: phone,
                paymentMethod,
                total: total.toFixed(2),
            },
        });
    };

    return (
        <SafeAreaView className="flex-1 bg-light" edges={['top']}>
            {/* Header */}
            <View className="flex-row items-center justify-between px-5 py-3 border-b border-gray-100 bg-white">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <Ionicons name="chevron-back" size={28} color="#1F2937" />
                </TouchableOpacity>
                <Text className="text-lg font-outfit-bold text-dark">Your Oven</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1 px-5 pt-6" showsVerticalScrollIndicator={false}>
                {/* Restaurant Info */}
                <View className="bg-white rounded-2xl p-4 mb-6 border border-gray-100">
                    <View className="flex-row items-center space-x-3">
                        <View className="bg-primary/20 rounded-full p-2">
                            <Ionicons name="restaurant" size={20} color="#F97316" />
                        </View>
                        <View>
                            <Text className="text-dark font-outfit-bold text-lg">{restaurantName}</Text>
                            <Text className="text-gray-500 font-outfit text-sm">Table #{tableId}</Text>
                        </View>
                    </View>
                </View>

                {/* Cart Items */}
                <Text className="text-2xl font-outfit-bold text-dark mb-4 tracking-tight">Your Selection</Text>
                {cartItems.map((item, index) => (
                    <View key={`${item.id}-${index}`} className="bg-white rounded-2xl p-4 mb-3 border border-gray-100 flex-row items-center">
                        <View className="bg-primary w-12 h-12 rounded-xl items-center justify-center mr-4">
                            <Text className="text-white font-outfit-bold text-lg">{item.quantity}x</Text>
                        </View>
                        <View className="flex-1">
                            <Text className="text-dark font-outfit-bold text-base">{item.name}</Text>
                            {item.mealFor && <Text className="text-gray-400 font-outfit text-xs mt-0.5">For: {item.mealFor}</Text>}
                        </View>
                        <Text className="text-dark font-outfit-bold text-base">${(item.price * item.quantity).toFixed(2)}</Text>
                    </View>
                ))}

                {/* User Details */}
                <Text className="text-2xl font-outfit-bold text-dark mt-6 mb-4 tracking-tight">Your Details</Text>
                <View className="mb-4">
                    <Text className="text-gray-500 font-outfit-bold text-xs mb-2 tracking-widest">NAME</Text>
                    <TextInput
                        className="bg-white rounded-full px-5 py-4 font-outfit text-base text-dark border border-gray-100"
                        placeholder="Enter your name"
                        placeholderTextColor="#aaa"
                        value={name}
                        onChangeText={setName}
                    />
                </View>
                <View className="mb-6">
                    <Text className="text-gray-500 font-outfit-bold text-xs mb-2 tracking-widest">PHONE NUMBER</Text>
                    <TextInput
                        className="bg-white rounded-full px-5 py-4 font-outfit text-base text-dark border border-gray-100"
                        placeholder="Enter your phone number"
                        placeholderTextColor="#aaa"
                        keyboardType="phone-pad"
                        value={phone}
                        onChangeText={setPhone}
                    />
                </View>

                {/* Payment Method */}
                <Text className="text-2xl font-outfit-bold text-dark mb-4 tracking-tight">Payment</Text>
                <View className="flex-row mb-6">
                    <TouchableOpacity
                        onPress={() => setPaymentMethod('now')}
                        className={`flex-1 py-4 rounded-full mr-3 items-center border-2 ${paymentMethod === 'now' ? 'bg-primary/10 border-primary' : 'bg-white border-gray-100'}`}
                    >
                        <Text className={`font-outfit-bold text-sm ${paymentMethod === 'now' ? 'text-primary' : 'text-gray-500'}`}>Pay Now</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setPaymentMethod('later')}
                        className={`flex-1 py-4 rounded-full items-center border-2 ${paymentMethod === 'later' ? 'bg-primary/10 border-primary' : 'bg-white border-gray-100'}`}
                    >
                        <Text className={`font-outfit-bold text-sm ${paymentMethod === 'later' ? 'text-primary' : 'text-gray-500'}`}>Pay Cash Later</Text>
                    </TouchableOpacity>
                </View>

                {/* Summary */}
                <View className="bg-white rounded-2xl p-5 border border-gray-100 mb-32">
                    <View className="flex-row justify-between mb-2">
                        <Text className="text-gray-500 font-outfit text-base">Subtotal</Text>
                        <Text className="text-dark font-outfit text-base">${subtotal.toFixed(2)}</Text>
                    </View>
                    <View className="flex-row justify-between mb-3">
                        <Text className="text-gray-500 font-outfit text-base">Tax (10%)</Text>
                        <Text className="text-dark font-outfit text-base">${tax.toFixed(2)}</Text>
                    </View>
                    <View className="border-t border-gray-100 pt-3 flex-row justify-between">
                        <Text className="text-dark font-outfit-bold text-xl">Total</Text>
                        <Text className="text-primary font-outfit-bold text-xl">${total.toFixed(2)}</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Checkout Button */}
            <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 py-4 pb-8">
                <TouchableOpacity
                    onPress={handleCheckout}
                    disabled={!name || !phone || cartItems.length === 0}
                    className={`py-4 rounded-full items-center flex-row justify-center ${(!name || !phone || cartItems.length === 0) ? 'bg-gray-300' : 'bg-primary'}`}
                >
                    <Text className="text-white font-outfit-bold text-base mr-2">Checkout</Text>
                    <Text className="text-white font-outfit-bold text-base">— ${total.toFixed(2)}</Text>
                    <Ionicons name="arrow-forward" size={20} color="white" className="ml-2" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
