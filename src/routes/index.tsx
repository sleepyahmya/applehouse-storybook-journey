import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import EntranceScene from "@/scenes/EntranceScene";
import LivingRoomScene from "@/scenes/LivingRoomScene";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Seiya's Apple Cottage — A Fairytale Portfolio" },
      { name: "description", content: "Step inside a storybook apple house and explore Seiya's projects, interests and stories." },
      { property: "og:title", content: "Seiya's Apple Cottage — A Fairytale Portfolio" },
      { property: "og:description", content: "An interactive storybook portfolio set inside a magical apple house." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// React state decides which scene is showing.
function Index() {
  const [scene, setScene] = useState<"entrance" | "livingRoom">("entrance");

  if (scene === "livingRoom") return <LivingRoomScene onLeave={() => setScene("entrance")} />;
  return <EntranceScene onEnter={() => setScene("livingRoom")} />;
}
