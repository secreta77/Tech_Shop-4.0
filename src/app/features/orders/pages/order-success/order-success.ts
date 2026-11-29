import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderSummary } from '../../components/order-summary/order-summary';
import { OrdersService } from '../../data-access/orders.service';

@Component({
  selector: 'app-order-success',
  imports: [OrderSummary, RouterLink],
  templateUrl: './order-success.html',
  styleUrl: './order-success.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSuccess {
  private readonly ordersService = inject(OrdersService);

  order = this.ordersService.lastOrder;
}
