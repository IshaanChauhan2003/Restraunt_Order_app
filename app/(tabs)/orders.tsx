import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OrdersScreen() {
    return (
        <SafeAreaView className="flex-1 bg-light" edges={['top']}>
            <View className="px-6 py-4">
                <Text className="text-3xl font-outfit-bold text-dark">Orders</Text>
                <Text className="text-gray-500 font-outfit text-base mt-1">Track your order history</Text>
            </View>

            <View className="flex-1 items-center justify-center px-6">
                <View className="bg-primary/10 p-6 rounded-full mb-4">
                    <Ionicons name="receipt-outline" size={48} color="#F47B25" />
                </View>
                <Text className="text-xl font-outfit-bold text-dark text-center">No orders yet</Text>
                <Text className="text-gray-500 font-outfit text-base text-center mt-2">
                    Your order history will appear here once you place your first order.
                </Text>
            </View>
        </SafeAreaView>
    );
}
