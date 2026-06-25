export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Book {
  id: string;
  title: string;
  category_id: string;
  price: number;
  description: string;
  coverColor?: string;
  imageUrl?: string;
  volumes?: string;
  author?: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: {
    bookId: string;
    bookTitle: string;
    quantity: number;
    price: number;
  }[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed';
  createdAt: string;
}

export interface AdminCredential {
  email: string;
  password?: string;
}

