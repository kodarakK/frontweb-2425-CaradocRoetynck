import type { ListResponse } from './common';

export interface Item {
  type: string;
  liter: number;
  druk: number;
  maat: string;
  isJeugd: boolean;
  isNitrox: boolean;
  isOctopus: boolean;
}

export interface ItemCreateInput extends Item { }
export interface ItemUpdateInput extends ItemCreateInput { }

export interface CreateItemRequest extends ItemCreateInput { }
export interface UpdateItemRequest extends ItemUpdateInput { }

export interface GetAllItemsResponse extends ListResponse<Item> { }
export interface GetItemByIdResponse {
  items: Item | null;
}
export interface CreateItemResponse extends GetItemByIdResponse {
}
export interface UpdateItemResponse extends GetItemByIdResponse { }