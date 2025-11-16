import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
 
@Component({
  selector: 'app-alert-details',
  imports: [CommonModule],
  templateUrl: './alert-details.html',
  styleUrl: './alert-details.css',
})
export class AlertDetails {
  @Input() product!: { id: number; name: string; description: string; quantity: string; price: number; };
  @Input() enableDisableFlag!: boolean;
  @Output() notifyParent: EventEmitter< { id: number; name: string; description: string; quantity: string; price: number; }> = new EventEmitter();

  clickChildMe() {
    this.notifyParent.emit(this.product);
  }
}
