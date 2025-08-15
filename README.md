# Examenopdracht Front-end Web Development & Web Services

- Student: Caradoc Roetynck
- Studentennummer: 202396574
- E-mailadres: <mailto:caradoc.roetynck@student.hogent.be>

## Vereisten

Ik verwacht dat volgende software reeds geïnstalleerd is:

- [NodeJS](https://nodejs.org)
- [Yarn](https://yarnpkg.com)
- [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)


nodeemailer
schedulex

## Front-end

## Opstarten

Maak een `.env` bestand aan.

In het `.env` bestand je moet `VITE_API_URL` instellen.

Je moet eerste `yarn install` uitvoeren voor de dependencies te installeren. Dan `yarn start:dev` om de applicatie te starten.

## Testen

zorg dat de backend en de frontend draaien

om te testen:
```sh
yarn test
```

## Back-end

## Opstarten

voer eerste `yarn install` uit voor de depencies te installeren
zorg voor een `.env` bestand met `NODE_ENV` als 'development' of 'production' en `DATABASE_URL` met de url voor de mysql database in deze wijze: `DATABASE_URL="mysql://<gebruikersnaam>:<wachtwoord>@<server ip>:<poort>/<naamdb>"`

migrate de databank via dit commando: `yarn prisma migrate dev`, dit zou de databank moeten seeden, zoniet:

> `yarn prisma db seed`

voer dan `yarn start:dev` uit om het te laten runnen

## Testen

voor de backend, zorg voor een `.env.test` met `NODE_ENV=testing` en de `DATABASE_URL` in het zelfde formaat, maar met de test database

voer dan `yarn migrate:test` uit.

om de testen uit te voeren type je dit: `yarn test`
