import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "USER" | "ADMIN";
      plan: "FREE" | "PRO" | "BUSINESS" | "ENTERPRISE";
    } & DefaultSession["user"];
  }

  interface User {
    role: "USER" | "ADMIN";
    plan: "FREE" | "PRO" | "BUSINESS" | "ENTERPRISE";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "USER" | "ADMIN";
    plan: "FREE" | "PRO" | "BUSINESS" | "ENTERPRISE";
  }
}
