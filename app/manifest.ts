import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Recipes — Claude",
    short_name: "Recipes",
    description:
      "A typographic recipe index. Set in IBM Plex Mono. No images, no ornament — just numbers, names, and method.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f1ede4",
    theme_color: "#f1ede4",
    // iOS installs use the auto-emitted <link rel="apple-touch-icon"> from
    // app/apple-icon.png; only the manifest icons need to live here for
    // Android / Chrome.
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
