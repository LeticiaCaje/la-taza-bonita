import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonAccordion,
  IonAccordionGroup,
  IonItem,
  IonLabel
} from '@ionic/angular';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonAccordion,
    IonAccordionGroup,
    IonItem,
    IonLabel
  ],
})
export class Tab3Page {

  sucursales = [
    {
      id: '1',
      nombre: 'Sucursal San Lorenzo',
      ubicacion: 'Zona céntrica',
      horario: 'Lunes a sábado de 07:00 a 20:00'
    },
    {
      id: '2',
      nombre: 'Sucursal Asunción',
      ubicacion: 'Villa Morra',
      horario: 'Lunes a sábado de 07:00 a 21:00'
    },
    {
      id: '3',
      nombre: 'Sucursal Fernando de la Mora',
      ubicacion: 'Zona Norte',
      horario: 'Lunes a sábado de 08:00 a 20:00'
    }
  ];

  constructor() {}

}