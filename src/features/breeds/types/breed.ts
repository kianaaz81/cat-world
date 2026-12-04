export interface Breed {
    id: string;
    name: string;
    description: string;
    origin: string;
    temperament: string;
    life_span: string;
    intelligence: number;
    adaptability: number;
    affection_level: number;
    reference_image_id?: string;
  }
  
  export interface BreedImage {
    id: string;
    url: string;
    width: number;
    height: number;
  }