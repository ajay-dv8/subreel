import { APP_ROUTES } from "@/constants/routes/routes";
import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SubscriptionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>SubscriptionDetails: {id}</Text>

      <Link href={APP_ROUTES.HOME as any} className="mt-4 text-lg text-black">
        Home
      </Link>
    </View>
  );
};

export default SubscriptionDetails;
