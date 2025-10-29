import { View, Text, Image, SafeAreaView, TouchableOpacity,  StatusBar, Platform, } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  // Evita que el contenido se oculte bajo la barra superior del sistema
  const topPadding = Platform.OS === "android" ? StatusBar.currentHeight || 30 : 0;

  return (
    <SafeAreaView className="flex-1 bg-yellow-400">
      {/* HEADER */}
      <View
        className="w-full items-start px-4 pb-2"
        style={{ paddingTop: topPadding + 10 }}
      >
        <TouchableOpacity
          onPress={() => router.push("/")}
          className="flex-row items-center bg-white/90 rounded-full px-4 py-2 shadow-md"
          activeOpacity={0.8}
        >
          <View className="bg-yellow-500 w-8 h-8 rounded-full items-center justify-center mr-2">
            <Text className="text-white text-lg">←</Text>
          </View>
          <Text className="text-yellow-700 font-bold text-base">Volver</Text>
        </TouchableOpacity>
      </View>

      {/* CONTENIDO */}
      <View className="flex-1 justify-center px-8">
        <View className="items-center mb-8">
          <Text className="text-7xl mb-4">⚡</Text>
          <Text className="text-4xl font-extrabold text-gray-800 font-[Poppins] text-center">
            ¡Hola Entrenador!
          </Text>
          <Text className="text-gray-700 text-lg mt-3 text-center font-[Poppins]">
            Tu aventura está por comenzar
          </Text>
        </View>

        {/* CUADRO CENTRAL */}
        <View className="bg-white rounded-3xl p-8 mb-8 items-center shadow-xl">
          <Image
            source={{
              uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
            }}
            style={{ width: 120, height: 120 }}
            resizeMode="contain"
          />
          <Text className="text-2xl font-bold text-gray-800 mt-4 font-[Poppins]">
            Bulbasaur
          </Text>
          <Text className="text-gray-500 text-base mt-1 font-[Poppins]">
            Y muchos más...
          </Text>
        </View>

        {/* BOTÓN */}
        <TouchableOpacity
          onPress={() => router.push("/Registre")}
          className="bg-red-500 rounded-2xl py-4 px-6 flex-row items-center justify-center shadow-md active:scale-95"
          activeOpacity={0.85}
        >
          <Text className="text-white text-lg font-bold font-[Poppins]">
            Abrir Pokédex
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}