import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
	appId: "com.example.app",
	appName: "apk",
	webDir: "www",
	server: {
		cleartext: true, // ✅ allow HTTP
		androidScheme: "http", // ✅ ensure HTTP scheme
	},
};

export default config;
