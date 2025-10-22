import axios from "axios";
import { NewUserModel } from "../models/NewUserModel";

export async function GetUserByPassword(email: string, password: string) {
  const response = await axios.get(`http://localhost:3001/users`, {
    params: {
      email: email,
      password: password
    }
  });
  return response.data[0];
}

export async function PostUser(fullName: string, email: string, password: string, city: string, isAdmin: boolean = false) {
  const response = await axios.post('http://localhost:3001/users', { fullName, email, password, city, isAdmin });
  return response;
}

export async function PutUser(form: NewUserModel) {
  return await axios.put(`http://localhost:3001/users/${form.id}`, form)
}