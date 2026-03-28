import { APP_ROUTES } from "@/constants/routes/routes";
import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SignIn = () => {
  return (
    <View>
      <Text>SignIn</Text>
      <Link href={APP_ROUTES.SIGN_UP as any}>Sign Up</Link>
      <Link href={APP_ROUTES.HOME as any}>Home</Link>
    </View>
  );
};

export default SignIn;
