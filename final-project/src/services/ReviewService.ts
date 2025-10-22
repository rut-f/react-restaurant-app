import axios from "axios";
import { ReviewModel } from "../models/ReviewModel";

export async function GetAllReviews(): Promise<ReviewModel[]> {
  const response = await axios.get<ReviewModel[]>('http://localhost:3001/reviews');
  return response.data;
}

export async function GetReviewsByProductId(productId: number): Promise<ReviewModel[]> {
  const listReviews = await GetAllReviews();
  const productReviews = listReviews.filter(r => r.productId === productId);
  return productReviews;
}

export async function DeleteReview(reviewId: number) {
  try {
    const response = await axios.delete(`http://localhost:3001/reviews/${reviewId}`);
    return response.status === 200;
  } catch (error) {
    return false;
  }
}

export async function PostReview(userId: number, productId: number, content: string) {
  const response = await axios.post('http://localhost:3001/reviews', { userId, productId, content });
  return response.data;
}

