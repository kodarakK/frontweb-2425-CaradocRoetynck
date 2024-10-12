import Koa from 'koa';
import { getLogger } from './core/logging';
import bodyParser from 'koa-bodyparser';
import Router from '@koa/router';
import * as LeningService from './service/leningen';
import * as ItemService from './service/items';
import * as ActiviteitService from './service/activiteiten';
import * as UserService from './service/users';

const app = new Koa();

app.use(bodyParser());

const router = new Router();

// algemeen
router.get('/api/users', async (ctx) => {
  ctx.body = UserService.getAll();
});
router.get('/api/users/:id', async (ctx) => {
  ctx.body = UserService.getById(Number(ctx.params.id));
});

// lengingen
router.get('/api/leningen', async (ctx) => {
  ctx.body = {
    items: LeningService.getAll(),
  };
});
router.get('/api/leningen/:id', async (ctx) => {
  ctx.body = LeningService.getById(Number(ctx.params.id));
});

// inventaris
router.get('/api/items', async (ctx) => {
  ctx.body = {
    items: ItemService.getAll(),
  }
});
router.get('/api/items/:id', async (ctx) => {
  ctx.body = ItemService.getById(Number(ctx.params.id));
});

// activiteiten
router.get('/api/activiteiten', async (ctx) => {
  ctx.body = {
    items: ActiviteitService.getAll(),
  }
});
router.get('/api/activiteiten/:id', async (ctx) => {
  ctx.body = ActiviteitService.getById(Number(ctx.params.id));
});

app.use(router.routes());
app.use(router.allowedMethods());

app.listen(9000, () => {
  getLogger().info(' Server listening on http://127.0.0.1:9000');
});
