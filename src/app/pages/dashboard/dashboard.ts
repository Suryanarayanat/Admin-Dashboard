import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardCard } from '../../components/dashboard-card/dashboard-card';

interface Order {
  id: string;
  customer: string;
  product: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Cancelled';
}

@Component({
  selector: 'app-dashboard',
  imports: [DashboardCard, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  salesData = [
  { month: 'Jan', sales: 45 },
  { month: 'Feb', sales: 65 },
  { month: 'Mar', sales: 52 },
  { month: 'Apr', sales: 78 },
  { month: 'May', sales: 68 },
  { month: 'Jun', sales: 92 },
  { month: 'Jul', sales: 75 }
];
  orders: Order[] = [
    {
      id: 'ORD-1001',
      customer: 'Rahul Kumar',
      product: 'Laptop',
      amount: 899,
      status: 'Completed'
    },
    {
      id: 'ORD-1002',
      customer: 'Priya Sharma',
      product: 'Headphones',
      amount: 129,
      status: 'Pending'
    },
    {
      id: 'ORD-1003',
      customer: 'Arjun Reddy',
      product: 'Smart Watch',
      amount: 249,
      status: 'Completed'
    },
    {
      id: 'ORD-1004',
      customer: 'Sneha Rao',
      product: 'Keyboard',
      amount: 79,
      status: 'Cancelled'
    },
    {
      id: 'ORD-1005',
      customer: 'Vikram Singh',
      product: 'Monitor',
      amount: 349,
      status: 'Pending'
    }
  ];
}