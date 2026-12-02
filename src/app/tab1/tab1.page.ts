import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  IonSpinner,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonButton,
  IonBadge
} from '@ionic/angular';

import { Producto } from '../models/producto';
import { MenuService } from '../services/menu.service';
import { PedidoService } from '../services/pedido.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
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
    IonSpinner,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonButton,
    IonBadge
  ],
})
export class Tab1Page implements OnInit {

  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];

  categoriaSeleccionada = 'Todos';

  categorias = ['Todos', 'Cafés', 'Bebidas frías', 'Salados', 'Dulces'];

  cargando = true;
  error = '';

  constructor(
    private menuService: MenuService,
    private cdr: ChangeDetectorRef,
    private pedidoService: PedidoService
  ) {}

  ngOnInit() {
    this.cargarProductos();
  }

  ionViewWillEnter() {
    this.cdr.markForCheck();
  }

  cargarProductos() {
    this.menuService.obtenerProductos().subscribe({
      next: (datos) => {
        this.productos = datos;
        this.filtrarProductos();
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudo cargar el menú';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  cambiarCategoria(valor: string) {
    this.categoriaSeleccionada = valor;
    this.filtrarProductos();
  }

  filtrarProductos() {
    if (this.categoriaSeleccionada === 'Todos') {
      this.productosFiltrados = this.productos;
    } else {
      this.productosFiltrados = this.productos.filter(
        producto => producto.categoria === this.categoriaSeleccionada
      );
    }
  }

  agregarProducto(producto: Producto) {
    this.pedidoService.agregarProducto(producto);
  }

  quitarProducto(id: number) {
    this.pedidoService.quitarProducto(id);
  }

  obtenerCantidad(id: number): number {
    return this.pedidoService.obtenerCantidad(id);
  }

}