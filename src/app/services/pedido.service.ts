import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

interface ProductoPedido extends Producto {
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class PedidoService {

  private pedido: ProductoPedido[] = [];

  agregarProducto(producto: Producto) {
    const existente = this.pedido.find(
      item => item.id === producto.id
    );

    if (existente) {
      existente.cantidad++;
    } else {
      this.pedido.push({
        ...producto,
        cantidad: 1
      });
    }
  }

  quitarProducto(id: number) {
    const existente = this.pedido.find(
      item => item.id === id
    );

    if (existente) {
      existente.cantidad--;

      if (existente.cantidad === 0) {
        this.pedido = this.pedido.filter(
          item => item.id !== id
        );
      }
    }
  }

  obtenerPedido(): ProductoPedido[] {
    return this.pedido;
  }

  obtenerCantidad(id: number): number {
    const producto = this.pedido.find(
      item => item.id === id
    );

    return producto ? producto.cantidad : 0;
  }

  obtenerTotal(): number {
    return this.pedido.reduce(
      (total, item) => total + item.precio * item.cantidad,
      0
    );
  }

  vaciarPedido() {
    this.pedido = [];
  }

}