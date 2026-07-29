import { Component, inject } from '@angular/core';
import { DataService } from '../../../services/data/data';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  private dataService = inject(DataService);

  products = this.dataService.getProducts();

  deleteProduct(productId: number): void {
    this.products = this.products.filter(
      product => product.id !== productId
    );
  }

}