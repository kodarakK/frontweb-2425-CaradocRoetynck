import Router from '@koa/router';
import type { Application } from 'koa';
import installItemRouter from './item';
import installUserRouter from './user';
import installLeningRouter from './lening';
import installActiviteitRouter from './activiteit';
import installHealthRouter from './health';
import installInschrijvingRouter from './inschrijving';
import type { DuikAppContext, DuikAppState, KoaApplication } from '../types/koa';

export default (app: KoaApplication) => {
  const router = new Router<DuikAppState, DuikAppContext>({prefix:'/api'});

  installUserRouter(router);
  installItemRouter(router);
  installLeningRouter(router);
  installActiviteitRouter(router);
  installHealthRouter(router);
  installInschrijvingRouter(router);

  app.use(router.routes()).use(router.allowedMethods());
};
