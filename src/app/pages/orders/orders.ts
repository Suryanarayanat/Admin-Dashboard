import { Component, inject } from '@angular/core';
import { DataService } from '../../../services/data/data';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class Orders {

  private dataService = inject(DataService);

  orders = this.dataService.getOrders();
}