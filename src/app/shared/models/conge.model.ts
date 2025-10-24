export interface Conge {
  id: number;
  userId: number;
  type: string;
  dateDebut: Date;
  dateFin: Date;
  statut: 'EN_ATTENTE' | 'VALIDEE' | 'REFUSEE';
}
