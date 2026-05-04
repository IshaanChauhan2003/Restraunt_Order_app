import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Mock Restaurant Data
const RESTAURANTS: Record<string, { name: string; tableId: string; categories: Category[] }> = {
    '1': {
        name: 'Neon Pizza',
        tableId: '04',
        categories: [
            {
                name: 'BURGERS',
                items: [
                    { id: 'b1', name: 'Classic Cheesy', price: 14.00, description: 'Juicy beef, aged cheddar, pickles, secret sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2700&auto=format&fit=crop' },
                    { id: 'b2', name: 'Smash Burger', price: 16.50, description: 'Double smashed patty, onions, house sauce.', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2565&auto=format&fit=crop' },
                ],
            },
            {
                name: 'DRINKS',
                items: [
                    { id: 'd1', name: 'Craft Funk Cola', price: 4.50, description: 'Hand-crafted cola with natural botanicals.', image: 'https://images.unsplash.com/photo-1601924287811-e34de5d17476?q=80&w=2574&auto=format&fit=crop' },
                    { id: 'd2', name: 'Iced Tea', price: 3.50, description: 'Refreshing lemon iced tea.', image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?q=80&w=2564&auto=format&fit=crop' },
                ],
            },
            {
                name: 'SIDES',
                items: [
                    { id: 's1', name: 'Truffle Fries', price: 8.00, description: 'Crispy fries with truffle oil and parmesan.', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=2525&auto=format&fit=crop' },
                    { id: 's2', name: 'Crispy Gyoza', price: 9.50, description: 'Pan-fried dumplings, side of chili oil.', image: 'https://images.unsplash.com/photo-1541696490-8744a5dc0228?q=80&w=2670&auto=format&fit=crop' },
                ],
            },
        ],
    },
    '2': {
        name: 'Electric Tacos',
        tableId: '12',
        categories: [
            {
                name: 'TACOS',
                items: [
                    { id: 't1', name: 'Carne Asada', price: 5.00, description: 'Grilled steak, onions, cilantro.', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=2670&auto=format&fit=crop' },
                    { id: 't2', name: 'Al Pastor', price: 4.50, description: 'Marinated pork, pineapple, salsa verde.', image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?q=80&w=2694&auto=format&fit=crop' },
                ],
            },
        ],
    },
    '3': {
        name: 'Burger & Co',
        tableId: '08',
        categories: [
            {
                name: 'BURGERS',
                items: [
                    { id: 'bc1', name: 'The Original', price: 12.00, description: 'Our classic burger.', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2672&auto=format&fit=crop' },
                ],
            },
        ],
    },
};

interface MenuItem {
    id: string;
    name: string;
    price: number;
    description: string;
    image: string;
}

interface Category {
    name: string;
    items: MenuItem[];
}

export interface CartItem extends MenuItem {
    quantity: number;
    mealFor: string;
}

// Cart Context (simplified, in a real app use a proper state manager)
// For this demo, we will use a simple local state and pass it via navigation params

export default function MenuScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const restaurant = RESTAURANTS[id || '1'] || RESTAURANTS['1'];
    const [selectedCategory, setSelectedCategory] = useState(restaurant.categories[0]?.name || '');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [mealFor, setMealFor] = useState('');

    const currentCategory = restaurant.categories.find((c) => c.name === selectedCategory);

    const handleAddToCart = (item: MenuItem) => {
        setSelectedItem(item);
        setQuantity(1);
        setMealFor('');
        setModalVisible(true);
    };

    const confirmSelection = () => {
        if (selectedItem) {
            const existingIndex = cart.findIndex((i) => i.id === selectedItem.id && i.mealFor === mealFor);
            if (existingIndex > -1) {
                const newCart = [...cart];
                newCart[existingIndex].quantity += quantity;
                setCart(newCart);
            } else {
                setCart([...cart, { ...selectedItem, quantity, mealFor }]);
            }
        }
        setModalVisible(false);
    };

    const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const goToCart = () => {
        // Navigate to cart and pass cart data (simplified)
        // In a real app, use Context or a state management library
        router.push({ pathname: '/cart', params: { cartData: JSON.stringify(cart), restaurantName: restaurant.name, tableId: restaurant.tableId } });
    };

    return (
        <SafeAreaView className="flex-1 bg-light" edges={['top']}>
            {/* Header */}
            <View className="flex-row items-center justify-between px-5 py-3 border-b border-gray-100 bg-white">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <Ionicons name="chevron-back" size={28} color="#1F2937" />
                </TouchableOpacity>
                <View className="flex-row items-center space-x-2">
                    <View className="bg-primary/20 rounded-full p-1.5">
                        <Ionicons name="restaurant" size={18} color="#F97316" />
                    </View>
                    <Text className="text-lg font-outfit-bold text-dark">TABLE #{restaurant.tableId}</Text>
                </View>
                <TouchableOpacity className="p-2 -mr-2">
                    <Ionicons name="search" size={24} color="#1F2937" />
                </TouchableOpacity>
            </View>

            {/* Category Tabs */}
            <View className="px-5 py-3 bg-white">
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {restaurant.categories.map((cat) => (
                        <TouchableOpacity
                            key={cat.name}
                            onPress={() => setSelectedCategory(cat.name)}
                            className={`px-5 py-2.5 rounded-full mr-3 ${selectedCategory === cat.name ? 'bg-primary' : 'bg-gray-100'}`}
                        >
                            <Text className={`font-outfit-bold text-sm ${selectedCategory === cat.name ? 'text-white' : 'text-dark'}`}>
                                {cat.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Menu Items */}
            <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: cart.length > 0 ? 120 : 20 }}>
                <Text className="text-4xl font-outfit-bold text-dark tracking-tight italic mb-6">{selectedCategory}</Text>
                {currentCategory?.items.map((item) => (
                    <View key={item.id} className="mb-6 rounded-3xl overflow-hidden bg-dark shadow-lg">
                        <Image source={{ uri: item.image }} className="w-full h-48" resizeMode="cover" />
                        <View className="p-4">
                            <View className="flex-row justify-between items-start">
                                <Text className="text-xl font-outfit-bold text-white flex-1 mr-2">{item.name}</Text>
                                <View className="bg-primary/20 px-3 py-1.5 rounded-md">
                                    <Text className="text-primary font-outfit-bold text-base">${item.price.toFixed(2)}</Text>
                                </View>
                            </View>
                            <Text className="text-gray-400 font-outfit text-sm mt-1 mb-3">{item.description}</Text>
                            <TouchableOpacity
                                onPress={() => handleAddToCart(item)}
                                className="bg-primary/80 py-3 rounded-full items-center"
                            >
                                <Text className="text-dark font-outfit-bold text-sm">+ ADD TO OVEN</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* View Order Button */}
            {cart.length > 0 && (
                <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 py-4 pb-8 flex-row justify-between items-center">
                    <View>
                        <Text className="text-gray-500 font-outfit text-xs">YOUR OVEN</Text>
                        <Text className="text-dark font-outfit-bold text-lg">{cart.reduce((a, i) => a + i.quantity, 0)} items</Text>
                    </View>
                    <TouchableOpacity onPress={goToCart} className="bg-primary px-6 py-3 rounded-full flex-row items-center">
                        <Text className="text-white font-outfit-bold text-base mr-2">VIEW ORDER</Text>
                        <Text className="text-white font-outfit-bold text-base">${cartTotal.toFixed(2)}</Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* Add to Cart Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View className="flex-1 justify-end bg-black/50">
                    <View className="bg-white rounded-t-[32px] p-6 pb-10">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-2xl font-outfit-bold text-dark tracking-tight">ADD TO CART</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)} className="p-1">
                                <Ionicons name="close-circle" size={32} color="#ccc" />
                            </TouchableOpacity>
                        </View>

                        <Text className="text-gray-500 font-outfit-bold text-sm mb-2 tracking-widest">QUANTITY</Text>
                        <View className="flex-row items-center justify-center mb-6">
                            <TouchableOpacity
                                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                                className="bg-primary w-12 h-12 rounded-full items-center justify-center border-2 border-b-4 border-r-4 border-black"
                            >
                                <Ionicons name="remove" size={28} weight="bold" color="black" />
                            </TouchableOpacity>
                            <Text className="text-4xl font-outfit-bold text-dark mx-8">{String(quantity).padStart(2, '0')}</Text>
                            <TouchableOpacity
                                onPress={() => setQuantity(quantity + 1)}
                                className="bg-primary w-12 h-12 rounded-full items-center justify-center border-2 border-b-4 border-r-4 border-black"
                            >
                                <Ionicons name="add" size={28} weight="bold" color="black" />
                            </TouchableOpacity>
                        </View>

                        <Text className="text-gray-500 font-outfit-bold text-sm mb-2 tracking-widest">MEAL FOR (NAME)</Text>
                        <TextInput
                            className="bg-gray-100 rounded-full px-6 py-4 font-outfit text-base text-dark mb-6"
                            placeholder="E.G. BIG DAVE"
                            placeholderTextColor="#aaa"
                            value={mealFor}
                            onChangeText={setMealFor}
                        />

                        <TouchableOpacity onPress={confirmSelection} className="bg-primary py-4 rounded-full items-center border-2 border-black border-b-4 border-r-4">
                            <Text className="text-black font-outfit-bold text-base tracking-wider">CONFIRM SELECTION</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
