import axios from "axios";
import { ProductModel } from "../models/ProductModel";

export async function GetProductById(id: number) {
  const response = await axios.get(`http://localhost:3001/products/${id}`)
  return response.data;
}

export async function GetFilteredProducts(category?: string, minPrice?: string, maxPrice?: string) {
  const params: any = {};
  if (category && category.trim() !== '') params.category = category;
  if (minPrice && !isNaN(Number(minPrice))) params.price_gte = Number(minPrice);
  if (maxPrice && !isNaN(Number(maxPrice))) params.price_lte = Number(maxPrice);
  return await axios.get<ProductModel[]>('http://localhost:3001/products', { params });
}

export async function PostProduct(name: string, description: string, price: number, image: string, category: string, purchaseCount: number) {
  const response = await axios.post('http://localhost:3001/products', { name, description, price, image, category, purchaseCount });
  return response.data;

}

export async function DeleteProductById(id: number): Promise<boolean> {
  try {
    const response = await axios.delete(`http://localhost:3001/products/${id}`);
    return response.status === 200;
  } catch (error) {
    console.error('שגיאה במחיקת המוצר:', error);
    return false;
  }
}

export async function UpdateProductPurchaseCount(product: ProductModel) {
  const updatedProduct = { ...product, purchaseCount: product.purchaseCount + 1 };
  return await axios.put(`http://localhost:3001/products/${product.id}`, updatedProduct);
}

