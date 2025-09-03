import { TestBed } from '@angular/core/testing';

import { CalculadoraService } from './calculadora.service';
import { LoggerService } from './logger.service';

describe('Calculadora', () => {
  let service: CalculadoraService;
  let loggerSpy: jasmine.SpyObj<LoggerService>;

  beforeEach(() => {
    loggerSpy = jasmine.createSpyObj("LoggerService", [
      "log",
    ]);

    TestBed.configureTestingModule({
      imports: [],

      declarations: [],

      providers: [
        CalculadoraService,
        {
          provide: LoggerService,
          useValue: loggerSpy,
        }
      ],

      schemas: [],
    });

    service = TestBed.inject(CalculadoraService);
  });

  it('O componente CalculadoraService deve ser criado!', () => {
    expect(service).toBeTruthy();
  });

  it("Deve somar corretamente dois números!", () => {
    const primeiroNumero: number = 10;
    const segundoNumero: number = 5;
    const soma: number = primeiroNumero + segundoNumero;
    const resultado: number | null = service.calcular(primeiroNumero, segundoNumero, "soma");

    expect(resultado).toBe(soma, `O resultado da soma entre os valores ${primeiroNumero} e ${segundoNumero} deve ser igual a ${soma}!`);
  });

  it("Deve subtrair corretamente dois valores!", () => {
    const primeiroNumero: number = 10;
    const segundoNumero: number = 5;
    const subtracao: number = primeiroNumero - segundoNumero;
    const resultado: number | null = service.calcular(primeiroNumero, segundoNumero, "subtração"); 

    expect(resultado).toBe(subtracao, `O resultado da subtração entre os valores ${primeiroNumero} e ${segundoNumero} deve ser igual a ${subtracao}!`);
  });

  it("Deve multiplicar corretamente dois valores!", () => {
    const primeiroNumero: number = 10;
    const segundoNumero: number = 5;
    const multiplicacao: number = primeiroNumero * segundoNumero;
    const resultado: number | null = service.calcular(primeiroNumero, segundoNumero, "multiplicação"); 

    expect(resultado).toBe(multiplicacao, `O resultado da multiplicação entre os valores ${primeiroNumero} e ${segundoNumero} deve ser igual a ${multiplicacao}!`);
  });

  it("Deve dividir corretamente dois valores!", () => {
    const primeiroNumero: number = 10;
    const segundoNumero: number = 5;
    const divisao: number = primeiroNumero / segundoNumero;
    const resultado: number | null = service.calcular(primeiroNumero, segundoNumero, "divisão"); 

    expect(resultado).toBe(divisao, `O resultado da divisão entre os valores ${primeiroNumero} e ${segundoNumero} deve ser igual a ${divisao}!`);
  });

  it("Deve retornar uma mensagem no console quando a operação não existir!", () => {
    const resultado: number | null = service.calcular(1, 1, "operação inexistente");
    
    expect(resultado).toBeNull();
    expect(loggerSpy.log).toHaveBeenCalledTimes(1);
  });
});
