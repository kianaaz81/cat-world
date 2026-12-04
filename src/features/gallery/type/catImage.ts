export interface CatBreed {
    id: string;
    name: string;
  }
  
  export interface CatImage {
    id: string;
    url: string;
    width: number;
    height: number;
    breeds: CatBreed[];
  }
  
  export interface CatImagesResponse {
    images: CatImage[];
    totalCount: number;
    currentPage: number;
  }