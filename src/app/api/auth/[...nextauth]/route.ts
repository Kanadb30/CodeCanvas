import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

// Read admin credentials from environment variables
const ADMIN_EMAIL = process.env.ADMIN_EMAIL!;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!;

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                // Verify environment variables are set
                if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
                    console.error('Admin credentials not configured in environment variables');
                    return null;
                }

                // Check if email matches
                if (credentials.email !== ADMIN_EMAIL) {
                    return null;
                }

                // Check if password matches (direct comparison since stored securely in env)
                if (credentials.password !== ADMIN_PASSWORD) {
                    return null;
                }

                // Return user object
                return {
                    id: '1',
                    email: ADMIN_EMAIL,
                    name: 'Kanad Bajpai',
                };
            },
        }),
    ],
    session: {
        strategy: 'jwt',
        maxAge: 24 * 60 * 60, // 24 hours
    },
    pages: {
        signIn: '/admin/login',
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.email = user.email;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.email = token.email as string;
            }
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
