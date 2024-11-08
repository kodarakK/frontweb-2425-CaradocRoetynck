import { Sequelize, DataTypes } from 'sequelize';
import { getLogger } from '../core/logging';
import { env } from 'process';

export const seq = new Sequelize(env.DB_NAME || '', env.DB_USERNAME || '', env.DB_PASS, {
  host: env.DB_HOST || '',
  port: 3306,
  dialect: 'mysql',
  logging: false,
});

export async function ConnectToDB() {
  try {
    await seq.authenticate();
    getLogger().info('connected succesfully');
  } catch (error) {
    getLogger().info(`connected unsuccesfully: ${error}`);
  }
}

export async function startDB() {
  // makeTables();
  try {
    User.hasMany(Lening);
    Lening.belongsTo(User);
    User.belongsToMany(Item, { through: Lening });
    Item.belongsToMany(User, { through: Lening });

    // await seed();

  } catch (error) {
    getLogger().error(error);
  }
}

export const User = seq.define('user', {
  id: {
    type: DataTypes.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  },
  voornaam: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  achternaam: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
  },
  geboorteDatum: {
    type: DataTypes.DATE,
    allowNull: false,
  },
});

export const Item = seq.define('item', {
  id: {
    type: DataTypes.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  maat: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  liter: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  druk: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  isNitrox: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  isJeugd: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  isOctopus: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
});

export const Lening = seq.define('lening', {
  id: {
    type: DataTypes.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  },
  vanDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  totDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
});

export const Activiteit = seq.define('activiteit', {
  id: {
    type: DataTypes.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  },
  naam: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  beschrijving: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  datum: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  plaats: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  aantalPlaatsen: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  isJeugd: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
});

export const Inschrijving = seq.define('inschrijving', {
  id: {
    type: DataTypes.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  },
  inschrijvingsDatum: {
    type: DataTypes.DATE,
    allowNull: false,
  },
});
// async function makeTables() {
//   try {
//     // await User.sync();
//     // await Item.sync();
//     // await Lening.sync();
//     // await Activiteit.sync();
//     // await Inschrijving.sync();
//     seq.sync({ force: true, alter: true });
//     getLogger().info('all tables synced');
//   } catch (error) {
//     getLogger().error(error);
//   }

// }
async function seed() {
  seq.sync({ alter: true }).then(() => {
    getLogger().info('Seeding database');
    const items = Item.bulkBuild([{
      type: 'Jacket',
      maat: 'xl',
      liter: undefined,
      druk: undefined,
      isNitrox: undefined,
      isJeugd: false,
      isOctopus: undefined,
    },
    {
      type: 'Jacket',
      maat: 'xl',
      liter: undefined,
      druk: 200,
      isNitrox: undefined,
      isJeugd: false,
      isOctopus: undefined,
    }, {
      type: 'Jacket',
      maat: 'xl',
      liter: undefined,
      druk: undefined,
      isNitrox: undefined,
      isJeugd: false,
      isOctopus: undefined,
    },

    {
      type: 'Fles',
      maat: undefined,
      liter: 12,
      druk: 200,
      isNitrox: false,
      isJeugd: false,
      isOctopus: undefined,
    },
    {
      type: 'Fles',
      maat: undefined,
      liter: 12,
      druk: 200,
      isNitrox: true,
      isJeugd: false,
      isOctopus: undefined,
    },
    {
      type: 'Fles',
      maat: undefined,
      liter: 7,
      druk: 200,
      isNitrox: false,
      isJeugd: true,
      isOctopus: undefined,
    },

    {
      type: 'Fles',
      maat: undefined,
      liter: 5,
      druk: 200,
      isNitrox: false,
      isJeugd: true,
      isOctopus: undefined,
    },

    {
      type: 'Ontspanner',
      maat: undefined,
      liter: undefined,
      druk: 200,
      isNitrox: false,
      isJeugd: true,
      isOctopus: false,
    },

    {
      type: 'Ontspanner',
      maat: undefined,
      liter: undefined,
      druk: 300,
      isNitrox: false,
      isJeugd: false,
      isOctopus: false,
    },
    ]);

    const leningen = Lening.bulkBuild([
      {
        vanDate: '2021-05-08T00:00:00.000Z',
        totDate: '2021-06-08T00:00:00.000Z',
        userId: 1,
        itemId: 1,
      },
      {
        vanDate: '2021-05-08T00:00:00.000Z',
        totDate: '2021-06-08T00:00:00.000Z',
        userId: 2,
        itemId: 2,
      },

    ]);

    const users = User.bulkBuild([
      {
        id: 1,
        voornaam: 'mock',
        achternaam: 'data',
        email: 'mock@data.be',
        password: 'password',
        geboorteDatum: '2021-05-08T00:00:00.000Z',
      },
      {
        id: 2,
        voornaam: 'data',
        achternaam: 'mock',
        email: 'data@mock.be',
        password: 'password',
        geboorteDatum: '2021-05-08T00:00:00.000Z',
      },
    ]);

    const activiteiten = Activiteit.bulkBuild([
      {
        id: 1,
        naam: 'Duik',
        beschrijving: 'Duik in de Oosterschelde',
        datum: '2021-05-08T00:00:00.000Z',
        plaats: 'Oosterschelde',
        aantalPlaatsen: 10,
        isJeugd: true,
      },
      {
        id: 2,
        naam: 'Duik',
        beschrijving: 'Duik in de Oosterschelde',
        datum: '2021-05-08T00:00:00.000Z',
        plaats: 'Oosterschelde',
        aantalPlaatsen: 10,
        isJeugd: true,
      },
      {
        id: 3,
        naam: 'Duik',
        beschrijving: 'Duik in de Oosterschelde',
        datum: '2021-05-08T00:00:00.000Z',
        plaats: 'Oosterschelde',
        aantalPlaatsen: 10,
        isJeugd: true,
      },
      {
        id: 4,
        naam: 'Training',
        beschrijving: 'Training in het zwembad',
        datum: '2024-05-08T00:00:00.000Z',
        plaats: 'Avelgem',
        aantalPlaatsen: 0,
        isJeugd: true,
      },
      {
        id: 5,
        naam: 'Duik',
        beschrijving: 'Duik in de Oosterschelde',
        datum: '2021-05-08T00:00:00.000Z',
        plaats: 'Oosterschelde',
        aantalPlaatsen: 10,
        isJeugd: false,
      },
      {
        id: 6,
        naam: 'Duik',
        beschrijving: 'Duik aan de Zeeland brug',
        datum: '2021-04-08T00:00:00.000Z',
        plaats: 'Zeeland brug',
        aantalPlaatsen: 10,
        isJeugd: true,
      },
      {
        id: 7,
        naam: 'Duik',
        beschrijving: 'Duik in de Oosterschelde',
        datum: '2021-05-08T00:00:00.000Z',
        plaats: 'Oosterschelde',
        aantalPlaatsen: 10,
        isJeugd: true,
      },
    ]);

    // uncomment this to seed the database

    items.forEach(async (item) => {
      await item.save();
    });

    leningen.forEach(async (lening) => {
      await lening.save();
    });

    users.forEach(async (user) => {
      await user.save();
    });

    activiteiten.forEach(async (activiteit) => {
      await activiteit.save();
    });
  }).then(() => {
    getLogger().info('Seeding succesful');
  }).catch((error) => {
    getLogger().error(error);
  });
}