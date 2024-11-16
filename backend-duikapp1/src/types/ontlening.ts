import type { Entity, ListResponse } from './common';
import type { User } from './user';
import type { Item } from './item';

export interface Ontlening extends Entity {
  startDate: Date;
  endDate: Date;
  user: Pick<User, 'id' | 'firstName' | 'lastName' | 'email'>;
  item: Pick<Item, 'id' | 'type' | 'druk' | 'isJeugd' | 'isNitrox' | 'isOctopus' | 'liter' | 'maat'>;
}

export interface OntleningCreateInput {
  userId: number;
  itemId: number;
  startDate: Date;
  endDate: Date;
}

export interface OntleningUpdateInput extends OntleningCreateInput { }

export interface CreateOntleningRequest extends OntleningCreateInput { };
export interface UpdateOntleningRequest extends OntleningUpdateInput { };

export interface GetAllOntleningenResponse extends ListResponse<Ontlening> { }
export interface GetOntleningByIdResponse extends Ontlening { }
export interface CreateOntleningResponse extends GetOntleningByIdResponse{ }
export interface UpdateOntleningResponse extends GetOntleningByIdResponse{ }
