export interface Topping {
  id: string;
  name: string;
  price: number;
  available: boolean;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  basePrice: number;
  category: string;
  image: string;
  tag?: 'bestseller' | 'new' | 'spicy' | 'vegetarian';
  available: boolean;
  allowToppings: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
}

export interface SelectedTopping {
  topping: Topping;
  quantity: number;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  selectedToppings: SelectedTopping[];
  note?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  tableNumber: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready';
  createdAt: Date;
}

export interface CreateOrderDto {
  items: {
    menuItemId: number;
    quantity: number;
    toppings: { toppingId: string; quantity: number }[];
    note?: string;
  }[];
  tableNumber: number;
}
