export type EnquiryReply = {
  answer: string
  showDropOffs: boolean
  followUps: string[]
}

export const welcomeMessage =
  "Hi, I'm the NSS Unit 180 assistant. Ask me what to donate, where to drop it, how sponsorship works, or how to ask for help."

export const defaultFollowUps = ['What can I donate?', 'Where do I drop it?', 'Can I sponsor?', 'I need help']

const fallbackReply: EnquiryReply = {
  answer:
    "I did not quite catch that, but your question has been saved for the NSS team. You can also try one of the options below.",
  showDropOffs: false,
  followUps: defaultFollowUps,
}

const replyRules: { pattern: RegExp; reply: EnquiryReply }[] = [
  {
    pattern: /\b(hi|hello|hey|good (morning|afternoon|evening))\b/,
    reply: {
      answer:
        'Hello, and thank you for reaching out. You can ask about donating items, drop-off points, sponsorship, or asking for help for someone in need.',
      showDropOffs: false,
      followUps: defaultFollowUps,
    },
  },
  {
    pattern: /\b(thanks|thank you|thx)\b/,
    reply: {
      answer:
        'You are very welcome. Every small act counts, and it means a lot that you want to help. Is there anything else I can answer?',
      showDropOffs: false,
      followUps: ['What can I donate?', 'Where do I drop it?'],
    },
  },
  {
    pattern: /\b(pick ?up|collect|transport|home visit|come to my|come and)\b/,
    reply: {
      answer:
        "We cannot promise home pickup yet, sorry about that. Please bring your items to one of the points below. If travelling is hard for you, submit a pledge with your details and the NSS team will look at options.",
      showDropOffs: true,
      followUps: ['Where do I drop it?', 'How do I pledge?'],
    },
  },
  {
    pattern: /\b(drop|where|location|address|place|bring|deliver|venue)\b/,
    reply: {
      answer:
        'You can bring items to any of the points below. Students can use their department or reception, and outside donors can use the listed locations. Tap a map link for directions.',
      showDropOffs: true,
      followUps: ['What can I donate?', 'How do I pledge?'],
    },
  },
  {
    pattern: /\b(sponsor|sponsorship|fund|funding|money|cash|financial|pay|payment)\b/,
    reply: {
      answer:
        'Yes, you can sponsor. Choose Sponsor under "What would you like to support?" in the pledge form and mention what you would like to fund. The NSS team will contact you about next steps.',
      showDropOffs: false,
      followUps: ['How do I pledge?', 'Where do I drop it?'],
    },
  },
  {
    pattern: /\b(need help|in need|needy|ask for help|help me|help for|request help|struggling|food|medicine)\b/,
    reply: {
      answer:
        'I am sorry things feel hard right now. Tap the Ask for help button on the homepage, add your name, and tell us what you need. Your request goes straight to the NSS team.',
      showDropOffs: false,
      followUps: ['How do I pledge?', 'Where do I drop it?'],
    },
  },
  {
    pattern: /\b(clothes|cloth|books|book|toys|toy|stationery|items|item|donate|give|what can|accept|useful)\b/,
    reply: {
      answer:
        'We welcome clean clothes, books, toys, stationery, and other useful everyday items. Please make sure they are in good condition, then submit a pledge so the team can plan collection.',
      showDropOffs: false,
      followUps: ['Where do I drop it?', 'Can I sponsor?'],
    },
  },
  {
    pattern: /\b(pledge|submit|form|register|how do i|how to|how can i|how does)\b/,
    reply: {
      answer:
        'Tap Submit pledge on the homepage, then add your name, phone number, what you would like to give, and the drop-off point you prefer. Pledges go straight to the NSS team.',
      showDropOffs: false,
      followUps: ['What can I donate?', 'Where do I drop it?'],
    },
  },
  {
    pattern: /\b(when|time|timing|date|dates|deadline|schedule|open)\b/,
    reply: {
      answer:
        'The NSS team shares drive dates directly. Submit a pledge with your phone number, and they will reach out with the latest timing.',
      showDropOffs: false,
      followUps: ['How do I pledge?', 'Where do I drop it?'],
    },
  },
]

export function replyToEnquiry(question: string): EnquiryReply {
  const normalized = question.toLowerCase()
  const matchedRule = replyRules.find((rule) => rule.pattern.test(normalized))
  return matchedRule?.reply ?? fallbackReply
}
