import { APP_ROUTES } from "@/constants/routes/routes";
import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>

      <Link
        href={"/onboarding"}
        className="mt-4 rounded p-4 text-white text-lg bg-black"
      >
        onboarding
      </Link>
      <Link
        href={APP_ROUTES.SIGN_UP as any}
        className="mt-4 rounded p-4 text-white text-lg bg-black"
      >
        SignUp
      </Link>
      <Link
        href={APP_ROUTES.SIGN_IN as any}
        className="mt-4 rounded p-4 text-white text-lg bg-black"
      >
        SignIn
      </Link>

      <Link href={APP_ROUTES.spotify_sub as any}>spotify Subscription</Link>

      <Link
        href={{
          pathname: "/subscriptions/[id]",
          params: { id: "claude" },
        }}
      >
        claude Subscription
      </Link>
    </View>
  );
}
