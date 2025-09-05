import type { User } from './user';

export interface Review {
  _id: string;
  user: User;
  book: string;
  rating: number;
  title: string;
  comment: string;
  isActive: boolean;
  likes: any[];
  dislikes: any[];
  isSpoiler: boolean;
  visibility: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
