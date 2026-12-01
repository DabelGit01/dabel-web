import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "Dabel Resources Ventures Limited",
		short_name: "Dabel",
		description: "Integrated marine logistics, procurement and environmental solutions.",
		start_url: "/",
		display: "standalone",
		background_color: "#1C1C3A",
		theme_color: "#1C1C3A",
		icons: [
			{ src: "/assets/android-chrome-192x192.png", type: "image/png", sizes: "192x192" },
			{ src: "/assets/android-chrome-512x512.png", type: "image/png", sizes: "512x512" },
			{ src: "/assets/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
			{ src: "/assets/favicon-32x32.png", type: "image/png", sizes: "32x32" },
			{ src: "/assets/favicon-16x16.png", type: "image/png", sizes: "16x16" },
		],
	};
}
