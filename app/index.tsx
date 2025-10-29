import { View, Text, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import "../global.css";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-gradient-to-b from-red-500 to-yellow-400 justify-center items-center px-6">
      {/* CONTENEDOR PRINCIPAL */}
      <View className="bg-white/90 rounded-3xl shadow-2xl p-8 w-full max-w-md items-center">
        {/* LOGO */}
        <View className="items-center mb-6">
          <View className="bg-blue-500 w-20 h-20 rounded-full border-4 border-blue-700 shadow-lg mb-4" />
          <Text className="text-5xl font-extrabold text-yellow-500 font-[Poppins] tracking-wider">
            Pokédex
          </Text>
          <Text className="text-gray-700 text-lg font-medium mt-1 font-[Poppins] text-center">
            ¡Atrapa todos los Pokémon!
          </Text>
        </View>

        {/* IMAGEN CENTRAL */}
        <View className="items-center my-6">
          <Image
            source={{
              uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
            }}
            style={{ width: 140, height: 140 }}
            resizeMode="contain"
          />
          <Text className="text-yellow-500 text-3xl font-extrabold mt-2 font-[Poppins]">
            Pikachu
          </Text>
          <Text className="text-gray-600 text-sm font-[Poppins]">
            #025 • Tipo Eléctrico
          </Text>
        </View>

        {/* BOTONES */}
        <View className="w-full mt-4 space-y-4">
          <TouchableOpacity
            onPress={() => router.push("/Login")}
            className="bg-blue-600 rounded-2xl py-4 px-6 flex-row items-center justify-center shadow-md active:scale-95"
            activeOpacity={0.85}
          >
            <Text className="text-white text-lg font-bold font-[Poppins]">
              Comenzar Aventura
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/Registre")}
            className="bg-red-500 rounded-2xl py-4 px-6 flex-row items-center justify-center shadow-md active:scale-95"
            activeOpacity={0.85}
          >
            <Text className="text-white text-lg font-bold font-[Poppins]">
              Explorar Pokédex
            </Text>
          </TouchableOpacity>
        </View>

        {/* PIE DE PÁGINA */}
        <Text className="text-gray-400 font-[Poppins] text-xs mt-8 text-center">
          Desarrollado con ❤️ por ti
        </Text>
      </View>
    </View>
  );
}