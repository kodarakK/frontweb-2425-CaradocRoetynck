import Koa from 'koa';
import { getLogger } from './core/logging';
import bodyParser from 'koa-bodyparser';
import Router from '@koa/router';
import * as LeningService from './service/leningen';

const app = new Koa();

app.use(bodyParser());

const router = new Router();

router.get('/api/leningen', async (ctx) => {
  ctx.body = {
    items: LeningService.getAll(),
  };
});

router.get('/api/items', async (ctx) => {
  ctx.body = '["items":[{"type": "Jacket","maat": "xl"}]]';
});

app.use(router.routes());
app.use(router.allowedMethods());

app.listen(9000, () => {
  getLogger().info(' Server listening on http://127.0.0.1:9000');
});
