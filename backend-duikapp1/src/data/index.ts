import { Sequelize } from 'sequelize';
import { getLogger } from '../core/logging';
import { env } from 'process';

const seq = new Sequelize(env.DB_NAME, env.DB_USERNAME, env.DB_PASS, {
  host: env.DB_HOST,
  port: 3306,
  dialect: 'mysql',
});

export async function ConnectToDB() {
  try {
    await seq.authenticate();
    getLogger().info('connected succesfully');
  } catch (error) {
    getLogger().info(`connected unsuccesfully: ${error}`);
  }
}

export async function makeTables() {
  const User = seq.define('Users', {
    voornaam: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    achternaam: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    password: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    email: {
      type: Sequelize.STRING,
    },
    geboorteDatum: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });

  try {
    await User.sync();
    getLogger().info('all tables synced');
  } catch (error) {
    getLogger().error(error);
  }
}