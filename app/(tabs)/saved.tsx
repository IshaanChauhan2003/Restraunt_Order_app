import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SAVED_RESTAURANTS = [
    {
        id: 1,
        name: 'Neon Pizza',
        cuisine: 'Italian',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2670&auto=format&fit=crop',
    },
    {
        id: 2,
        name: 'Electric Tacos',
        cuisine: 'Mexican',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=2670&auto=format&fit=crop',
    },
];

const QUICK_ORDER_MEALS = [
    {
        id: 1,
        restaurantId: 1,
        restaurantName: 'Neon Pizza',
        itemName: 'Double Cheese Margherita',
        price: 12.99,
        selection: 'Large',
        mealFor: 'John',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=2669&auto=format&fit=crop',
    },
    {
        id: 2,
        restaurantId: 3,
        restaurantName: 'Burger & Co',
        itemName: 'Classic Bacon Burger',
        price: 9.50,
        selection: 'Meal Combo',
        mealFor: 'Me',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2700&auto=format&fit=crop',
    },
];

export default function SavedScreen() {
    const router = useRouter();

    const handleQuickOrder = (meal: typeof QUICK_ORDER_MEALS[0]) => {
        // Navigate to cart with pre-selected item
        // In a real app, we'd add it to the state first
        router.push({
            pathname: '/cart',
            params: {
                prefilledItem: JSON.stringify({
                    id: meal.id,
                    name: meal.itemName,
                    price: meal.price,
                    restaurantName: meal.restaurantName,
                    quantity: 1,
                    selection: meal.selection,
                    mealFor: meal.mealFor
                })
            }
        });
    };

    return (
        <SafeAreaView className="flex-1 bg-light" edges={['top']}>
            <View className="px-6 py-4">
                <Text className="text-3xl font-outfit-bold text-dark">Saved</Text>
                <Text className="text-gray-500 font-outfit text-base mt-1">Your favorites & quick orders</Text>
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Favorite Restaurants */}
                <View className="mb-8">
                    <View className="px-6 flex-row items-center justify-between mb-4">
                        <Text className="text-xl font-outfit-bold text-dark">Favorite Restaurants</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pl-6">
                        {SAVED_RESTAURANTS.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                className="mr-4 w-48"
                                onPress={() => router.push(`/menu/${item.id}`)}
                            >
                                <View className="w-full h-32 rounded-2xl overflow-hidden bg-gray-200 mb-2 relative">
                                    <Image source={{ uri: item.image }} className="w-full h-full" resizeMode="cover" />
                                    <View className="absolute top-2 right-2 bg-white/90 px-2 py-0.5 rounded-full flex-row items-center shadow-sm">
                                        <Ionicons name="star" size={12} color="#F47B25" />
                                        <Text className="text-dark font-outfit-bold text-xs ml-0.5">{item.rating}</Text>
                                    </View>
                                </View>
                                <Text className="text-base font-outfit-bold text-dark" numberOfLines={1}>{item.name}</Text>
                                <Text className="text-gray-500 font-outfit text-xs">{item.cuisine}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Quick Order Meals */}
                <View className="px-6 pb-8">
                    <View className="flex-row items-center justify-between mb-4">
                        <View>
                            <Text className="text-xl font-outfit-bold text-dark">Quick Order</Text>
                            <View className="h-1 w-8 bg-primary rounded-full mt-1" />
                        </View>
                        <Text className="text-gray-400 font-outfit text-xs">Pre-selected meals</Text>
                    </View>

                    {QUICK_ORDER_MEALS.map((meal) => (
                        <View
                            key={meal.id}
                            className="mb-4 bg-white rounded-2xl overflow-hidden border border-gray-100 flex-row p-3 shadow-sm"
                        >
                            <Image source={{ uri: meal.image }} className="w-24 h-24 rounded-xl" resizeMode="cover" />
                            <View className="flex-1 ml-4 justify-between">
                                <View>
                                    <Text className="text-gray-400 font-outfit text-xs mb-0.5">{meal.restaurantName}</Text>
                                    <Text className="text-lg font-outfit-bold text-dark" numberOfLines={1}>{meal.itemName}</Text>
                                    <Text className="text-gray-500 font-outfit text-sm">{meal.selection} • For {meal.mealFor}</Text>
                                </View>
                                <View className="flex-row items-center justify-between">
                                    <Text className="text-primary font-outfit-bold text-lg">${meal.price.toFixed(2)}</Text>
                                    <TouchableOpacity
                                        onPress={() => handleQuickOrder(meal)}
                                        className="bg-primary px-4 py-2 rounded-full flex-row items-center"
                                        style={{ shadowColor: '#F47B25', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8 }}
                                    >
                                        <Ionicons name="flash" size={14} color="white" className="mr-1" />
                                        <Text className="text-white font-outfit-bold text-xs">ORDER NOW</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    ))}

                    {/* Add More Note */}
                    <TouchableOpacity className="border-2 border-dashed border-gray-200 rounded-2xl p-6 items-center justify-center mt-2">
                        <Ionicons name="add-circle-outline" size={32} color="#9CA3AF" />
                        <Text className="text-gray-400 font-outfit-medium mt-2">Add your regular favorites here</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
