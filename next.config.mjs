import { createCivicAuthPlugin } from "@civic/auth-web3/nextjs"

const nextConfig = {
	turbopack: {
		/* config options here */
	},
};

const withCivicAuth = createCivicAuthPlugin({
  clientId: process.env.NEXT_PUBLIC_CIVIC_AUTH_CLIENT_ID,
  loginSuccessUrl: "/dashboard",  // Redirect after successful login
  loginUrl: "/auth",              // Where to redirect if not logged in
});

export default withCivicAuth(nextConfig);
