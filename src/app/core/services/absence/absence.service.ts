// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class AbsenceService {

//   constructor() { }
// }

// import { Injectable } from '@angular/core';
// import { Observable, of } from 'rxjs';
// import { Absence } from '../../../shared/models/absence.model';

// @Injectable({ providedIn: 'root' })
// export class AbsenceService {
//   private absences: Absence[] = [
//     { id: 1, userId: 1, motif: 'Maladie', dateDebut: new Date(), dateFin: new Date(), statut: 'EN_ATTENTE' }
//   ];

//   getAbsences(): Observable<Absence[]> {
//     return of(this.absences);
//   }

//   addAbsence(absence: Absence): void {
//     this.absences.push({ ...absence, id: this.absences.length + 1 });
//   }
// }

import { Injectable } from '@angular/core';

export interface DemandeAbsence {
  id: number;
  nom: string;
  dateDebut: Date;
  dateFin: Date;
  motif: string;
}

@Injectable({ providedIn: 'root' })
export class DemandeAbsenceService {
  private absences: DemandeAbsence[] = [
    { id: 1, nom: 'Ali Traoré', dateDebut: new Date('2025-10-10'), dateFin: new Date('2025-10-12'), motif: 'Congé maladie' },
    { id: 2, nom: 'Fatou Diop', dateDebut: new Date('2025-10-15'), dateFin: new Date('2025-10-17'), motif: 'Raisons familiales' }
  ];

  getAll(): DemandeAbsence[] {
    return [...this.absences];
  }

  add(demande: DemandeAbsence) {
    demande.id = this.absences.length + 1;
    this.absences.push(demande);
  }
}
