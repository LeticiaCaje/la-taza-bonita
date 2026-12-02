import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonBadge
} from '@ionic/angular';

import { Producto } from '../models/producto';
import { PedidoService } from '../services/pedido.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonBadge
  ],
})
export class Tab2Page {

  constructor(private pedidoService: PedidoService) {}

  obtenerPedido() {
    return this.pedidoService.obtenerPedido();
  }

  agregarProducto(producto: Producto) {
    this.pedidoService.agregarProducto(producto);
  }

  quitarProducto(id: number) {
    this.pedidoService.quitarProducto(id);
  }

  obtenerTotal(): number {
    return this.pedidoService.obtenerTotal();
  }

  vaciarPedido() {
    this.pedidoService.vaciarPedido();
  }

}