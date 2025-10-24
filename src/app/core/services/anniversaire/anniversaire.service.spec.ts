import { TestBed } from '@angular/core/testing';

import { AnniversaireService } from './anniversaire.service';

describe('AnniversaireService', () => {
  let service: AnniversaireService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AnniversaireService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
