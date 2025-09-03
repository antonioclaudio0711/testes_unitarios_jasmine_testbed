import { TestBed } from '@angular/core/testing';

import { LoggerService } from './logger.service';

describe('Logger', () => {
  let service: LoggerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],

      declarations: [],
      
      providers: [
        LoggerService,
      ],
      
      schemas: [],
    });
    service = TestBed.inject(LoggerService);
  });

  it('O componente LoggerService deve ser criado!', () => {
    expect(service).toBeTruthy();
  });
});
