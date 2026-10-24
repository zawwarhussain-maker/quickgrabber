import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "QUICKGRABBER LLC",
    short_name: "QuickGrabber",
    description: "Custom software engineering and web application development.",
    start_url: "/",
    display: "standalone",
    background_color: "#080F20",
    theme_color: "#2563EB",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
