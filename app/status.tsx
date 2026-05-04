import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Platform, ScrollView, Share, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    mealFor: string;
}

export default function StatusScreen() {
    const params = useLocalSearchParams<{
        cartData?: string;
        restaurantName?: string;
        tableId?: string;
        customerName?: string;
        customerPhone?: string;
        paymentMethod?: string;
        total?: string;
    }>();
    const router = useRouter();

    const cartItems: CartItem[] = params.cartData ? JSON.parse(params.cartData) : [];
    const restaurantName = params.restaurantName || 'Restaurant';
    const tableId = params.tableId || '01';
    const customerName = params.customerName || 'Guest';
    const paymentMethod = params.paymentMethod || 'now';
    const total = params.total || '0.00';

    const orderId = `ORD-${Date.now().toString().slice(-6)}`;
    const queuePosition = Math.floor(Math.random() * 5) + 1;

    const [estimatedTime, setEstimatedTime] = useState(12);
    const [status, setStatus] = useState<'cooking' | 'ready' | 'served'>('cooking');

    useEffect(() => {
        // Simulate cooking progress
        const interval = setInterval(() => {
            setEstimatedTime((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    setStatus('ready');
                    return 0;
                }
                return prev - 1;
            });
        }, 10000); // Every 10 seconds in demo, would be 1 minute in real app

        return () => clearInterval(interval);
    }, []);

    const handleDownloadInvoice = async () => {
        // Generate invoice text (in real app, generate PDF)
        const invoiceText = `
============ ORDER UP ============
Invoice: ${orderId}
Date: ${new Date().toLocaleString()}
----------------------------------
Restaurant: ${restaurantName}
Table: #${tableId}
Customer: ${customerName}
----------------------------------
ITEMS:
${cartItems.map((item) => `${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}`).join('\n')}
----------------------------------
TOTAL: $${total}
Payment: ${paymentMethod === 'now' ? 'Paid Online' : 'Pay at Counter'}
==================================
Thank you for dining with us!
    `.trim();

        if (Platform.OS === 'web') {
            // For web, create a download
            const blob = new Blob([invoiceText], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${orderId}-invoice.txt`;
            a.click();
            URL.revokeObjectURL(url);
        } else {
            // For mobile, share the invoice
            try {
                await Share.share({
                    message: invoiceText,
                    title: `Invoice ${orderId}`,
                });
            } catch (error) {
                Alert.alert('Error', 'Could not share invoice');
            }
        }
    };

    const goHome = () => {
        router.replace('/');
    };

    return (
        <SafeAreaView className="flex-1 bg-light" edges={['top']}>
            {/* Header */}
            <View className="flex-row items-center justify-between px-5 py-3 bg-white">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <Ionicons name="chevron-back" size={28} color="#1F2937" />
                </TouchableOpacity>
                <Text className="text-lg font-outfit-bold text-dark">Order Status</Text>
                <View className="w-10" />
            </View>

            <ScrollView className="flex-1 px-5 pt-6" showsVerticalScrollIndicator={false}>
                {/* Status Banner */}
                <View className="items-center mb-8">
                    <Text className="text-4xl font-outfit-bold text-dark tracking-tight">COOKING IN</Text>
                    <Text className="text-5xl font-outfit-bold text-primary italic -mt-2">PROGRESS</Text>
                </View>

                {/* Cooking Animation Placeholder */}
                <View className="items-center mb-8">
                    <View className="w-48 h-48 bg-primary/10 rounded-full items-center justify-center relative">
                        <View className="absolute top-4 right-4 bg-primary/20 rounded-lg p-2">
                            <Ionicons name="timer-outline" size={20} color="#F97316" />
                        </View>
                        <View className="bg-primary/30 w-24 h-24 rounded-full items-center justify-center">
                            <Ionicons name="flame" size={48} color="#F97316" />
                        </View>
                        <View className="absolute bottom-4 left-4">
                            <Ionicons name="restaurant-outline" size={24} color="#F97316" />
                        </View>
                    </View>
                </View>

                {/* Estimated Time */}
                <View className="items-center mb-8">
                    <Text className="text-7xl font-outfit-bold text-primary">{estimatedTime}</Text>
                    <Text className="text-xl font-outfit-bold text-primary -mt-2">Mins</Text>
                    <View className="flex-row items-center mt-2">
                        <Ionicons name="time-outline" size={18} color="#666" />
                        <Text className="text-gray-500 font-outfit ml-1">Estimated Time</Text>
                    </View>
                </View>

                {/* Progress Bar */}
                <View className="h-2 bg-gray-200 rounded-full mb-8 overflow-hidden">
                    <View
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${100 - (estimatedTime / 12) * 100}%` }}
                    />
                </View>

                {/* Order Details */}
                <View className="bg-white rounded-2xl p-5 border border-gray-100 mb-6">
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-gray-500 font-outfit text-sm">Order ID</Text>
                        <Text className="text-dark font-outfit-bold text-base">{orderId}</Text>
                    </View>
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-gray-500 font-outfit text-sm">Queue Position</Text>
                        <Text className="text-dark font-outfit-bold text-base">#{queuePosition}</Text>
                    </View>
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-gray-500 font-outfit text-sm">Payment Status</Text>
                        <View className={`px-3 py-1 rounded-full ${paymentMethod === 'now' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                            <Text className={`font-outfit-bold text-xs ${paymentMethod === 'now' ? 'text-green-600' : 'text-yellow-600'}`}>
                                {paymentMethod === 'now' ? 'PAID' : 'PAY LATER'}
                            </Text>
                        </View>
                    </View>
                    <View className="flex-row justify-between items-center">
                        <Text className="text-gray-500 font-outfit text-sm">Total</Text>
                        <Text className="text-primary font-outfit-bold text-lg">${total}</Text>
                    </View>
                </View>

                {/* Your Selection */}
                <Text className="text-xl font-outfit-bold text-dark mb-4">Your Selection</Text>
                {cartItems.map((item, index) => (
                    <View key={`${item.id}-${index}`} className="bg-white rounded-2xl p-4 mb-3 border border-gray-100 flex-row items-center">
                        <View className="border-2 border-primary w-10 h-10 rounded-xl items-center justify-center mr-4">
                            <Text className="text-primary font-outfit-bold text-sm">{item.quantity}x</Text>
                        </View>
                        <View className="flex-1">
                            <Text className="text-dark font-outfit-bold text-base">{item.name}</Text>
                            {item.mealFor && <Text className="text-gray-400 font-outfit text-xs mt-0.5">{item.mealFor}</Text>}
                        </View>
                        <Ionicons name="checkmark-circle" size={24} color="#22C55E" />
                    </View>
                ))}

                {/* Actions */}
                <View className="mt-6 mb-20">
                    <TouchableOpacity
                        onPress={handleDownloadInvoice}
                        className="bg-dark py-4 rounded-full items-center flex-row justify-center mb-4"
                    >
                        <Ionicons name="download-outline" size={20} color="white" />
                        <Text className="text-white font-outfit-bold text-base ml-2">Download Invoice</Text>
                    </TouchableOpacity>

                    {paymentMethod === 'later' && (
                        <TouchableOpacity className="bg-primary py-4 rounded-full items-center flex-row justify-center mb-4">
                            <Ionicons name="card-outline" size={20} color="white" />
                            <Text className="text-white font-outfit-bold text-base ml-2">Pay Now — ${total}</Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        onPress={goHome}
                        className="border-2 border-gray-200 py-4 rounded-full items-center"
                    >
                        <Text className="text-gray-500 font-outfit-bold text-base">Back to Home</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
