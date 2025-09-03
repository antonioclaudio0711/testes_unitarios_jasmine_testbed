import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  public constructor() {};

  public log(mensagem: string): void {
    console.log(mensagem);
  }
}
