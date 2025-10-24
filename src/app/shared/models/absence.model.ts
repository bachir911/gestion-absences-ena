export interface Absence {
  id: number;
  userId: number;
  motif: string;
  dateDebut: Date;
  dateFin: Date;
  statut: 'EN_ATTENTE' | 'VALIDEE' | 'REFUSEE';
}
