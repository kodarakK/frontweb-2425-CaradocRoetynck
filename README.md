# Examenopdracht Front-end Web Development & Web Services

- Student: Caradoc Roetynck
- Studentennummer: 202396574
- E-mailadres: <mailto:caradoc.roetynck@student.hogent.be>

## Vereisten

Ik verwacht dat volgende software reeds geïnstalleerd is:

- [NodeJS](https://nodejs.org)
- [Yarn](https://yarnpkg.com)
- [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)

## Front-end

## Opstarten

Maak een `.env` bestand aan

In het `.env` bestand moet `VITE_API_URL` instellen.

Je moet eerste `yarn install` uitvoeren voor de dependencies te installeren. Dan `yarn dev` om de applicatie te starten.

## Testen

## Back-end

## Opstarten

voer eerste `yarn install` uit voor de depencies te installeren
zorg voor een `.env` bestand met `NODE_ENV` als 'development' of 'production' en `DATABASE_URL` met de url voor de mysql database in deze wijze: `DATABASE_URL="mysql://<gebruikersnaam>:<wachtwoord>@localhost:3306/<naamdb>"`

migrate de databank via dit commando: `yarn prisma migrate dev --name init`

als je de databank wilt resetten, voer dit commando uit: `yarn prisma migrate reset`

bij de eerste keer is het aangeraden om te seeden, zo heb je al voorbeeld data: `yarn prisma db seed`

voer dan `yarn start:dev` uit om het te laten runnen

## Testen
