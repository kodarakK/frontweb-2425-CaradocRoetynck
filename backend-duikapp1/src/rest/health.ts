import Router from '@koa/router';
import * as healthService from '../service/health';
import type { Context } from 'koa';
import type { DuikAppContext, DuikAppState, KoaRouter } from '../types/koa';

/**
 * @swagger
 * components:
 *   responses:
 *     200OK:
 *       description: OK
 *     500InternalServerError:
 *       description: Internal Server Error
 */

/**
 * @swagger
 * /api/health/ping:
 *   get:
 *     summary: Check the health of the service
 *     tags: [Health]
 *     responses:
 *       200:
 *         $ref: '#/components/responses/200OK'
 *       500:
 *         $ref: '#/components/responses/500InternalServerError'
 */
const ping = async (ctx: Context) => {
  ctx.status = 200;
  ctx.body = healthService.ping();
};

/**
 * @swagger
 * /api/health/version:
 *   get:
 *     summary: Get the version of the service
 *     tags: [Health]
 *     responses:
 *       200:
 *         $ref: '#/components/responses/200OK'
 *       500:
 *         $ref: '#/components/responses/500InternalServerError'
 */
const getVersion = async (ctx: Context) => {
  ctx.status = 200;
  ctx.body = healthService.getVersion();
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: '/health' });

  router.get('/ping', ping);
  router.get('/version', getVersion);

  parent.use(router.routes()).use(router.allowedMethods());
};
