
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  description: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
  location: string;
  avatar: string;
}

export interface OrderDetails {
  fullName: string;
  phoneNumber: string;
  address: string;
  quantity: number;
  paymentMethod: 'COD';
}
