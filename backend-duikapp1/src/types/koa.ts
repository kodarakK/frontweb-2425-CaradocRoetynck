import type { ParameterizedContext } from 'koa';
import type Application from 'koa';
import type Router from '@koa/router';

export interface DuikAppState { }

export interface DuikAppContext<
  Params = unknown,
  RequestBody = unknown,
  Query = unknown,
> {
  request: {
    body: RequestBody;
    query: Query;
  };

  params: Params;
}

export type KoaContext<
  ResponseBody = unknown,
  Params = unknown,
  RequestBody = unknown,
  Query = unknown,
> = ParameterizedContext<
  DuikAppState,
  DuikAppContext<Params, RequestBody, Query>,
  ResponseBody
>;

export interface KoaApplication 
  extends Application<DuikAppState, DuikAppContext> { }

export interface KoaRouter extends Router<DuikAppState, DuikAppContext> { }