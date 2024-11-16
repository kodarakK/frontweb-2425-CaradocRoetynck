import type { Entity, ListResponse } from './common';
import type { Activiteit } from './activiteit';
import type { User } from './user';

export interface Inschrijving extends Entity {
  datum: Date;

  user: Pick<User, 'id' | 'firstName' | 'lastName' | 'email'>;
  activiteit: Pick<Activiteit, 
  'id' | 
  'datum' | 
  'type' |
  'naam' |
  'beschrijving' |
  'isJeugd' |
  'plaats' |
  'aantalPlaatsen' 
  >;
}

export interface InschrijvingCreateInput {
  userId: number;
  activiteitId: number;
  datum: Date;
}

export interface InschrijvingUpdateInput extends InschrijvingCreateInput { }

export interface CreateInschrijvingRequest extends InschrijvingCreateInput { };
export interface UpdateInschrijvingRequest extends InschrijvingUpdateInput { };

export interface GetAllInschrijvingResponse extends ListResponse<Inschrijving> { }
export interface GetInschrijvingByIdResponse extends Inschrijving { }
export interface CreateInschrijvingResponse extends GetInschrijvingByIdResponse{ }
export interface UpdateInschrijvingResponse extends GetInschrijvingByIdResponse{ }