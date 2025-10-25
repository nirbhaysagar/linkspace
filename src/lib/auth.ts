import NextAuth from "next-auth";
import { NextAuthOptions } from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
// import GoogleProvider  from "next-auth/providers/google";  // Commented out for now
import GithubProvider from "next-auth/providers/github";
import { db } from "@/lib/db";

export const authOptions = {
    //connecting next js with authnextjs and prisma
    adapter: PrismaAdapter(db),
    providers: [
        //google provider - commented out for now
        // GoogleProvider({
        //     clientId: process.env.GOOGLE_CLIENT_ID!,
        //     clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        // }),
        //github provider
        GithubProvider({
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        }),
    ],
    //session management
    session: {
        strategy: "database" as const,
    },
    //pages
    pages: {
        signIn: "/login",
        signOut: "/logout",
    },
    callbacks: {
        session: async({session, user}: any) =>{
            if(session?.user) {
                session.user.id = user.id;
            }
            return session;
        },
    },
}

const handler = NextAuth(authOptions);

// Export the auth function for use in middleware
export const auth = handler.auth;

export { handler as GET, handler as POST };