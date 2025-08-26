export interface Book {
  _id?: string;   
  id?: string;    
  title: string;
  author: string;
  price: number;
  description: string;
  category:string;
  cover?: string;
}
