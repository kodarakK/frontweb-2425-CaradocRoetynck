import type { Entity, ListResponse } from './common';
import type { Activiteit } from './activiteit';
import type { User } from './user';

export interface Inschrijving extends Entity {
  datum: Date;

  user: Pick<User, 'id' | 'firstName' | 'lastName' | 'email'>;
  activiteit: Pick<Activiteit,
    'id' |
    'naam' |
    'type' |
    'datum' |
    'plaats' |
    'isJeugd' |
    'beschrijving' |
    'aantalPlaatsen'>;
}

export interface InschrijvingCreateInput {
  userId: number | null;
  activiteitId: number | null;
  datum: Date;
}

export interface InschrijvingUpdateInput extends InschrijvingCreateInput { }

export interface GetAllInschrijvingResponse extends ListResponse<Inschrijving> { }
export interface GetInschrijvingByIdResponse extends Activiteit { }
export interface CreateInschrijvingResponse extends GetInschrijvingByIdResponse{ }
export interface UpdateInschrijvingResponse extends GetInschrijvingByIdResponse{ }