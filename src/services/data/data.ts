import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  getProducts() {
    return [
      {
        id: 1,
        name: 'Laptop',
        category: 'Electronics',
        price: 750,
        stock: 12
      },
      {
        id: 2,
        name: 'Keyboard',
        category: 'Accessories',
        price: 45,
        stock: 30
      },
      {
        id: 3,
        name: 'Mouse',
        category: 'Accessories',
        price: 25,
        stock: 20
      },
      {
        id: 4,
        name: 'Monitor',
        category: 'Electronics',
        price: 220,
        stock: 8
      }
    ];
  }

  getOrders() {
    return [
      {
        id: 'ORD-101',
        customer: 'Arjun Reddy',
        total: 125,
        status: 'Delivered'
      },
      {
        id: 'ORD-102',
        customer: 'Sneha Rao',
        total: 80,
        status: 'Pending'
      },
      {
        id: 'ORD-103',
        customer: 'Vikram Singh',
        total: 220,
        status: 'Cancelled'
      },
      {
        id: 'ORD-104',
        customer: 'Priya Sharma',
        total: 160,
        status: 'Delivered'
      }
    ];
  }
}