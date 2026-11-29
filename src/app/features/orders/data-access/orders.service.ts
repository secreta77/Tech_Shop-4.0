import { effect, inject, Injectable, signal } from '@angular/core';
import { AuthService } from '../../auth/data-access/auth.service';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  private readonly authService = inject(AuthService)
  private _lastOrder = signal<Order|null>(null)

readonly LastOrder = this._lastOrder.asReadonly()


constructor(){
  effect(()=>{
    if(!this.authService.isLoggedIn){
      this._lastOrder.set(null)
    }
  })
}

save(order:Order):void{
  this._lastOrder.set(order)
}


}
