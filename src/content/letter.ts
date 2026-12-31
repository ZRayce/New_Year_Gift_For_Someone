/**
 * Editable Personalized Letter Content
 *
 * This is the emotional centerpiece of the gift.
 * Update paragraphs here carefully to preserve tone, line breaks, and natural Taglish.
 */
export interface LetterContent {
  salutation: string;
  openingGreeting: string;
  paragraphs: string[];
  closingHeading: string;
  signOff: string;
  anonymousSignature: string;
  closingHeart: string;
}

export const letterContent: LetterContent = {
  salutation: 'To Princess,',
  openingGreeting: 'Happy New Year! ♡',
  paragraphs: [
    'Before this year officially begins, I just wanted to take a little moment to tell you something.',
    'Funny lang isipin na we started out as complete strangers sa Mobile Legends world chat. I literally just went there and said something along the lines of "Hey, wanna play?" HAHAHA. Who would\'ve thought na that random little interaction would eventually turn into a friendship that I genuinely appreciate?',
    "We may not have known each other for that long, and we might be miles apart, pero I'm really glad na we crossed paths. It's not every day that you meet someone you can comfortably be yourself around, share random thoughts with, and have the most chaotic conversations with. And honestly, those little moments mean more than you might think.",
    'As we enter another year, I hope life gives you plenty of reasons to smile. I hope you get closer to your dreams, discover new things, experience beautiful moments, and find opportunities that bring out the best in you.',
    'And one more thing, I hope you learn to be a little kinder to yourself.',
    "I know sometimes our insecurities can make us question ourselves, our abilities, or even the things that make us who we are. But please don't let those doubts convince you that you're any less capable or deserving of good things.",
    "You don't have to be perfect. You don't have to have everything figured out. And you certainly don't have to measure your worth against anyone else's.",
    "Take your time, grow at your own pace, and don't be too hard on yourself along the way. There's so much more to you than the things you're insecure about, and I hope that someday, you get to see yourself with the same kindness that others can see in you.",
    'Thank you for being my friend, Princess. Thank you for the random conversations, the chaos, and simply being someone I can share a little piece of my day with.',
    "I may not always have the perfect words to say, but I hope you know that I'm rooting for you. Whatever dreams you're chasing, whatever challenges come your way, I genuinely wish you the strength and courage to keep going.",
    "Here's to another year of new memories, unexpected adventures, random conversations, and hopefully more moments that make us laugh for absolutely no reason. 😭",
    "May this year be gentle with you, may your dreams find their way to you, and may you never forget how much you're worth.",
  ],
  closingHeading: 'Happy New Year, Princess.',
  signOff: 'With appreciation and warm wishes,',
  anonymousSignature: 'Someone who\'s really glad he said "Hey, wanna play?"',
  closingHeart: '♡',
};
