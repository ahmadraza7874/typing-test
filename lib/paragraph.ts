export const paragraphs: string[] = [
  "The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs. How vexingly quick daft zebras jump. The five boxing wizards jump quickly.",
  "In the beginning was the word, and the word was with code. Every great developer you know got there by solving problems they were not qualified to solve until they did it.",
  "Speed is irrelevant if you are going in the wrong direction. The best error message is the one that never shows up. First, solve the problem. Then, write the code.",
  "Typing fast is a skill that takes time and practice to develop. Focus on accuracy first, and speed will naturally follow as your muscle memory improves over time.",
  "The sun was setting behind the distant mountains, casting long shadows across the valley below. Birds were returning to their nests as the sky turned shades of orange and pink.",
  "Programming is not about typing, it is about thinking. The most disastrous thing that you can ever learn is your first programming language. Code is poetry written for machines.",
  "She opened the old wooden door and stepped into a room filled with the smell of ancient books and forgotten memories. Dust motes danced in the pale afternoon sunlight.",
  "Artificial intelligence is the simulation of human intelligence processes by machines. Machine learning is a subset of AI that enables systems to learn and improve from experience.",
  "The ocean waves crashed rhythmically against the rocky shore, sending sprays of white foam into the salty air. Seagulls circled overhead, calling out to one another.",
  "Clean code always looks like it was written by someone who cares. Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
  "He sat alone in the coffee shop, watching the rain trace patterns on the window glass. His coffee had gone cold, but he barely noticed, lost in thought about her last words.",
  "The cosmos is within us. We are made of star stuff. We are a way for the universe to know itself. The nitrogen in our DNA and the iron in our blood were forged in ancient stars.",
];

export function getRandomParagraph(): string {
  return paragraphs[Math.floor(Math.random() * paragraphs.length)];
}