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

export interface CreateInschrijvingRequest extends Omit<InschrijvingCreateInput, 'userId'> { };
export interface UpdateInschrijvingRequest extends Omit<InschrijvingUpdateInput, 'userId'> { };

export interface GetAllInschrijvingResponse extends ListResponse<InschrijvingCreateInput> { }
export interface GetInschrijvingByIdResponse extends InschrijvingCreateInput{
  // user: User, activiteit: Activiteit 
}
export interface CreateInschrijvingResponse extends GetInschrijvingByIdResponse{ }
export interface UpdateInschrijvingResponse extends GetInschrijvingByIdResponse{ }