import {
  Controller, Get, Post, Param, Body, Query, ParseIntPipe,
} from '@nestjs/common';
import { MenuService } from './menu.service';
import { CreateOrderDto } from './menu.interfaces';

@Controller()
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  // GET /api/toppings
  @Get('toppings')
  getToppings() {
    return this.menuService.getToppings();
  }

  // GET /api/categories
  @Get('categories')
  getCategories() {
    return this.menuService.getCategories();
  }

  // GET /api/menu?category=bun
  @Get('menu')
  getMenuItems(@Query('category') category?: string) {
    return this.menuService.getMenuItems(category);
  }

  // GET /api/menu/:id
  @Get('menu/:id')
  getMenuItem(@Param('id', ParseIntPipe) id: number) {
    return this.menuService.getMenuItem(id);
  }

  // POST /api/orders
  @Post('orders')
  createOrder(@Body() dto: CreateOrderDto) {
    return this.menuService.createOrder(dto);
  }

  // GET /api/orders
  @Get('orders')
  getOrders() {
    return this.menuService.getOrders();
  }

  // GET /api/orders/:id
  @Get('orders/:id')
  getOrder(@Param('id') id: string) {
    return this.menuService.getOrder(id);
  }
}
