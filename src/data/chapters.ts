// Sample favorites, skills, projects and journal copy: replace with your own.
export const fruits = [
  { id: "apple", name: "Apples", symbol: "🍎", description: "Crisp, sweet, and right at home in this little orchard.", place: "apple-tree" },
  { id: "mango", name: "Mangoes", symbol: "🥭", description: "A golden taste of sunshine, best enjoyed on a slow afternoon.", place: "mango-tree" },
  { id: "strawberry", name: "Strawberries", symbol: "🍓", description: "Tiny red treasures nestled among the garden flowers.", place: "strawberry-bed" },
];
export const library = [
  { id: "garden", category: "Books", title: "The Secret Garden", author: "Frances Hodgson Burnett", description: "A hidden garden, new friendships, and the quiet magic of growing again.", emblem: "🌿", tone: "green" },
  { id: "alice", category: "Books", title: "Alice in Wonderland", author: "Lewis Carroll", description: "A curious adventure through a world where the ordinary becomes wonderfully strange.", emblem: "🗝️", tone: "red" },
  { id: "stars", category: "Manga", title: "A Pocket of Stars", author: "Sample manga entry", description: "An imaginary coming-of-age story about friendship, small dreams, and finding your own constellation.", emblem: "✦", tone: "gold" },
  { id: "kiki", category: "Anime", title: "Kiki’s Delivery Service", author: "Studio Ghibli", description: "A young witch finds independence, friendship, and confidence in a seaside town.", emblem: "🐈‍⬛", tone: "green" },
  { id: "howl", category: "Anime", title: "Howl’s Moving Castle", author: "Studio Ghibli", description: "A wandering castle and an unlikely friendship make a magical adventure about courage and kindness.", emblem: "🏰", tone: "red" },
];
export const skills = ["HTML", "CSS", "JavaScript", "React", "Git", "SQL"];
export const projects = [
  { id: "cottage", name: "Apple Cottage Portfolio", kind: "Personal project", description: "An interactive fairytale portfolio with illustrated rooms, a scrapbook, and little stories to discover.", technologies: ["React", "TypeScript", "CSS"], url: "", status: "In this cottage" },
  { id: "school", name: "Student Project", kind: "School project · sample", description: "A space for a school project: describe the problem, your contribution, and what you learned.", technologies: ["HTML", "CSS", "JavaScript"], url: "", status: "Sample entry" },
  { id: "future", name: "My Next Adventure", kind: "Future project · sample", description: "A little folder for the next idea. Its story has not been written yet.", technologies: ["React"], url: "", status: "Planned" },
];
export const loveStory = {
  names: ["Princess", "Dodong"], anniversary: "October 17",
  letter: "To my favorite person,\n\nIf life were a storybook, I would keep a little place for you on every page. Here’s to the small joys, the shared adventures, and all the chapters still to come.\n\nWith all my love",
  timeline: [
    { title: "Our first hello", date: "Date to add", description: "A little space for the day our paths first crossed." },
    { title: "Our anniversary", date: "October 17", description: "A day to celebrate Princess and Dodong, and the story they share." },
    { title: "More chapters together", date: "Still unfolding", description: "For the dreams, adventures, and everyday moments ahead." },
  ],
};
// Leave URLs empty until your real profile links are ready. Never guess accounts.
export const socials = [
  { name: "GitHub", url: "" }, { name: "Facebook", url: "" }, { name: "Instagram", url: "" }, { name: "Other profile", url: "" },
];
export function safeExternalUrl(value: string) {
  try { const url = new URL(value); return url.protocol === "https:" || url.protocol === "http:" ? url.href : null; } catch { return null; }
}