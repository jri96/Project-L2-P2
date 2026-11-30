# SmilePro – Project L2-P2

Website voor tandartspraktijk **SmilePro**, gebouwd op basis van alle 31 actieve user stories uit de Azure DevOps-backlog (Sprint 1 t/m 3).
Er zijn vier rollen: patiënt, assistent, tandarts en praktijkmanager.

## Starten

Open `index.html` in de browser. Er is geen server of installatie nodig.
De gegevens worden in deze demo in de browser opgeslagen (`localStorage`). Met **Testpaneel → Demo-data herstellen** begin je opnieuw.

Online zetten kan met **GitHub Pages**: Settings → Pages → *Deploy from a branch* → `main` / root.

### Demo-accounts (wachtwoord `Welkom123!`)

| Rol | E-mailadres | Naam |
| --- | --- | --- |
| Praktijkmanager | manager@smilepro.nl | Mila Jansen |
| Assistent | assistent@smilepro.nl | Sara Bakker |
| Tandarts | tandarts@smilepro.nl | Dr. Tom de Groot |
| Tandarts | lisa@smilepro.nl | Dr. Lisa Visser |
| Patiënt | patient@smilepro.nl | Emma de Boer |
| Patiënt | noah@smilepro.nl | Noah Smit |

Met het **Testpaneel** rechtsonder wissel je snel van rol, en kun je de database of de mailserver "offline" zetten. Zo kun je ook de foutscenario's uit de acceptatiecriteria testen. Verstuurde e-mails zie je ook in het Testpaneel.

## Mappen

```
index.html               de website (single page, routes via #hash)
css/style.css            opmaak, mobiel-eerst
js/core.js               helpers, demo-database, bedrijfsregels, router
js/stories.js            alle user stories (uit Azure DevOps)
js/pages/publiek.js      home, inloggen, registreren, privacy, nieuws
js/pages/patient.js      afspraken, agenda (.ics), feedback, facturen, betalen, profiel
js/pages/assistent.js    patiënten, inschrijven, samenvoegen, planning, verzetten, herinneringen, facturatie, opvolgen
js/pages/tandarts.js     agenda/verzoeken, beschikbaarheid, afwezigheid, dossier, behandelplan, berichten
js/pages/manager.js      dashboard, omzet, behandelingen & scores, toegangslog, gegevens verwijderen
js/pages/backlog.js      overzicht van alle stories met link naar de pagina waar je ze test
js/testpaneel.js         alleen voor demo/testen
database/schema.sql      MySQL-schema voor de echte database
database/testdata.sql    dezelfde demo-gegevens als in de website
docs/userstories.md      alle user stories met acceptatiecriteria
```

## User stories → pagina

| # | Story | Sprint | Eigenaar | Pagina |
| --- | --- | --- | --- | --- |
| 234 | Registratiepagina maken | 1 | Arda Özkaya | `#registreren` |
| 245 | Veilig inloggen bouwen | 1 | Joeri Splinter | `#inloggen` |
| 256 | Patiëntgegevens bewerken | 1 | Andrej Gužvic | `#patienten` |
| 267 | Online afspraak maken | 1 | Arda Özkaya | `#afspraak-maken` |
| 287 | Beschikbaarheid instellen | 1 | Finnian van Beek | `#beschikbaarheid` |
| 314 | Dashboard maken | 1 | Joeri Splinter | `#dashboard` |
| 383 | Facturenpagina maken | 1 | Arda Özkaya | `#facturen` |
| 437 | Dubbele boekingen blokkeren | 1 | Andrej Gužvic | `#planning` |
| 446 | Factuur genereren | 1 | Andrej Gužvic | `#facturatie` |
| 509 | Dossier inzien en bijwerken | 1 | Finnian van Beek | `#dossiers` |
| 518 | Bevestiging versturen | 1 | Finnian van Beek | `#agenda` |
| 298 | Verzoeken accepteren | 2 | Finnian van Beek | `#agenda` |
| 325 | Omzet en afspraken tonen | 2 | Joeri Splinter | `#omzet` |
| 336 | Toegangslog tonen | 2 | Joeri Splinter | `#log` |
| 392 | AVG-toestemming vastleggen | 2 | Arda Özkaya | `#registreren`, `#profiel` |
| 401 | Feedback formulier maken | 2 | Arda Özkaya | `#afspraken` |
| 455 | Patiënt inschrijven | 2 | Andrej Gužvic | `#inschrijven` |
| 464 | Afspraak verzetten | 2 | Andrej Gužvic | `#planning` |
| 473 | Factuur mailen | 2 | Andrej Gužvic | `#facturatie` |
| 527 | Behandelplan maken | 2 | Finnian van Beek | `#dossiers` |
| 536 | Tips en nieuws delen | 2 | Finnian van Beek | `#berichten`, `#nieuws` |
| 347 | Behandelingen en scores tonen | 3 | Joeri Splinter | `#kwaliteit` |
| 358 | Gegevens verwijderen | 3 | Joeri Splinter | `#verwijderen` |
| 410 | Profielpagina maken | 3 | Arda Özkaya | `#profiel` |
| 419 | Agenda-koppeling bouwen | 3 | Arda Özkaya | `#afspraken` → Details |
| 428 | Betaalgateway koppelen | 3 | Arda Özkaya | `#facturen` |
| 482 | Dossiers samenvoegen | 3 | Andrej Gužvic | `#samenvoegen` |
| 491 | Herinneringen versturen | 3 | Andrej Gužvic | `#planning` |
| 500 | Facturen opvolgen | 3 | Andrej Gužvic | `#opvolgen` |
| 545 | Afwezigheid inplannen | 3 | Finnian van Beek | `#beschikbaarheid` |
| 554 | Nieuwe behandelingen melden | 3 | Finnian van Beek | `#berichten` |

Story #278 *Afspraak annuleren* staat in Azure DevOps op **Removed** en is daarom niet gebouwd.

In de website staat onder **Backlog** per story hoe je elk scenario test.

## Praktijkmanager (Joeri)

Inloggen met `manager@smilepro.nl`. De praktijkmanager heeft deze pagina's:

- **Dashboard** (`#dashboard`): kaarten met afspraken vandaag, patiënten en openstaande facturen. Je kunt op een kaart klikken om naar dat onderdeel te gaan. Onder de kaarten staat een lijst met de afspraken van vandaag.
- **Omzet** (`#omzet`): omzet en aantal afspraken per week, maand, jaar of eigen periode. Met **Download als CSV** open je het overzicht in Excel.
- **Behandelingen & scores** (`#kwaliteit`): hoe vaak behandelingen zijn uitgevoerd en de feedbackscore per tandarts (hoogste bovenaan, met sterren).
- **Toegangslog** (`#log`): wie wanneer patiëntgegevens heeft bekeken of gewijzigd. Filteren op gebruiker en datum, filters wissen en exporteren als CSV voor een AVG-controle.
- **Gegevens verwijderen** (`#verwijderen`): patiënt zoeken op naam en de persoonsgegevens verwijderen.

In `database/schema.sql` staan de views `v_dashboard` en `v_feedback_per_tandarts` met dezelfde cijfers voor de echte database.

## Wat in de echte versie nog anders moet

Dit is een werkend prototype aan de voorkant. Voor productie:

- **Backend en database:** de functies in `js/core.js` (opslaan, `book()`, toegangslog) vervangen door een PHP/MySQL-backend op basis van `database/schema.sql`.
- **Wachtwoorden:** opslaan met `password_hash()`, niet met de demo-hash in de browser.
- **Dubbele boekingen:** worden in MySQL afgedwongen met de UNIQUE-sleutel `uq_geen_dubbele_boeking` binnen een transactie.
- **Diensten:** e-mail (SMTP), betalingen (een echte betaalprovider) en herinneringen (cronjob) zijn nu gesimuleerd.
