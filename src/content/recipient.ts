/**
 * Editable Recipient, Sender & Scene Copy
 *
 * Customize names, headings, and closing notes here without touching any components.
 * Note: To keep the final signature a surprise, `senderName` is intentionally
 * only rendered inside Scene 6 (The Final Page).
 */
export const recipientContent = {
  projectTitle: 'A Letter Across the Stars',
  occasion: 'New Year 2027',
  dateLabel: "December 31, 2026 · New Year's Eve",
  recipientName: 'Princess',
  senderName: 'Rayce',

  scenes: {
    library: {
      eyebrow: 'New Year 2027 · A little keepsake',
      heading: 'Somewhere Between the Stars...',
      subtitle: "There's a little something waiting for you.",
      cta: 'Enter the Library',
    },
    discovery: {
      eyebrow: 'First, on the reading table',
      heading: 'One little letter. Written with you in mind.',
      prompt: 'Tap the wax seal to open the letter',
      openingText: 'Unfolding the parchment...',
    },
    letter: {
      eyebrow: 'A letter for you',
      nextCta: 'Explore the Wishes in the Stars',
    },
    wishes: {
      eyebrow: 'Look up for a moment',
      heading: 'A Few Wishes Written in the Stars',
      subtitle: 'Touch each constellation to reveal what is written in the sky.',
      nextCta: 'Turn to Where It Began',
    },
    memory: {
      eyebrow: 'How we got here',
      heading: 'A Rather Unexpected Beginning',
      beats: [
        {
          id: 'day',
          label: '1',
          text: 'One random day...',
          detail: 'Just an ordinary evening somewhere under the same vast sky.',
        },
        {
          id: 'chat',
          label: '2',
          text: 'One Mobile Legends world chat...',
          detail: 'Countless messages scrolling past, and somehow one paused right there.',
        },
        {
          id: 'casual',
          label: '3',
          text: 'One completely casual...',
          detail: 'No grand speech. No elaborate plot. Just four simple words.',
        },
        {
          id: 'quote',
          label: '4',
          text: '“Hey, wanna play?”',
          detail: 'HAHAHA honestly still funny how small things start the best ones.',
          isHighlight: true,
        },
      ],
      closingLine:
        'And somehow, that little interaction became a friendship worth appreciating.',
      nextCta: 'One Last Page',
    },
    finale: {
      eyebrow: 'The last page',
      heading: 'Before You Go...',
      paragraphs: [
        "Whatever this year brings, I hope you remember that you're appreciated, that your dreams are worth pursuing, and that you deserve to be happy.",
        'Thank you for becoming part of my little corner of the world, Princess.',
      ],
      revealPrompt: 'Unfold the final page',
      revealHint: 'Touch the seal to see who wrote this',
      signaturePrefix: 'With appreciation,',
      reflection:
        "Some friendships begin with the smallest things. Sometimes, just a simple 'Hey, wanna play?' is enough.",
      finalBlessing: 'May the stars be a little kinder to you this year.\u00A0♡',
      revisitCta: 'Revisit from the Beginning',
      rereadCta: 'Re-read the Letter',
    },
  },
} as const;
