import axios from "axios";

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/quotes`,
});

export type Quote = {
  _id: string;
  text: string;
  createdAt?: string;
  updatedAt?: string;
};

export const getQuotes = () => API.get<Quote[]>("/");
export const createQuote = (text: string) => API.post<Quote>("/", { text });
export const updateQuote = (id: string, text: string) => API.put<Quote>(`/${id}`, { text });
export const deleteQuote = (id: string) => API.delete<{ message: string }>(`/${id}`);
