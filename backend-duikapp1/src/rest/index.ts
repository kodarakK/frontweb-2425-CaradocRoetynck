import Router from '@koa/router';
import type { Application } from 'koa';
import installItemRouter from './item';
import installUserRouter from './user';
import installLeningRouter from './lening';
import installActiviteitRouter from './activiteit';
import installHealthRouter from './health';
import installInschrijvingRouter from './inschrijving';

export default (app: Application) => {
    const router = new Router({prefix:'/api'});

    installUserRouter(router);
    installItemRouter(router);
    installLeningRouter(router);
    installActiviteitRouter(router);
    installHealthRouter(router);
    installInschrijvingRouter(router);


    app.use(router.routes()).use(router.allowedMethods());
}
