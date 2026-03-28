import { APP_ROUTES } from "@/constants/routes/routes";
import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const onboarding = () => {
  return (
    <View>
      <Text>onboarding</Text>
      <Link href={APP_ROUTES.HOME as any} className="mt-4 text-lg text-black">
        {" "}
        Home{" "}
      </Link>
    </View>
  );
};

export default onboarding;
