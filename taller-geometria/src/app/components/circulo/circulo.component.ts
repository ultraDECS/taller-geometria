import { Component } from '@angular/core';
import { NgIf, DecimalPipe } from '@angular/common';

import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonItem,
  IonLabel,
  IonInput,
  IonButton
} from '@ionic/angular/standalone';

import { FormsModule } from '@angular/forms';

import { Circulo } from '../../models/circulo';

@Component({
  selector: 'app-circulo',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    DecimalPipe,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonImg,
    IonItem,
    IonLabel,
    IonInput,
    IonButton
  ],
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
})
export class CirculoComponent {

  radio: number | null = null;
  perimetro: number | null = null;
  mostrarResultado = false;

  calcular(): void {

    if (this.radio !== null && this.radio > 0) {

      const circulo = new Circulo(this.radio);

      this.perimetro = circulo.calcularPerimetro();

      this.mostrarResultado = true;
    }
  }
}