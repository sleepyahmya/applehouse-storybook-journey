// The clickable objects in the living room. Edit labels and descriptions here.
export type RoomObjectId = "photos" | "window" | "books" | "computer" | "bouquet" | "door";

export const roomObjects: Record<RoomObjectId, { label: string; hint: string }> = {
  photos: { label: "My Photos", hint: "The photo frames on the wall" },
  window: { label: "My Favorite Fruits", hint: "The window to the fruit garden" },
  books: { label: "Books & Anime", hint: "The bookshelf full of stories" },
  computer: { label: "Skills & Projects", hint: "The old computer on the desk" },
  bouquet: { label: "A Little Love Story", hint: "The flower bouquet on the cabinet" },
  door: { label: "Step Outside", hint: "The front door, leading to my socials" },
};
