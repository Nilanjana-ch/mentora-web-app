import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { bearer } from "better-auth/plugins";



const client = new MongoClient(process.env.AUTH_DB_URI);
await client.connect();


const db = client.db("mentora");


export const auth = betterAuth({
  plugins: [bearer()],
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: { 
    google: { 
            clientId: process.env.GOOGLE_CLIENT_ID, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET, 
        },
  },
  database: mongodbAdapter(db, {
    client,
  }),
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "student",
        input: true, // allows the client to set this value on sign up
      },
    },
  },
  //...
});
