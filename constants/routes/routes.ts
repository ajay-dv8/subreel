export const APP_ROUTES = {
  HOME: `/`,
  ONBOARDING: `/onboarding`,
  // SUBSCRIPTION_DETAILS: `/subscriptions/[id]`,

  // AUTH ROUTES
  SIGN_IN: `/(auth)/sign-in`,
  SIGN_UP: `/(auth)/sign-up`,

  // TAB ROUTES
  INSIGHTS: `/(tabs)/insights`,
  PROFILE: `/(tabs)/profile`,
  SETTINGS: `/(tabs)/settings`,
  SUBSCRIPTIONS: `/(tabs)/subscriptions`,

  spotify_sub: `/(tabs)/subscriptions/spotify`,
} as const;

export type AppRoute = (typeof APP_ROUTES)[keyof typeof APP_ROUTES];
