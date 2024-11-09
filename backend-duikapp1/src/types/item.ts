import type { Entity, ListResponse } from './common';

export interface Item extends Entity {
  type: string;
  liter: number;
  druk: number;
  maat: string;
  isJeugd: boolean;
  isNitrox: boolean;
  isOctopus: boolean;
}

export interface ItemCreateInput {
  type: string | null;
  liter: number | null;
  druk: number | null;
  maat: string | null;
  isJeugd: boolean | null;
  isNitrox: boolean | null;
  isOctopus: boolean | null;
}

export interface ItemUpdateInput extends ItemCreateInput { }

export interface GetAllItemsResponse extends ListResponse<Item> { }
export interface GetItemByIdResponse extends Item { }
export interface CreateItemResponse extends GetItemByIdResponse{ }
export interface UpdateItemResponse extends GetItemByIdResponse{ }