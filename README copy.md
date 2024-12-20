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

1. Maak een `.env` bestand aan

In het `.env` bestand moet `VITE_API_URL` instellen.

Je moet eerste `yarn install` uitvoeren voor de dependencies te installeren. Dan `yarn dev` om de applicatie te starten.


## Back-end

### opstarten

1. Installeer de depencies:
  ```sh
  yarn install
  ```
2. Zorg voor een `.env` bestand met de volgdende inhoud:
  ```
  NODE_ENV=development # of 'production'
  DATABASE_URL="mysql://<gebruikersnaam>:<wachtwoord>@localhost:3306/<naamdb>"
  ```
3. Migreer de databank
  ```sh
  yarn prisma migrate dev
  ```

4. Start de server:
  ```sh
  yarn dev
  ```

## Testen

> zorg dat de depencies zijn geinstalleerd: `yarn install`

1. Zorg voor een `.env.test` bestand met de volgdende inhoud:
  ```
  NODE_ENV=testing
  DATABASE_URL="mysql://<gebruikersnaam>:<wachtwoord>@localhost:3306/<naamdb>"
  ```
  > naamdb moet de test db zijn

2. Migreer de databank
  ```sh
  yarn migrate:test 
  ```

3. Voer de testen uit:
  ```sh
  yarn test
  ```

. 


HOMe => duikvlag

op home page +> die aflbeelding

alles zoals items van css