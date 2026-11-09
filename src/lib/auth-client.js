import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
  fetchOptions: {
    auth: {
      type: "Bearer",
      token: () =>
        typeof window !== "undefined" ? localStorage.getItem("bearer_token") || "" : "",
    },
    onSuccess: (ctx) => {
      const authToken = ctx.response.headers.get("set-auth-token");
      if (authToken) localStorage.setItem("bearer_token", authToken);
    },
  },
});

export const { signIn, signUp, useSession } = authClient;