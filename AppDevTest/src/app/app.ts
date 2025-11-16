import { Component, signal } from '@angular/core';
import { ProductDetails } from './product-details/product-details';

@Component({
  selector: 'app-root',
  imports: [ ProductDetails],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AppDevTest');
}
