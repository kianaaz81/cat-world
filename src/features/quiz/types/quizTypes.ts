export type CatTraits = {
    energy: number;
    curiosity: number;
    affection: number;
    independence: number;
  };
  
  export type QuizOption = {
    text: string;
    scores: CatTraits;
  };
  
  export type QuizQuestion = {
    id: number;
    question: string;
    options: QuizOption[];
  };
  
  export type CatResult = {
    id: string;
    name: string;
    breed: string;
    color: string;
    home: string;
    description: string;
    image: string;
    traits: CatTraits;
  };