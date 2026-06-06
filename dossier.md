# Dossier

- Student: Caradoc Roetynck
- Studentennummer: 202396574
- E-mailadres: <mailto:caradoc.roetynck@student.hogent.be>
- Demo: [Demo](https://hogent.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=02049080-a222-49e6-b04b-b33a0107531a)
- GitHub-repository: [github repo](https://github.com/HOGENT-frontendweb/frontendweb-2425-CaradocRoetynck.git)

> https://github.com/HOGENT-frontendweb/frontendweb-2425-CaradocRoetynck.git

- Front-end Web Development

  - Online versie: [online website](https://ccr-frontend-website.onrender.com)

    > https://ccr-frontend-website.onrender.com

- Web Services:

  - Online versie: [online api](https://ccr-duikapp-api.onrender.com):

    > https://ccr-duikapp-api.onrender.com

## Logingegevens

### Lokaal

#### User

- Gebruikersnaam/e-mailadres: karine.samyn@hogent.be
- Wachtwoord: 12345678

#### Admin

- Gebruikersnaam/e-mailadres: mock@data.be
- Wachtwoord: 12345678

### Online

#### User

- Gebruikersnaam/e-mailadres: karine.samyn@hogent.be
- Wachtwoord: 12345678

#### Admin

- Gebruikersnaam/e-mailadres: mock@data.be
- Wachtwoord: 12345678

## Projectbeschrijving

Ik heb de vraag gehad van mijn duikclub: 'zie jij het zitten om een nieuwe website te maken?'.
Ik heb in de grote vakantie zaken opgezogd, en toen moest ik een project kiezen voor school.
Ik dacht direct aan mijn duikclub.

Dit is een site waarop je activiteiten kunt aanmaken, verwijderen en je erop kan inschrijven.
Deze inschrijvingen kan je ook verwijderen (uitschrijven).
Dit zorgt ervoor dat er een soort agenda systeem is om activiteiten en inschrijvingen bij te houden.

Naast de activiteiten en inschrijvingen heb je ook items die je kan uitlenen.
De items zijn updatebaar en de leningen verwijderbaar.

![erd](./screenshots/erd.png)

## Screenshots

![de email (van ethereal) wordt verzonden](./screenshots/screenshot-email-gets-send.png)

## API calls

run de backend -> http://localhost:9000/api/swagger

### Activiteiten

- `GET /api/activiteiten`: alle activiteiten ophalen
- `GET /api/activiteiten/:id`: 1 activiteit ophalen met bepaald id
- `POST /api/activiteiten`: een activiteit aanmaken
- `PUT /api/activiteiten/:id`: een activiteit updaten met een bepaald id
- `DELETE /api/activiteiten/:id`: een activiteiten verwijderen met een bepaald id

### Inschrijvingen

- `GET /api/activiteiten/inschrijvingen`: alle inschrijvingen ophalen
- `GET /api/activiteiten/inschrijvingen/:id`: 1 inschrijving ophalen met bepaald id
- `POST /api/activiteiten/inschrijvingen`: een inschrijving aanmaken
- `PUT /api/activiteiten/inschrijvingen/:id`: een inschrijving updaten met een bepaald id
- `DELETE /api/activiteiten/inschrijvingen/:id`: een inschrijving verwijderen met een bepaald id

### Items

- `GET /api/items`: alle items ophalen
- `GET /api/items/:id`: 1 item ophalen met bepaald id
- `POST /api/items`: een item aanmaken
- `PUT /api/items/:id`: een item updaten met een bepaald id
- `DELETE /api/items/:id`: een item verwijderen met een bepaald id

### Leningen

- `GET /api/items/leningen`: alle leningen ophalen
- `GET /api/items/leningen/:id`: 1 lening ophalen met bepaald id
- `POST /api/items/leningen`: een lening aanmaken
- `PUT /api/items/leningen/:id`: een lening updaten met een bepaald id
- `DELETE /api/items/leningen/:id`: een lening verwijderen met een bepaald id

### Gebruikers

- `GET /api/users`: alle gebruikers ophalen
- `GET /api/users/:id`: gebruiker met een bepaald id ophalen
- `POST /api/users`: een user aanmaken
- `PUT /api/users/:id`: een user updaten met een bepaald id
- `DELETE /api/user/:id`: een user verwijderen met een bepaald id
- `GET /api/users/me/inschrijvingen`: alle inschrijvingen van de ingelogde user ophalen
- `GET /api/users/me/leningen`: alle leningen van de ingelogde user ophalen

### Health

- `GET /api/health/ping`: kijken hoe het staat met de service
- `GET /api/health/version`: de versie ophalen

## Behaalde minimumvereisten

### Front-end Web Development

#### Componenten

- [x] heeft meerdere componenten - dom & slim (naast login/register)
- [x] applicatie is voldoende complex
- [x] definieert constanten (variabelen, functies en componenten) buiten de component
- [x] minstens één form met meerdere velden met validatie (naast login/register)
- [x] login systeem

#### Routing

- [x] heeft minstens 2 pagina's (naast login/register)
- [x] routes worden afgeschermd met authenticatie en autorisatie

#### State management

- [x] meerdere API calls (naast login/register)
- [x] degelijke foutmeldingen indien API-call faalt
- [x] gebruikt useState enkel voor lokale state
- [x] gebruikt gepast state management voor globale state - indien van toepassing

#### Hooks

- [x] gebruikt de hooks op de juiste manier

#### Algemeen

- [x] een aantal niet-triviale én werkende e2e testen
- [x] minstens één extra technologie
- [x] node_modules, .env, productiecredentials... werden niet gepushed op GitHub
- [x] maakt gebruik van de laatste ES-features (async/await, object destructuring, spread operator...)
- [x] de applicatie start zonder problemen op gebruikmakend van de instructies in de README
- [x] de applicatie draait online
- [x] duidelijke en volledige README.md
- [x] er werden voldoende (kleine) commits gemaakt
- [x] volledig en tijdig ingediend dossier

### Web Services

#### Datalaag

- [x] voldoende complex en correct (meer dan één tabel (naast de user tabel), tabellen bevatten meerdere kolommen, 2 een-op-veel of veel-op-veel relaties)
- [x] één module beheert de connectie + connectie wordt gesloten bij sluiten server
- [x] heeft migraties - indien van toepassing
- [x] heeft seeds

#### Repositorylaag

- [x] definieert één repository per entiteit - indien van toepassing
- [x] mapt OO-rijke data naar relationele tabellen en vice versa - indien van toepassing
- [x] er worden kindrelaties opgevraagd (m.b.v. JOINs) - indien van toepassing

#### Servicelaag met een zekere complexiteit

- [x] bevat alle domeinlogica
- [x] er wordt gerelateerde data uit meerdere tabellen opgevraagd
- [x] bevat geen services voor entiteiten die geen zin hebben zonder hun ouder (bv. tussentabellen)
- [x] bevat geen SQL-queries of databank-gerelateerde code

#### REST-laag

- [x] meerdere routes met invoervalidatie
- [x] meerdere entiteiten met alle CRUD-operaties
- [x] degelijke foutboodschappen
- [x] volgt de conventies van een RESTful API
- [x] bevat geen domeinlogica
- [x] geen API calls voor entiteiten die geen zin hebben zonder hun ouder (bv. tussentabellen)
- [x] degelijke autorisatie/authenticatie op alle routes

#### Algemeen

- [x] er is een minimum aan logging en configuratie voorzien
- [x] een aantal niet-triviale én werkende integratietesten (min. 1 entiteit in REST-laag >= 90% coverage, naast de user testen)
- [x] node_modules, .env, productiecredentials... werden niet gepushed op GitHub
- [x] minstens één extra technologie die we niet gezien hebben in de les
- [x] maakt gebruik van de laatste ES-features (async/await, object destructuring, spread operator...)
- [x] de applicatie start zonder problemen op gebruikmakend van de instructies in de README
- [x] de API draait online
- [x] duidelijke en volledige README.md
- [x] er werden voldoende (kleine) commits gemaakt
- [x] volledig en tijdig ingediend dossier

## Projectstructuur

### Front-end Web Development

Ik heb de structuur van de voorbeeld applicatie overgenomen. Ik vond die duidelijk en gemakkelijk te verstaan.
In de src verschillende mappen met een descriptieve naam. In componentens de domme componenten en in pages de slimme. In de data map zit de mock data, in de api map alle api calls. Ik heb geen design pattern bewust gebruikt. In de pages en componenten mappen zitten alle componenten verdeeld over hun types, vb. alles van de activiteiten in de activiteiten map, hetzelfde voor alle andere soorten componenten.

### Web Services

Ik heb opnieuw de structuur overgenomen van de voorbeeld applicatie. Alles dat met de database te maken heeft in de data map, de service laag apart van de rest laag en de types ook in een aparte map.

## Extra technologie

### Front-end Web Development

In plaats van [react-hook-form](https://www.npmjs.com/package/react-hook-form) gebruik ik [Formik](https://www.npmjs.com/package/formik) voor al mijn forms.
Ik gebruik ook voor validatie [Yup](https://www.npmjs.com/package/yup).

### Web Services

Voor de backend heb ik gekozen voor [nodemailer](https://www.npmjs.com/package/nodemailer) samenwerkend met [ethereal](ethereal.com), dit een package voor mails te sturen. Ethereal onderschept die mail en zorgt dat je uw mails kan testen zonder effectief mails te versturen (zie screenshot).

## Gekende bugs

### Front-end Web Development

Geen auto-refresh wanneer een lening wordt verwijderd en wanneer men inschrijft op een activiteit.

### Web Services

Geen bugs ondervonden.

## Reflectie

Ik vond het project wel tof. Ik heb al lang interesse in programmeren en ook websites maken, maar het bleef bij statische sites. Ik ben ook geen designer, dus ik heb altijd al moeite gehad met het ontwerpen. Ik heb er wel zeer veel uit geleerd. Dit is iets wat ik zeker wou proberen, deels omdat de duikclub gevraagd heeft om een nieuwe website te maken. Nu heb ik de kennis om iets deftigs te maken. Ik zou mijn project, als het mogelijk zou zijn, iets kleiner maken, want ik heb wel veel moeten doen.

In de cursus was het niet altijd duidelijk wat waar moest staan. Het is zeker te doen om het individueel te maken, maar de lessen waren zeker handig om bij te volgen. Ook meer duidelijk maken wat er wordt verwacht van de demo enz...
