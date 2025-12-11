export interface Item {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface ItemFormData {
  name: string;
  description: string;
  price: number;
  category: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  count?: number;
}

export interface ItemApiResponse extends ApiResponse<Item | Item[]> {
  data?: Item | Item[];
}