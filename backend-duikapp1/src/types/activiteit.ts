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
  type: string | null;
  naam: string | null;
  beschrijving: string | null;
  datum: Date | null;
  isJeugd: boolean | null;
  plaats: string | null;
  aantalPlaatsen: number | null;
};

export interface ActiviteitUpdateInput extends ActiviteitCreateInput { };

export interface GetAllActiviteitenResponse extends ListResponse<Activiteit> { }
export interface GetActiviteitByIdResponse extends Activiteit { }
export interface CreateActiviteitResponse extends GetActiviteitByIdResponse{ }
export interface UpdateActiviteitResponse extends GetActiviteitByIdResponse{ }