import {View,Text,FlatList,Image,ActivityIndicator,TouchableOpacity, SafeAreaView,  StatusBar,  Platform } from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";

interface Pokemon {
  name: string;
  url: string;
}

export default function Registre() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const topPadding = Platform.OS === "android" ? StatusBar.currentHeight || 30 : 0;

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
        const data = await res.json();
        setPokemons(data.results);
      } catch (error) {
        alert("Error al cargar la Pokédex");
      } finally {
        setLoading(false);
      }
    };
    fetchPokemons();
  }, []);

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-blue-500">
        <View className="flex-1 justify-center items-center">
          <View className="bg-white rounded-full w-32 h-32 items-center justify-center mb-6 shadow-lg">
            <Text className="text-8xl">🔴</Text>
          </View>
          <ActivityIndicator size="large" color="#FFFFFF" />
          <Text className="text-white mt-4 text-xl font-semibold">
            Cargando Pokédex...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-blue-500">
      {/* BOTÓN VOLVER */}
      <View
        className="w-full items-start px-6 pb-2"
        style={{ paddingTop: topPadding + 10 }}
      >
        <TouchableOpacity
          onPress={() => router.push("/")}
          className="bg-white rounded-full px-5 py-3 flex-row items-center shadow-lg"
          activeOpacity={0.8}
        >
          <Text className="text-blue-600 text-2xl mr-2">←</Text>
          <Text className="text-blue-600 font-bold text-base">Volver</Text>
        </TouchableOpacity>
      </View>

      {/* ENCABEZADO */}
      <View className="px-6 mb-4">
        <Text className="text-5xl font-bold text-white mb-2">Mi Pokédex</Text>
        <Text className="text-white/90 text-lg">
          {pokemons.length} Pokémon capturados
        </Text>
      </View>

      {/* LISTA */}
      <View className="flex-1 bg-white rounded-t-3xl pt-6">
        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => {
            const pokemonId = item.url.split("/")[6];
            return (
              <TouchableOpacity
                className="bg-blue-50 rounded-2xl p-5 mx-5 mb-4 flex-row items-center"
                activeOpacity={0.8}
              >
                <View className="bg-white rounded-2xl p-3 mr-4 shadow-sm">
                  <Image
                    source={{
                      uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`,
                    }}
                    style={{ width: 70, height: 70 }}
                    resizeMode="contain"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-blue-600 text-sm font-bold mb-1">
                    #{pokemonId.padStart(3, "0")}
                  </Text>
                  <Text className="text-gray-800 text-2xl font-bold capitalize">
                    {item.name}
                  </Text>
                </View>
                <Text className="text-blue-400 text-3xl">›</Text>
              </TouchableOpacity>
            );
          }}
          contentContainerStyle={{ paddingBottom: 110 }}
          showsVerticalScrollIndicator={false}
        />

        {/* BOTÓN ACTUALIZAR */}
        <TouchableOpacity
          onPress={() => alert("¡Pokédex actualizada!")}
          className="bg-red-500 mx-6 mb-6 rounded-2xl py-4 flex-row items-center justify-center shadow-md active:scale-95"
          activeOpacity={0.85}
        >
          <Text className="text-white text-lg font-bold font-[Poppins]">
            Actualizar Pokédex
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}