import { TestBed } from '@angular/core/testing';
import { propietariosServices } from './propietario-services';

describe('PropietarioServices', () => {
  let service: propietariosServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(propietariosServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
