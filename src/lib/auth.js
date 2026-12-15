import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { bearer } from "better-auth/plugins";
import { APIError } from "better-auth/api";


const client = new MongoClient(process.env.AUTH_DB_URI);
await client.connect();


const db = client.db(process.env.AUTH_DB_NAME || "mentora");

export const auth = betterAuth({
  plugins: [bearer()],

   rateLimit: {
    enabled: process.env.E2E_NO_RATE_LIMIT !== "1",
    window: 60,
    max: 60,
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-up/email": { window: 60, max: 3 },
    },
  },

  emailAndPassword: {
    enabled: true,
  },
  database: mongodbAdapter(db, {
    client,
  }),

  databaseHooks: {
  user: {
    create: {
      before: async (user) => {
        const role = String(user.role || "student").toLowerCase();
        if (!["student", "teacher", "alumni"].includes(role)) {
          throw new APIError("BAD_REQUEST", { message: "Invalid role." });
        }
        return { data: user };
      },
    },
  },
},

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "Student",
        input: true, // allows the client to set this value on sign up
      },
    },
  },
  //...
});