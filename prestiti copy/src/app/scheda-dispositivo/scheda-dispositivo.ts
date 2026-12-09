import { Component } from '@angular/core';
import { IDispositivo } from '../interfaces/i-dispositivo'

const VITA_ATTESA_ANNI = 6;

@Component({
  imports: [],
  selector: 'app-scheda-dispositivo',
  styleUrl: './scheda-dispositivo.css',
  templateUrl: './scheda-dispositivo.html',
})
export class SchedaDispositivo {
  private classe: string = '4B Informatica';
  private numeroOre: number = 132;

  private mioDispositivo: IDispositivo = {
    id: 1,
    inventario: 'INV-0101',
    tipo: 'notebook',
    marca: 'Lenovo',
    modello: 'ThinPad L14',
    anno: 2023,
    stato: 'disponibile',
  };

  lunghezzaBarraVita(): number {
    const anniTrascorsi = new Date().getFullYear() - this.mioDispositivo.anno;
    const percentuale = (anniTrascorsi / VITA_ATTESA_ANNI) * 100;
    return Math.min(100, Math.max(0, Math.round(percentuale)));
  }
}
