import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { nextCookies } from "better-auth/next-js"
import { db } from "@/drizzle/db"
import * as schema from "@/drizzle/schema"

export const auth = betterAuth({
 database: drizzleAdapter(db, {
  provider: "pg",
  schema
 }),
 baseURL: process.env.BETTER_AUTH_URL,
 emailAndPassword: {
  enabled: true,
  requireEmailVerification: false
 },
 socialProviders: {
  google: {
   clientId: process.env.GOOGLE_CLIENT_ID as string,
   clientSecret: process.env.GOOGLE_CLIENT_SECRET as string
  }
 },
 session: {
  cookieCache: {
   enabled: true,
   maxAge: 60
  }
 },
 plugins: [nextCookies()]
})