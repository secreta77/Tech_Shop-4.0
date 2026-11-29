import { Component, input } from '@angular/core';
import { Order } from '../../models/order.model';
import { DatePipe, DecimalPipe, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-order-summary',
  imports: [DatePipe,DecimalPipe,NgOptimizedImage],
  templateUrl: './order-summary.html',
  styleUrl: './order-summary.scss',
})
export class OrderSummary {
  order = input.required<Order>()
}
