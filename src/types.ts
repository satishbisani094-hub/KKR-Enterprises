export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'Meals' | 'Biryani' | 'Snacks' | 'Beverages';
  description: string;
  isVeg: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface TrainDetails {
  trainNumber: string;
  trainName: string;
  coachNumber: string;
  berthNumber: string;
  pnrNumber: string;
  junctionStation: string;
  date: string;
  time: string;
}

export interface Enquiry {
  id: string;
  customerName: string;
  phone: string;
  trainDetails?: TrainDetails;
  items: CartItem[];
  totalAmount: number;
  message: string;
  status: 'Pending' | 'Contacted' | 'Delivered' | 'Cancelled';
  timestamp: string;
  type: 'Order' | 'General';
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  trip: string;
}
