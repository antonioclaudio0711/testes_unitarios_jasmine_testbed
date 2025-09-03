import { Injectable } from '@angular/core';
import { LoggerService } from './logger.service';

@Injectable({
  providedIn: 'root'
})
export class CalculadoraService {
  public constructor(
    private _loggerService: LoggerService,
  ) { };

  public calcular(numero1: number, numero2: number, operacao: string): number | null{
    switch (operacao) {
      case "soma":
        return numero1 + numero2;

      case "subtração":
        return numero1 - numero2;

      case "divisão":
        return numero1 / numero2;

      case "multiplicação":
        return numero1 * numero2;

      default:
        this._loggerService.log("OPeração inexistente!");
        return null;
    }
  }
}
