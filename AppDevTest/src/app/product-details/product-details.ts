import { Component } from '@angular/core';
import {products} from '../../../Data/products';
import { CommonModule } from '@angular/common';
import { AlertDetails } from '../alert-details/alert-details';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule,AlertDetails],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

 title:string = "Product Details Page";
 enableDisableFlag:boolean=true;

  products=products;

   clickMe(product:any) {
    window.alert(`Product ${product.name} is available!`);
  }

  ToggleAvailabilityVerification() {
  this.enableDisableFlag = !this.enableDisableFlag;
  }

}
