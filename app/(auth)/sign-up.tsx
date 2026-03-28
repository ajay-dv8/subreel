import { APP_ROUTES } from "@/constants/routes/routes";
import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SignUp = () => {
  return (
    <View>
      <Text>SignUp</Text>
      <Link href={APP_ROUTES.SIGN_IN as any}>Sign In</Link>
    </View>
  );
};

export default SignUp;
