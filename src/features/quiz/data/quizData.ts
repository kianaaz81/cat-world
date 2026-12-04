import type {
    CatResult,
    QuizQuestion,
  } from "../types/quizTypes";
  
  export const quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: "You have a completely free afternoon. What sounds best?",
      options: [
        {
          text: "Going somewhere I've never been before",
          scores: { energy: 2, curiosity: 2, affection: 0, independence: 1 },
        },
        {
          text: "Staying in and enjoying my cozy space",
          scores: { energy: 0, curiosity: 0, affection: 1, independence: 2 },
        },
        {
          text: "Meeting someone I haven't seen in a while",
          scores: { energy: 1, curiosity: 0, affection: 2, independence: 0 },
        },
        {
          text: "Trying something creative and unexpected",
          scores: { energy: 2, curiosity: 2, affection: 0, independence: 0 },
        },
      ],
    },
    {
      id: 2,
      question: "You find a mysterious little door. What do you do?",
      options: [
        {
          text: "Open it immediately. I need to know what's inside!",
          scores: { energy: 2, curiosity: 2, affection: 0, independence: 0 },
        },
        {
          text: "Listen carefully before doing anything",
          scores: { energy: 0, curiosity: 2, affection: 0, independence: 1 },
        },
        {
          text: "Find someone to explore it with me",
          scores: { energy: 1, curiosity: 1, affection: 2, independence: 0 },
        },
        {
          text: "Maybe it's better left unopened",
          scores: { energy: 0, curiosity: 0, affection: 0, independence: 2 },
        },
      ],
    },
    {
      id: 3,
      question: "Which little moment would make your day?",
      options: [
        {
          text: "A spontaneous adventure",
          scores: { energy: 2, curiosity: 2, affection: 0, independence: 0 },
        },
        {
          text: "A long, peaceful afternoon",
          scores: { energy: 0, curiosity: 0, affection: 0, independence: 2 },
        },
        {
          text: "A heartfelt conversation",
          scores: { energy: 0, curiosity: 0, affection: 2, independence: 0 },
        },
        {
          text: "Discovering something fascinating",
          scores: { energy: 1, curiosity: 2, affection: 0, independence: 1 },
        },
      ],
    },
    {
      id: 4,
      question: "At a party, where would we probably find you?",
      options: [
        {
          text: "In the middle of all the fun",
          scores: { energy: 2, curiosity: 0, affection: 2, independence: 0 },
        },
        {
          text: "Having a deep conversation with one person",
          scores: { energy: 0, curiosity: 1, affection: 2, independence: 0 },
        },
        {
          text: "Exploring every corner of the place",
          scores: { energy: 1, curiosity: 2, affection: 0, independence: 1 },
        },
        {
          text: "Finding a quiet spot to enjoy the atmosphere",
          scores: { energy: 0, curiosity: 0, affection: 0, independence: 2 },
        },
      ],
    },
    {
      id: 5,
      question: "Something unexpected changes your plans. You...",
      options: [
        {
          text: "Get excited about the new possibilities",
          scores: { energy: 2, curiosity: 2, affection: 0, independence: 0 },
        },
        {
          text: "Take a moment and figure things out",
          scores: { energy: 0, curiosity: 1, affection: 0, independence: 2 },
        },
        {
          text: "Call someone and talk it through",
          scores: { energy: 0, curiosity: 0, affection: 2, independence: 0 },
        },
        {
          text: "Make a new plan and carry on",
          scores: { energy: 1, curiosity: 0, affection: 0, independence: 2 },
        },
      ],
    },
    {
      id: 6,
      question: "Pick a perfect place to spend a weekend.",
      options: [
        {
          text: "A little cabin surrounded by forests",
          scores: { energy: 0, curiosity: 1, affection: 0, independence: 2 },
        },
        {
          text: "A colorful city full of hidden places",
          scores: { energy: 2, curiosity: 2, affection: 0, independence: 0 },
        },
        {
          text: "A warm house full of friends",
          scores: { energy: 1, curiosity: 0, affection: 2, independence: 0 },
        },
        {
          text: "A quiet seaside town",
          scores: { energy: 0, curiosity: 1, affection: 1, independence: 1 },
        },
      ],
    },
    {
      id: 7,
      question: "Which of these sounds most like you?",
      options: [
        {
          text: "I always have something going on",
          scores: { energy: 2, curiosity: 1, affection: 0, independence: 0 },
        },
        {
          text: "I notice little details others miss",
          scores: { energy: 0, curiosity: 2, affection: 0, independence: 1 },
        },
        {
          text: "I care deeply about my favorite people",
          scores: { energy: 0, curiosity: 0, affection: 2, independence: 0 },
        },
        {
          text: "I really enjoy doing things my own way",
          scores: { energy: 0, curiosity: 0, affection: 0, independence: 2 },
        },
      ],
    },
    {
      id: 8,
      question: "If your life had a little soundtrack, it would be...",
      options: [
        {
          text: "Something upbeat and full of energy",
          scores: { energy: 2, curiosity: 1, affection: 0, independence: 0 },
        },
        {
          text: "Something dreamy and mysterious",
          scores: { energy: 0, curiosity: 2, affection: 0, independence: 1 },
        },
        {
          text: "Something warm and romantic",
          scores: { energy: 0, curiosity: 0, affection: 2, independence: 0 },
        },
        {
          text: "Something calm and peaceful",
          scores: { energy: 0, curiosity: 0, affection: 0, independence: 2 },
        },
      ],
    },
  ];

  export const catResults: CatResult[] = [
    {
      id: "little-explorer",
      name: "The Little Explorer",
      breed: "Abyssinian",
      color: "Warm cinnamon brown",
      home: "A sunny treehouse surrounded by gardens",
      description:
        "You're curious, adventurous, and always ready to discover something new. Life is one big adventure, and you never want to miss a thing!",
      image: "/images/quiz/little-explorer.png",
      traits: { energy: 1, curiosity: 1, affection: 0.3, independence: 0.6 },
    },
    {
      id: "cozy-dreamer",
      name: "The Cozy Dreamer",
      breed: "British Shorthair",
      color: "Soft cloud gray",
      home: "A cozy cottage with warm blankets and rainy windows",
      description:
        "You find magic in little things. You love peaceful moments, comfortable spaces, and having time to enjoy your own world.",
      image: "/images/quiz/cozy-dreamer.png",
      traits: { energy: 0.2, curiosity: 0.3, affection: 0.5, independence: 1 },
    },
    {
      id: "social-butterfly",
      name: "The Social Butterfly",
      breed: "Ragdoll",
      color: "Cream with soft chocolate markings",
      home: "A cheerful little house full of friends",
      description:
        "You bring warmth wherever you go. You love meaningful connections and making people feel welcome.",
      image: "/images/quiz/social-butterfly.png",
      traits: { energy: 0.6, curiosity: 0.3, affection: 1, independence: 0.2 },
    },
    {
      id: "royal-mystery",
      name: "The Royal Mystery",
      breed: "Persian",
      color: "Elegant silver",
      home: "A beautiful old library with secret corners",
      description:
        "You have your own rhythm and a little mysterious charm. You notice details, enjoy your space, and never need to follow the crowd.",
      image: "/images/quiz/royal-mystery.png",
      traits: { energy: 0.2, curiosity: 0.7, affection: 0.3, independence: 1 },
    },
    {
      id: "playful-sunshine",
      name: "The Playful Sunshine",
      breed: "Orange Tabby",
      color: "Golden orange",
      home: "A colorful house with toys in every corner",
      description:
        "You're full of energy and spontaneous ideas. You make ordinary moments feel exciting and bring a little sunshine everywhere.",
      image: "/images/quiz/playful-sunshine.png",
      traits: { energy: 1, curiosity: 0.7, affection: 0.7, independence: 0.2 },
    },
    {
      id: "quiet-observer",
      name: "The Quiet Observer",
      breed: "Russian Blue",
      color: "Smoky blue-gray",
      home: "A peaceful apartment overlooking a rainy city",
      description:
        "You notice the little things. Thoughtful and observant, you prefer to understand a situation before jumping into it.",
      image: "/images/quiz/quiet-observer.png",
      traits: { energy: 0.2, curiosity: 1, affection: 0.3, independence: 0.8 },
    },
    {
      id: "sweet-soul",
      name: "The Sweet Soul",
      breed: "Birman",
      color: "Soft cream with warm points",
      home: "A flower-filled cottage with a sunny garden",
      description:
        "You have a gentle heart and appreciate little moments of kindness. Your favorite things are warmth, comfort, and close connections.",
      image: "/images/quiz/sweet-soul.png",
      traits: { energy: 0.4, curiosity: 0.3, affection: 1, independence: 0.3 },
    },
    {
      id: "wild-spirit",
      name: "The Wild Spirit",
      breed: "Bengal",
      color: "Golden with dark rosettes",
      home: "A little cabin beside a mysterious forest",
      description:
        "Independent and full of surprises, you love having freedom to choose your own path. Rules are more like suggestions!",
      image: "/images/quiz/wild-spirit.png",
      traits: { energy: 1, curiosity: 1, affection: 0.2, independence: 1 },
    },
  ];