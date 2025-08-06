import type { Entity, ListResponse } from './common';
import type { Item } from './item';
import type { User } from './user';

export interface Ontlening extends Entity {
  startDate: Date;
  endDate: Date;
  User: Pick<User, 'id' | 'firstName' | 'lastName' | 'email'>;
  Item: Pick<
    Item,
    'type' | 'druk' | 'isJeugd' | 'isNitrox' | 'isOctopus' | 'liter' | 'maat'
  >;
  // user: User;
  // item: Item;
}

export interface OntleningDelete extends Entity {
  userId: number;
  itemId: number;
  startDate: Date;
  endDate: Date;
}

export interface OntleningCreateInput {
  userId: number;
  itemId: number;
  startDate: Date;
  endDate: Date;
}

export interface OntleningUpdateInput extends OntleningCreateInput {}

export interface CreateOntleningRequest extends OntleningCreateInput {}
export interface UpdateOntleningRequest extends OntleningUpdateInput {}

export interface GetAllOntleningenResponse extends ListResponse<Ontlening> {
  // user: User;
  // item: Item;
}

export interface GetOntleningByIdResponse {}
export interface CreateOntleningResponse extends GetOntleningByIdResponse {}
export interface UpdateOntleningResponse extends GetOntleningByIdResponse {}
