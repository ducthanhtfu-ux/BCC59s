import { Injectable, NotFoundException } from '@nestjs/common';
import {
  MenuItem,
  MenuCategory,
  Topping,
  Order,
  CreateOrderDto,
  CartItem,
} from './menu.interfaces';

@Injectable()
export class MenuService {
  private readonly toppings: Topping[] = [
    { id: 'tom-tuoi', name: 'Tôm tươi', price: 20000, available: true },
    { id: 'cua',      name: 'Cua',      price: 20000, available: true },
    { id: 'gio-heo',  name: 'Giò heo',  price: 20000, available: true },
    { id: 'cha-cua',  name: 'Chả cua',  price: 10000, available: true },
    { id: 'cha-ca',   name: 'Chả cá',   price: 10000, available: true },
    { id: 'quay',     name: 'Quẩy',     price:  6000, available: true },
  ];

  private readonly categories: MenuCategory[] = [
    { id: 'banh-canh', name: 'Bánh Canh Cua', icon: '🦀' },
    { id: 'nuoc',      name: 'Nước uống',     icon: '🥤' },
  ];

  private readonly menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Bánh Canh Thập Cẩm',
      description: 'Cua, tôm, chả cua, chả cá, huyết, trứng cút',
      basePrice: 45000,
      category: 'banh-canh',
      image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=85',
      tag: 'bestseller',
      available: true,
      allowToppings: true,
    },
    {
      id: 2,
      name: 'Bánh Canh Chả Cua',
      description: 'Cua, chả cua, chả cá, huyết, trứng cút',
      basePrice: 45000,
      category: 'banh-canh',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=85',
      tag: null,
      available: true,
      allowToppings: true,
    },
    {
      id: 3,
      name: 'Bánh Canh Tôm Thịt',
      description: 'Cua, tôm, huyết, trứng cút',
      basePrice: 45000,
      category: 'banh-canh',
      image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=85',
      tag: 'new',
      available: true,
      allowToppings: true,
    },
    {
      id: 4,
      name: 'Bánh Canh Đặc Biệt',
      description: 'Giò heo, cua, tôm, chả cua, chả cá, giò heo, huyết, trứng cút — nhiều cua',
      basePrice: 60000,
      category: 'banh-canh',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=85',
      tag: 'bestseller',
      available: true,
      allowToppings: true,
    },
    {
      id: 5,
      name: 'Trà đá chanh',
      description: 'Trà xanh ướp lạnh, chanh tươi vắt, đá bào',
      basePrice: 15000,
      category: 'nuoc',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',
      tag: null,
      available: true,
      allowToppings: false,
    },
    {
      id: 6,
      name: 'Coca-Cola',
      description: 'Coca-Cola lon lạnh đá',
      basePrice: 12000,
      category: 'nuoc',
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80',
      tag: null,
      available: true,
      allowToppings: false,
    },
    {
      id: 7,
      name: '7UP',
      description: '7UP lon lạnh, vị chanh xanh sảng khoái',
      basePrice: 12000,
      category: 'nuoc',
      image: 'https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=400&q=80',
      tag: null,
      available: true,
      allowToppings: false,
    },
    {
      id: 8,
      name: 'Sting',
      description: 'Sting lon lạnh, vị dâu ngọt thanh',
      basePrice: 12000,
      category: 'nuoc',
      image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80',
      tag: null,
      available: true,
      allowToppings: false,
    },
  ];

  private orders: Order[] = [];
  private orderCounter = 1;

  getToppings(): Topping[] {
    return this.toppings;
  }

  getCategories(): MenuCategory[] {
    return this.categories;
  }

  getMenuItems(category?: string): MenuItem[] {
    if (category) {
      return this.menuItems.filter((item) => item.category === category);
    }
    return this.menuItems;
  }

  getMenuItem(id: number): MenuItem {
    const item = this.menuItems.find((m) => m.id === id);
    if (!item) throw new NotFoundException(`Món #${id} không tồn tại`);
    return item;
  }

  createOrder(dto: CreateOrderDto): Order {
    const cartItems: CartItem[] = dto.items.map((orderItem) => {
      const menuItem = this.getMenuItem(orderItem.menuItemId);
      const selectedToppings = orderItem.toppings.map(({ toppingId, quantity }) => {
        const topping = this.toppings.find((t) => t.id === toppingId);
        if (!topping) throw new NotFoundException(`Topping '${toppingId}' không tồn tại`);
        return { topping, quantity };
      });
      return {
        menuItem,
        quantity: orderItem.quantity,
        selectedToppings,
        note: orderItem.note,
      };
    });

    const totalPrice = cartItems.reduce((sum, cartItem) => {
      const toppingTotal = cartItem.selectedToppings.reduce(
        (ts, st) => ts + st.topping.price * st.quantity,
        0,
      );
      return sum + (cartItem.menuItem.basePrice + toppingTotal) * cartItem.quantity;
    }, 0);

    const order: Order = {
      id: `ORD-${String(this.orderCounter++).padStart(4, '0')}`,
      items: cartItems,
      tableNumber: dto.tableNumber,
      totalPrice,
      status: 'pending',
      createdAt: new Date(),
    };

    this.orders.push(order);
    return order;
  }

  getOrders(): Order[] {
    return this.orders;
  }

  getOrder(id: string): Order {
    const order = this.orders.find((o) => o.id === id);
    if (!order) throw new NotFoundException(`Đơn #${id} không tồn tại`);
    return order;
  }
}
