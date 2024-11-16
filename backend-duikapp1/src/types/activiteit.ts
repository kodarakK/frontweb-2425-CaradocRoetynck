import type { Entity, ListResponse } from './common';

export interface Activiteit extends Entity {
  type: string;
  naam: string;
  beschrijving: string;
  datum: Date;
  isJeugd: boolean;
  plaats: string;
  aantalPlaatsen: number;
};

export interface ActiviteitCreateInput {
  id: number;
  type: string ;
  naam: string ;
  beschrijving: string ;
  datum: Date ;
  isJeugd: boolean ;
  plaats: string ;
  aantalPlaatsen: number ;
};

export interface ActiviteitUpdateInput extends ActiviteitCreateInput {};

export interface CreateActiviteitRequest extends Activiteit{ };
export interface UpdateActiviteitRequest extends ActiviteitUpdateInput {
  items: Activiteit; 
};

export interface GetAllActiviteitenResponse extends ListResponse<Activiteit> {};
export interface GetActiviteitByIdResponse extends Activiteit {
};
export interface CreateActiviteitResponse extends GetActiviteitByIdResponse {};
export interface UpdateActiviteitResponse extends GetActiviteitByIdResponse {};