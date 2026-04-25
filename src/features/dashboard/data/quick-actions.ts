export interface QuickAction {
  title: string;
  description: string;
  gradient: string;
  href: string;
}

export const quickActions: QuickAction[] = [
  {
    title: "Narrate a Story",
    description: "Create a new story with AI",
    gradient: "from-cyan-500 to-cyan-50",
    href: "/text-to-speech?text=In a village, there was a brave little girl named Lily who loved to explore the forest. One day, she found a mysterious map that led to a hidden treasure.",
  },
  {
    title: "Direct a Movie",
    description: "Generate dramatic dialogue",
    gradient: "from-violet-500 to-violet-50",
    href: "/text-to-speech?text=The year is 2042. Detective Kaito Tanaka stood on the rain-slicked streets of Neo-Kyoto, the neon signs reflecting in his trench coat. A murder had been reported at the OmniCorp Tower, the city's gleaming monolith of power. ",
  },
  {
    title: "Voiceover a Video",
    description: "Add professional narration to your content",
    gradient: "from-rose-500 to-rose-50",
    href: "/text-to-speech?text=The camera pans across a sun-drenched beach. A gentle breeze rustles the palm trees as waves lap against the shore. In the foreground, a young couple laughs, their faces lit with joy. ",
  },
  {
    title: "Create a Podcast",
    description: "Generate engaging podcast content",
    gradient: "from-orange-500 to-orange-50",
    href: "/text-to-speech?text=Welcome to 'The Daily Byte,' your go-to podcast for all things tech. I'm your host, Alex, and today we're diving into the latest AI breakthroughs that are changing the world as we know it. ",
  },
  {
    title: "Guide a Tour",
    description: "Create a guided tour narration",
    gradient: "from-green-500 to-green-50",
    href: "/text-to-speech?text=Welcome to the Louvre Museum. As we step into the Grand Gallery, prepare to be mesmerized by one of the most iconic paintings in the world: the Mona Lisa. ",
  },
  {
    title: "Character Monologue",
    description: "Generate a character's inner thoughts",
    gradient: "from-blue-500 to-blue-50",
    href: "/text-to-speech?text=The rain hammered against the windowpane, each drop a tiny drumbeat against the silence of my apartment. I stared at the blinking cursor on the blank page, the cursor that seemed to mock my inability to write. ",
  },
];
