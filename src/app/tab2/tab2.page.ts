import { Component, ChangeDetectorRef } from '@angular/core';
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
  IonBadge,
  AlertController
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

  constructor(
    private pedidoService: PedidoService,
    private alertController: AlertController,
    private cdr: ChangeDetectorRef
  ) {}

  ionViewWillEnter() {
    this.cdr.markForCheck();
  }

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
    this.cdr.markForCheck();
  }

  async confirmarPedido() {
    const alerta = await this.alertController.create({
      header: 'Confirmar pedido',
      message: '¿Deseas confirmar tu pedido?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Confirmar',
          role: 'confirm'
        }
      ]
    });

    await alerta.present();

    const resultado = await alerta.onDidDismiss();

    if (resultado.role === 'confirm') {
      this.vaciarPedido();
      await this.mostrarConfirmacion();
    }
  }

  async mostrarConfirmacion() {
    const alerta = await this.alertController.create({
      header: 'Pedido confirmado',
      message: '¡Gracias por elegir La Taza Bonita!',
      buttons: ['Aceptar']
    });

    await alerta.present();
  }

}