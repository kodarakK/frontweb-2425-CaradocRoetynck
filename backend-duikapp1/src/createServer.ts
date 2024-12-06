import Koa from 'koa';
import { getLogger } from './core/logging';
import installRest from './rest';
import { initializeData, shutdownData } from './data/index';
import type { DuikAppContext, DuikAppState, KoaApplication } from './types/koa';
import installMiddlewares from './core/installMiddlewares';
import config from 'config';

export interface Server {
  getApp(): KoaApplication,
  start(): Promise<void>,
  stop(): Promise<void>
}

const port = config.get<number>("port");

export default async function createServer(): Promise<Server> {

  const app = new Koa<DuikAppState, DuikAppContext>();

  installMiddlewares(app);

  await initializeData();

  installRest(app);

  return {
    getApp() {
      return app;
    },
    start() {
      return new Promise<void>((resolve) => {
        app.listen(port, () => {
          getLogger().info(` Server listening on http://127.0.0.1:${port}`);
        });
        resolve();
      });
    },
    async stop() {
      app.removeAllListeners();
      await shutdownData();
      getLogger().info('bye');
    },
  };
}