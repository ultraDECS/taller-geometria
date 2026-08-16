import { Component } from '@angular/core';
import { NgIf } from '@angular/common';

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

import { TrianguloEscaleno } from '../../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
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
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
})
export class TrianguloComponent {

  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;

  perimetro: number | null = null;
  mostrarResultado = false;

  calcular(): void {

    if (
      this.ladoA !== null &&
      this.ladoB !== null &&
      this.ladoC !== null &&
      this.ladoA > 0 &&
      this.ladoB > 0 &&
      this.ladoC > 0
    ) {

      const triangulo = new TrianguloEscaleno(
        this.ladoA,
        this.ladoB,
        this.ladoC
      );

      this.perimetro = triangulo.calcularPerimetro();

      this.mostrarResultado = true;
    }
  }
}