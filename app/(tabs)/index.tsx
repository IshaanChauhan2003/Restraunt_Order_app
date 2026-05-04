import { Ionicons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const NEARBY_FAVORITES = [
  {
    id: 1,
    name: 'Neon Pizza',
    cuisine: 'Italian',
    distance: '0.2 miles',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2670&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Electric Tacos',
    cuisine: 'Mexican',
    distance: '0.5 miles',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=2670&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Burger & Co',
    cuisine: 'American',
    distance: '1.2 miles',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2700&auto=format&fit=crop',
  },
];

export default function HomeScreen() {
  const router = useRouter();

  const handleScanPress = () => {
    router.push('/menu/1');
  };

  return (
    <SafeAreaView className="flex-1 bg-light" edges={['top']}>
      <StatusBar style="dark" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4">
        <View className="flex-row items-center space-x-2">
          <View className="bg-primary rounded-full p-1">
            <Ionicons name="restaurant" size={20} color="white" />
          </View>
          <Text className="text-xl font-outfit-bold text-dark">ORDER UP</Text>
        </View>

        {/* Account Button with Solid Black Shadow */}
        <View className="relative">
          {/* Shadow Layer */}
          <View className="absolute top-1 left-1 w-10 h-10 bg-black rounded-full" />
          {/* Button Layer */}
          <TouchableOpacity className="bg-white p-2 rounded-full border border-black">
            <MaterialCommunityIcons name="account" size={24} color="black" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View className="mt-6 mb-8">
          <Text className="text-primary font-outfit-bold text-sm tracking-widest uppercase mb-2">Are you</Text>
          <Text className="text-6xl italic font-bold text-black -ml-1">HUNGRY?</Text>
          <Text className="text-gray-500 font-outfit text-lg mt-2">
            Find your table and let{"\n"}the feast begin.
          </Text>
        </View>

        {/* Scan QR Button */}
        <View className="items-center justify-center my-6">
          <View className="w-full aspect-square max-w-[300px] items-center justify-center relative">
            {/* Blue Corner Brackets */}
            <View className="absolute top-0 left-0 w-10 h-10 border-l-4 border-t-4 border-blue-500 rounded-tl-xl" />
            <View className="absolute top-0 right-0 w-10 h-10 border-r-4 border-t-4 border-blue-500 rounded-tr-xl" />
            <View className="absolute bottom-0 left-0 w-10 h-10 border-l-4 border-b-4 border-blue-500 rounded-bl-xl" />
            <View className="absolute bottom-0 right-0 w-10 h-10 border-r-4 border-b-4 border-blue-500 rounded-br-xl" />

            {/* Blue dashed border lines */}
            <View className="absolute top-1 left-12 right-12 h-0 border-t-2 border-dashed border-blue-400" />
            <View className="absolute bottom-1 left-12 right-12 h-0 border-t-2 border-dashed border-blue-400" />
            <View className="absolute left-1 top-12 bottom-12 w-0 border-l-2 border-dashed border-blue-400" />
            <View className="absolute right-1 top-12 bottom-12 w-0 border-l-2 border-dashed border-blue-400" />

            {/* Background blob shape */}
            <View className="absolute w-56 h-56 bg-blue-50 rounded-full" style={{ transform: [{ rotate: '-15deg' }, { scaleX: 1.2 }] }} />

            {/* Blue Shadow Circle */}
            <View className="absolute w-48 h-48 bg-blue-500 rounded-full z-5" style={{ top: '48%', left: '50%', transform: [{ translateX: -88 }, { translateY: -80 }] }} />

            {/* Orange Circle Button */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={handleScanPress}
              className="w-48 h-48 bg-primary border-2 border-black rounded-full items-center justify-center z-10"
            >
              <MaterialCommunityIcons name="qrcode-scan" size={50} color="#1F2937" />
              <Text style={{ fontFamily: 'Outfit_700Bold', fontSize: 16, color: '#1F2937', marginTop: 8, letterSpacing: 1 }}>SCAN TABLE QR</Text>
            </TouchableOpacity>

            {/* Start Ordering Button */}
            <View className="absolute bottom-4 z-20 bg-white px-6 py-2.5 rounded-full border border-gray-800">
              <Text style={{ fontFamily: 'Outfit_700Bold', fontSize: 10, color: '#1F2937', letterSpacing: 0.5 }}>START ORDERING</Text>
            </View>
          </View>
        </View>

        {/* Nearby Favorites */}
        <View className="mb-8">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-2xl font-outfit-bold text-dark">Nearby Favorites</Text>
              <View className="h-1 w-12 bg-primary rounded-full mt-1" />
            </View>
            <TouchableOpacity>
              <Text className="text-primary font-outfit-medium flex-row items-center">
                See all <Ionicons name="arrow-forward" size={16} />
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-6 px-6">
            {NEARBY_FAVORITES.map((item) => (
              <Pressable
                key={item.id}
                className="mr-5 w-60"
                onPress={() => router.push(`/menu/${item.id}`)}
              >
                <View className="w-full h-40 rounded-3xl overflow-hidden bg-gray-200 mb-3 relative">
                  <Image source={{ uri: item.image }} className="w-full h-full" resizeMode="cover" />
                  <View className="absolute top-3 right-3 bg-blue-600 px-2 py-1 rounded-full flex-row items-center">
                    <Text className="text-white font-outfit-bold text-xs">{item.rating}</Text>
                    <Ionicons name="star" size={10} color="white" className="ml-1" />
                  </View>
                </View>
                <Text className="text-lg font-outfit-bold text-dark">{item.name}</Text>
                <Text className="text-gray-500 font-outfit text-sm">{item.cuisine} • {item.distance}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
