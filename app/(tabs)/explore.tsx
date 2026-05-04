import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CUISINES = [
  { id: 'burger', name: 'Burger', emoji: '🍔' },
  { id: 'pizza', name: 'Pizza', emoji: '🍕' },
  { id: 'american', name: 'American', emoji: '🇺🇸' },
  { id: 'chinese', name: 'Chinese', emoji: '🥡' },
  { id: 'punjabi', name: 'Punjabi', emoji: '🍛' },
  { id: 'south-indian', name: 'South Indian', emoji: '🍚' },
  { id: 'mexican', name: 'Mexican', emoji: '🌮' },
  { id: 'italian', name: 'Italian', emoji: '🍝' },
];

const ALL_RESTAURANTS = [
  { id: 1, name: 'Neon Pizza', cuisine: 'pizza', cuisineLabel: 'Italian', distance: '0.2 miles', rating: 4.9, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2670&auto=format&fit=crop' },
  { id: 2, name: 'Electric Tacos', cuisine: 'mexican', cuisineLabel: 'Mexican', distance: '0.5 miles', rating: 4.7, image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=2670&auto=format&fit=crop' },
  { id: 3, name: 'Burger & Co', cuisine: 'burger', cuisineLabel: 'American', distance: '1.2 miles', rating: 4.5, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2700&auto=format&fit=crop' },
  { id: 4, name: 'Dragon Palace', cuisine: 'chinese', cuisineLabel: 'Chinese', distance: '0.8 miles', rating: 4.6, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=2692&auto=format&fit=crop' },
  { id: 5, name: 'Punjab Dhaba', cuisine: 'punjabi', cuisineLabel: 'Punjabi', distance: '1.5 miles', rating: 4.8, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=2736&auto=format&fit=crop' },
  { id: 6, name: 'Dosa Corner', cuisine: 'south-indian', cuisineLabel: 'South Indian', distance: '0.9 miles', rating: 4.4, image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=2680&auto=format&fit=crop' },
  { id: 7, name: 'Big Bite Burgers', cuisine: 'burger', cuisineLabel: 'American', distance: '0.3 miles', rating: 4.3, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2565&auto=format&fit=crop' },
  { id: 8, name: 'Pizza Paradise', cuisine: 'pizza', cuisineLabel: 'Italian', distance: '1.1 miles', rating: 4.7, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=2669&auto=format&fit=crop' },
];

export default function ExploreScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);

  const filteredRestaurants = ALL_RESTAURANTS.filter((restaurant) => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCuisine = selectedCuisine ? restaurant.cuisine === selectedCuisine : true;
    return matchesSearch && matchesCuisine;
  });

  const topRated = [...ALL_RESTAURANTS].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <SafeAreaView className="flex-1 bg-light" edges={['top']}>
      {/* Header */}
      <View className="px-6 py-4">
        <Text className="text-3xl font-outfit-bold text-dark">Explore</Text>
        <Text className="text-gray-500 font-outfit text-base mt-1">Find your favorite restaurants</Text>
      </View>

      {/* Search Bar */}
      <View className="px-6 mb-4">
        <View className="flex-row items-center bg-white rounded-full px-4 py-3 border border-gray-200">
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <TextInput
            className="flex-1 ml-3 font-outfit text-base text-dark"
            placeholder="Search restaurants..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Cuisine Tags */}
        <View className="px-6 mb-6">
          <Text className="text-lg font-outfit-bold text-dark mb-3">What do you want to eat?</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-6 px-6">
            <TouchableOpacity
              onPress={() => setSelectedCuisine(null)}
              className={`mr-3 px-4 py-2 rounded-full border-2 ${selectedCuisine === null ? 'bg-primary border-primary' : 'bg-white border-gray-200'}`}
            >
              <Text className={`font-outfit-bold text-sm ${selectedCuisine === null ? 'text-black' : 'text-dark'}`}>All</Text>
            </TouchableOpacity>
            {CUISINES.map((cuisine) => (
              <TouchableOpacity
                key={cuisine.id}
                onPress={() => setSelectedCuisine(cuisine.id)}
                className={`mr-3 px-4 py-2 rounded-full border-2 flex-row items-center ${selectedCuisine === cuisine.id ? 'bg-primary border-primary' : 'bg-white border-gray-200'}`}
              >
                <Text className="mr-1">{cuisine.emoji}</Text>
                <Text className={`font-outfit-bold text-sm ${selectedCuisine === cuisine.id ? 'text-white' : 'text-dark'}`}>{cuisine.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Top Rated Section */}
        {!selectedCuisine && searchQuery.length === 0 && (
          <View className="px-6 mb-6">
            <View className="flex-row items-center justify-between mb-4">
              <View>
                <Text className="text-xl font-outfit-bold text-dark">Top Rated</Text>
                <View className="h-1 w-10 bg-primary rounded-full mt-1" />
              </View>
              <View className="flex-row items-center">
                <Ionicons name="star" size={16} color="#F47B25" />
                <Text className="text-primary font-outfit-bold text-sm ml-1">Best of the best</Text>
              </View>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-6 px-6">
              {topRated.map((item) => (
                <Pressable
                  key={item.id}
                  className="mr-4 w-44"
                  onPress={() => router.push(`/menu/${item.id}`)}
                >
                  <View className="w-full h-32 rounded-2xl overflow-hidden bg-gray-200 mb-2 relative">
                    <Image source={{ uri: item.image }} className="w-full h-full" resizeMode="cover" />
                    <View className="absolute top-2 right-2 bg-primary px-2 py-0.5 rounded-full flex-row items-center">
                      <Ionicons name="star" size={10} color="white" />
                      <Text className="text-white font-outfit-bold text-xs ml-0.5">{item.rating}</Text>
                    </View>
                  </View>
                  <Text className="text-base font-outfit-bold text-dark" numberOfLines={1}>{item.name}</Text>
                  <Text className="text-gray-500 font-outfit text-xs">{item.cuisineLabel}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Restaurant List */}
        <View className="px-6 pb-8">
          <Text className="text-xl font-outfit-bold text-dark mb-4">
            {selectedCuisine ? `${CUISINES.find(c => c.id === selectedCuisine)?.name || ''} Restaurants` : 'All Restaurants'}
          </Text>
          {filteredRestaurants.length === 0 ? (
            <View className="items-center py-12">
              <Ionicons name="search-outline" size={48} color="#9CA3AF" />
              <Text className="text-gray-500 font-outfit text-base mt-4">No restaurants found</Text>
            </View>
          ) : (
            filteredRestaurants.map((item) => (
              <Pressable
                key={item.id}
                className="mb-4 bg-white rounded-2xl overflow-hidden border border-gray-100"
                onPress={() => router.push(`/menu/${item.id}`)}
              >
                <View className="flex-row">
                  <Image source={{ uri: item.image }} className="w-28 h-28" resizeMode="cover" />
                  <View className="flex-1 p-4 justify-center">
                    <Text className="text-lg font-outfit-bold text-dark">{item.name}</Text>
                    <Text className="text-gray-500 font-outfit text-sm mt-1">{item.cuisineLabel} • {item.distance}</Text>
                    <View className="flex-row items-center mt-2">
                      <View className="bg-primary/10 px-2 py-0.5 rounded-full flex-row items-center">
                        <Ionicons name="star" size={12} color="#F47B25" />
                        <Text className="text-primary font-outfit-bold text-xs ml-1">{item.rating}</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </Pressable>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
