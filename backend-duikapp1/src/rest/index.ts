import Router from '@koa/router';
import installItemRouter from './item';
import installUserRouter from './user';
import installLeningRouter from './lening';
import installActiviteitRouter from './activiteit';
import installHealthRouter from './health';
import installInschrijvingRouter from './inschrijving';
import type { DuikAppContext, DuikAppState, KoaApplication } from '../types/koa';
import installSessionRouter from './session';

export default (app: KoaApplication) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: '/api' });
  /**
 * @swagger
 * components:
 *   schemas:
 *     Base:
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: integer
 *           format: "int32"
 *   parameters:
 *     idParam:
 *       in: path
 *       name: id
 *       description: Id of the item to fetch/update/delete
 *       required: true
 *       schema:
 *         type: integer
 *         format: "int32"
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *   responses:
 *     400BadRequest:
 *       description: You provided invalid data
 *     401Unauthorized:
 *       description: you need to be authorized 
 *     403Forbidden:
 *       description: you don't have acces to this resource
 *     404NotFound:
 *       description: The requested resource could not be found
 */

  installUserRouter(router);
  installItemRouter(router);
  installLeningRouter(router);
  installActiviteitRouter(router);
  installHealthRouter(router);
  installInschrijvingRouter(router);
  installSessionRouter(router);

  app.use(router.routes()).use(router.allowedMethods());
};
