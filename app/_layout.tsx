// app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // глобально убираем стандартный верхний хедер
      }}
    >
      {/* Первый экран — splash */}
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* Дальше ты добавишь остальные экраны, например: */}
      {/* <Stack.Screen name="language" options={{ headerShown: false }} /> */}
      {/* <Stack.Screen name="(auth)" /> */}
      {/* <Stack.Screen name="(main)" /> */}
    </Stack>
  );
}
