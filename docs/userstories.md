# User stories – SmilePro (project-L2-P2)
Alle actieve Product Backlog Items uit Azure DevOps (31; #278 *Afspraak annuleren* staat op Removed en is niet gebouwd), met acceptatiecriteria. In de website staat bij elke story waar je hem kunt testen (menu **Backlog**).

## Sprint 1

### #234 Registratiepagina maken

- **Eigenaar:** Arda Özkaya
- **Feature:** PA - Registreren (Patiënt)
- **Pagina:** `index.html#registreren`

Als nieuwe patiënt wil ik een account aanmaken met mijn persoonlijke gegevens (naam, geboortedatum, adres, contactinformatie) en medisch dossier, zodat de praktijk mijn gegevens digitaal kan beheren en fouten door handmatige registratie verdwijnen.

**Acceptatiecriteria**

```gherkin
Scenario: Account succesvol aanmaken
Gegeven ik ben een nieuwe bezoeker op de registratiepagina
Wanneer ik alle verplichte velden correct invul
En ik toestemming geef voor de privacyverklaring
En ik op de knop "Registreren" klik
Dan wordt mijn account opgeslagen in de database
En zie ik de melding: "Je account is aangemaakt."
En kan ik inloggen met mijn e-mailadres en wachtwoord 
Scenario: Registreren met een leeg verplicht veld
Gegeven ik ben op de registratiepagina
Wanneer ik een verplicht veld leeg laat
En ik op de knop "Registreren" klik
Dan wordt er geen account aangemaakt
En zie ik bij het veld de melding: "Dit veld is verplicht."
En blijven de andere ingevulde gegevens staan 
Scenario: E-mailadres is al in gebruik
Gegeven er bestaat al een account met mijn e-mailadres
Wanneer ik me registreer met dat e-mailadres
Dan wordt er geen account aangemaakt
En zie ik de melding: "Dit e-mailadres is al in gebruik."
```

### #245 Veilig inloggen bouwen

- **Eigenaar:** Joeri Splinter
- **Feature:** PM - Privacy en beveiliging (Praktijkmanager)
- **Pagina:** `index.html#inloggen`

Als patiënt of medewerker van SmilePro wil ik veilig inloggen met e-mail en wachtwoord, zodat alleen bevoegde personen toegang hebben tot patiëntgegevens (AVG).

**Acceptatiecriteria**

```gherkin
Scenario: Succesvol inloggen
Gegeven ik heb een geldig account
En ik ben op de inlogpagina
Wanneer ik mijn e-mailadres en wachtwoord correct invul
En ik op de knop "Inloggen" klik
Dan word ik doorgestuurd naar de startpagina die bij mijn rol hoort
En wordt het inloggen vastgelegd in de toegangslog 
Scenario: Inloggen met onjuiste gegevens
Gegeven ik ben op de inlogpagina
Wanneer ik een onjuist e-mailadres of wachtwoord invul
En ik op de knop "Inloggen" klik
Dan blijf ik op de inlogpagina
En zie ik de melding: "E-mailadres of wachtwoord is onjuist." 
Scenario: Beveiligde pagina openen zonder in te loggen
Gegeven ik ben niet ingelogd
Wanneer ik een beveiligde pagina open
Dan word ik doorgestuurd naar de inlogpagina
```

### #256 Patiëntgegevens bewerken

- **Eigenaar:** Andrej Gužvic
- **Feature:** AS - Patiëntgegevens beheren (Assistent)
- **Pagina:** `index.html#patienten`

Als assistent wil ik de gegevens van een patiënt kunnen bekijken en bijwerken, zodat de gegevens van patiënten altijd kloppen.

**Acceptatiecriteria**

```gherkin
Scenario: Patiëntgegevens succesvol bijwerken
Gegeven ik ben ingelogd als assistent
En ik heb de gegevens van een patiënt geopend
Wanneer ik de gegevens van de patiënt wijzig
En ik op de knop "Opslaan" klik
Dan worden de wijzigingen opgeslagen in de database
En zie ik de melding: "De gegevens zijn opgeslagen."
En wordt de wijziging vastgelegd in de toegangslog 
Scenario: Patiëntgegevens opslaan met ongeldige invoer
Gegeven ik bewerk de gegevens van een patiënt
Wanneer ik een verplicht veld leeg laat of een geboortedatum in de toekomst invul
En ik op de knop "Opslaan" klik
Dan worden de wijzigingen niet opgeslagen
En zie ik bij het veld een duidelijke foutmelding
En blijven de andere ingevulde gegevens staan 
Scenario: Patiëntgegevens openen zonder de juiste rol
Gegeven ik ben ingelogd als patiënt
Wanneer ik de gegevens van een andere patiënt probeer te openen
Dan zie ik de melding: "Je hebt geen toegang tot deze pagina."
```

### #267 Online afspraak maken

- **Eigenaar:** Arda Özkaya
- **Feature:** PA - Afspraak maken (Patiënt)
- **Pagina:** `index.html#afspraak-maken`

Als patiënt wil ik online een afspraak maken bij een beschikbare tandarts voor een behandeling, zodat ik snel geholpen word zonder telefonisch te plannen en dubbele boekingen voorkomen worden.

**Acceptatiecriteria**

```gherkin
Scenario: Afspraak succesvol maken
Gegeven ik ben ingelogd als patiënt
En er is een vrij tijdslot bij de tandarts
Wanneer ik een tandarts, soort afspraak, datum en tijd kies
En ik op de knop "Afspraak maken" klik
Dan wordt de afspraak opgeslagen met de status "aangevraagd"
En zie ik de melding: "Je afspraak is aangevraagd."
En zie ik de afspraak in mijn overzicht 
Scenario: Tijdslot is al bezet
Gegeven het gekozen tijdslot is al geboekt
Wanneer ik dat tijdslot probeer te boeken
Dan wordt er geen afspraak opgeslagen
En zie ik de melding: "Dit tijdslot is al bezet. Kies een ander tijdstip." 
Scenario: Afspraak maken op een datum in het verleden
Gegeven ik ben op de pagina "Afspraak maken"
Wanneer ik een datum in het verleden kies
En ik op de knop "Afspraak maken" klik
Dan wordt de afspraak niet opgeslagen
En zie ik de melding: "Kies een datum vanaf vandaag."
```

### #287 Beschikbaarheid instellen

- **Eigenaar:** Finnian van Beek
- **Feature:** TA - Agenda beheren (Tandarts)
- **Pagina:** `index.html#beschikbaarheid`

Als tandarts wil ik mijn beschikbaarheid (dagen en tijdblokken) kunnen instellen, zodat patiënten alleen echte vrije momenten kunnen boeken.

**Acceptatiecriteria**

```gherkin
Scenario: Tijdblok succesvol toevoegen
Gegeven ik ben ingelogd als tandarts
En ik ben op de pagina "Beschikbaarheid"
Wanneer ik een dag, begintijd en eindtijd kies
En ik op de knop "Tijdblok toevoegen" klik
Dan wordt het tijdblok opgeslagen
En zie ik de melding: "Het tijdblok is toegevoegd."
En kunnen patiënten in dit tijdblok een afspraak maken 
Scenario: Tijdblok overlapt met een bestaand tijdblok
Gegeven ik heb op maandag al een tijdblok van 09:00 tot 12:00
Wanneer ik op maandag een tijdblok van 11:00 tot 13:00 toevoeg
Dan wordt het tijdblok niet opgeslagen
En zie ik de melding: "Dit tijdblok overlapt met een bestaand tijdblok." 
Scenario: Eindtijd ligt vóór de begintijd
Gegeven ik ben op de pagina "Beschikbaarheid"
Wanneer ik een eindtijd kies die vóór de begintijd ligt
En ik op de knop "Tijdblok toevoegen" klik
Dan wordt het tijdblok niet opgeslagen
En zie ik de melding: "De eindtijd moet na de begintijd liggen."
```

### #314 Dashboard maken

- **Eigenaar:** Joeri Splinter
- **Feature:** PM - Dashboard bekijken (Praktijkmanager)
- **Pagina:** `index.html#dashboard`

Als praktijkmanager wil ik een dashboard met de belangrijkste cijfers van de praktijk zien, zodat ik in één oogopslag weet hoe het met de praktijk gaat.

**Acceptatiecriteria**

```gherkin
Scenario: Dashboard succesvol bekijken
Gegeven ik ben ingelogd als praktijkmanager
Wanneer ik het dashboard open
Dan zie ik het aantal afspraken van vandaag, het aantal patiënten en het aantal openstaande facturen
En zie ik een menu naar de overige onderdelen 
Scenario: Dashboard bekijken zonder gegevens
Gegeven er zijn nog geen afspraken, patiënten of facturen
Wanneer ik het dashboard open
Dan zie ik bij de kaarten de waarde 0 en de melding: "Er zijn nog geen gegevens beschikbaar." 
Scenario: Pagina openen zonder de juiste rol
Gegeven ik ben ingelogd als patiënt, assistent of tandarts
Wanneer ik deze pagina probeer te openen
Dan word ik teruggestuurd en zie ik de melding: "Je hebt geen toegang tot deze pagina." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik het dashboard open
Dan verschijnt de melding: "Onze excuses, de gegevens kunnen op dit moment niet geladen worden. Probeer het later opnieuw."
```

### #383 Facturenpagina maken

- **Eigenaar:** Arda Özkaya
- **Feature:** PA - Facturen en betalen (Patiënt)
- **Pagina:** `index.html#facturen`

Als patiënt wil ik een overzicht van mijn facturen kunnen bekijken, zodat ik weet welke behandelingen ik nog moet betalen.

**Acceptatiecriteria**

```gherkin
Scenario: Facturen succesvol bekijken
Gegeven ik ben ingelogd als patiënt en er zijn facturen voor mij
Wanneer ik de facturenpagina open
Dan zie ik per factuur de datum, behandeling, het bedrag en de status (open/betaald) 
Scenario: Patiënt heeft nog geen facturen
Gegeven ik heb nog geen facturen
Wanneer ik de facturenpagina open
Dan zie ik de melding: "Je hebt nog geen facturen." 
Scenario: Factuur van een andere patiënt openen
Gegeven ik ben ingelogd als patiënt
Wanneer ik via de URL een factuur van een andere patiënt open
Dan zie ik de melding: "Je hebt geen toegang tot deze factuur." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik de facturenpagina open
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #437 Dubbele boekingen blokkeren

- **Eigenaar:** Andrej Gužvic
- **Feature:** AS - Afspraken plannen (Assistent)
- **Pagina:** `index.html#planning`

Als assistent wil ik dat het systeem dubbele boekingen blokkeert, zodat een tandarts nooit twee afspraken op hetzelfde moment heeft.

**Acceptatiecriteria**

```gherkin
Scenario: Afspraak succesvol inplannen in een vrij tijdslot
Gegeven het tijdslot bij de tandarts is vrij
Wanneer ik een afspraak in dat tijdslot inplan
Dan wordt de afspraak opgeslagen 
Scenario: Tijdslot is al bezet
Gegeven het tijdslot bij de tandarts is al bezet
Wanneer ik een afspraak in dat tijdslot probeer in te plannen
Dan wordt de afspraak niet opgeslagen en zie ik de melding: "Dit tijdslot is al bezet. Kies een ander tijdstip." 
Scenario: Twee gebruikers boeken tegelijk hetzelfde tijdslot
Gegeven twee gebruikers boeken tegelijk hetzelfde tijdslot
Wanneer beide op opslaan klikken
Dan wordt maar één afspraak opgeslagen en krijgt de ander de melding dat het tijdslot bezet is 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik een afspraak in dat tijdslot inplan
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #446 Factuur genereren

- **Eigenaar:** Andrej Gužvic
- **Feature:** AS - Facturen opstellen (Assistent)
- **Pagina:** `index.html#facturatie`

Als assistent wil ik na een behandeling een factuur kunnen genereren, zodat de patiënt een correcte rekening krijgt.

**Acceptatiecriteria**

```gherkin
Scenario: Factuur succesvol genereren
Gegeven een afspraak is afgerond en de behandelingen zijn ingevuld
Wanneer ik op "Factuur genereren" klik
Dan wordt er een factuur met uniek factuurnummer, factuurregels en totaalbedrag aangemaakt met de status open 
Scenario: Afspraak is al gefactureerd
Gegeven voor de afspraak bestaat al een factuur
Wanneer ik opnieuw een factuur probeer te genereren
Dan zie ik de melding: "Voor deze afspraak is al een factuur gemaakt." 
Scenario: Factuur genereren zonder behandelingen
Gegeven er zijn geen behandelingen ingevuld
Wanneer ik een factuur probeer te genereren
Dan zie ik de melding: "Voeg minimaal één behandeling toe." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik op "Factuur genereren" klik
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #509 Dossier inzien en bijwerken

- **Eigenaar:** Finnian van Beek
- **Feature:** TA - Dossier bijwerken (Tandarts)
- **Pagina:** `index.html#dossiers`

Als tandarts wil ik het dossier van een patiënt kunnen inzien en aanvullen, zodat ik de behandelgeschiedenis van de patiënt bijhoud.

**Acceptatiecriteria**

```gherkin
Scenario: Dossier succesvol inzien en bijwerken
Gegeven ik ben ingelogd als tandarts
Wanneer ik het dossier van een patiënt open en een notitie toevoeg
Dan zie ik de behandelgeschiedenis met de nieuwe notitie bovenaan en wordt de actie in de toegangslog vastgelegd 
Scenario: Notitie opslaan zonder tekst
Gegeven ik heb het dossier geopend
Wanneer ik een lege notitie probeer op te slaan
Dan zie ik de melding: "Vul een notitie in." 
Scenario: Pagina openen zonder de juiste rol
Gegeven ik ben ingelogd als patiënt
Wanneer ik het dossier van een andere patiënt probeer te openen
Dan zie ik de melding: "Je hebt geen toegang tot deze pagina." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik het dossier van een patiënt open en een notitie toevoeg
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #518 Bevestiging versturen

- **Eigenaar:** Finnian van Beek
- **Feature:** TA - Patiënten informeren (Tandarts)
- **Pagina:** `index.html#agenda`

Als tandarts wil ik dat de patiënt automatisch een bevestiging krijgt als ik een afspraak bevestig, zodat de patiënt weet wanneer hij moet komen.

**Acceptatiecriteria**

```gherkin
Scenario: Bevestiging succesvol versturen
Gegeven er is een aangevraagde afspraak
Wanneer ik de afspraak bevestig
Dan krijgt de patiënt een bevestigingsmail met datum, tijd en tandarts en zie ik de melding: "Bevestiging verstuurd." 
Scenario: Patiënt heeft geen e-mailadres
Gegeven de patiënt heeft geen e-mailadres
Wanneer ik de afspraak bevestig
Dan blijft de afspraak bevestigd en zie ik de melding: "De patiënt heeft geen e-mailadres, er is geen bevestiging verstuurd." 
Scenario: E-mail kan niet worden verstuurd
Gegeven de mailserver is niet bereikbaar
Wanneer ik de afspraak bevestig
Dan blijft de afspraak bevestigd en zie ik de melding: "De bevestiging kon niet worden verstuurd." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik de afspraak bevestig
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

## Sprint 2

### #298 Verzoeken accepteren

- **Eigenaar:** Finnian van Beek
- **Feature:** TA - Agenda beheren (Tandarts)
- **Pagina:** `index.html#agenda`

Als tandarts wil ik aangevraagde afspraken kunnen accepteren, zodat mijn agenda klopt en patiënten zekerheid hebben over hun afspraak.

**Acceptatiecriteria**

```gherkin
Scenario: Afspraakverzoek succesvol accepteren
Gegeven ik ben ingelogd als tandarts
En er is een afspraak met de status "aangevraagd"
Wanneer ik bij die afspraak op de knop "Accepteren" klik
Dan krijgt de afspraak de status "bevestigd"
En zie ik de melding: "De afspraak is geaccepteerd."
En verdwijnt de afspraak uit de lijst met verzoeken 
Scenario: Tijdslot van het verzoek is al bezet
Gegeven er staat al een bevestigde afspraak op hetzelfde tijdstip
Wanneer ik het verzoek probeer te accepteren
Dan wordt het verzoek niet geaccepteerd
En zie ik de melding: "Dit tijdslot is al bezet. Verzet het verzoek naar een ander tijdstip." 
Scenario: Verzoek van een andere tandarts accepteren
Gegeven het verzoek hoort bij een andere tandarts
Wanneer ik het verzoek probeer te accepteren
Dan zie ik de melding: "Je hebt geen toegang tot dit verzoek."
```

### #325 Omzet en afspraken tonen

- **Eigenaar:** Joeri Splinter
- **Feature:** PM - Dashboard bekijken (Praktijkmanager)
- **Pagina:** `index.html#omzet`

Als praktijkmanager wil ik de omzet en het aantal afspraken per periode kunnen zien, zodat ik kan volgen hoe de praktijk financieel en qua drukte presteert.

**Acceptatiecriteria**

```gherkin
Scenario: Omzet en afspraken succesvol bekijken
Gegeven ik ben ingelogd als praktijkmanager en er zijn facturen en afspraken
Wanneer ik een periode kies (week, maand of jaar)
Dan zie ik de totale omzet en het aantal afspraken in die periode
En zie ik een grafiek met de verdeling per dag of maand 
Scenario: Geen gegevens in de gekozen periode
Gegeven er zijn geen facturen of afspraken in de gekozen periode
Wanneer ik die periode kies
Dan zie ik de melding: "Er zijn geen afspraken of facturen in deze periode." 
Scenario: Einddatum ligt vóór de begindatum
Gegeven ik kies een eigen periode
Wanneer de einddatum vóór de begindatum ligt
Dan wordt er niets opgehaald en zie ik de melding: "De einddatum moet na de begindatum liggen." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik een periode kies (week, maand of jaar)
Dan verschijnt de melding: "Onze excuses, de gegevens kunnen op dit moment niet geladen worden. Probeer het later opnieuw."
```

### #336 Toegangslog tonen

- **Eigenaar:** Joeri Splinter
- **Feature:** PM - Privacy en beveiliging (Praktijkmanager)
- **Pagina:** `index.html#log`

Als praktijkmanager wil ik kunnen zien wie wanneer patiëntgegevens heeft bekeken of gewijzigd, zodat ik kan controleren of de praktijk zich aan de AVG houdt.

**Acceptatiecriteria**

```gherkin
Scenario: Toegangslog succesvol bekijken
Gegeven er staan registraties in de toegangslog
Wanneer ik de toegangslog open
Dan zie ik per regel de datum/tijd, gebruiker, rol, actie (bekeken/gewijzigd) en patiënt
En staan de nieuwste regels bovenaan
En kan ik de regels niet wijzigen of verwijderen
En kan ik de regels filteren op gebruiker of datum 
Scenario: Toegangslog is nog leeg
Gegeven er zijn nog geen registraties
Wanneer ik de toegangslog open
Dan zie ik de melding: "Er zijn nog geen toegangsregistraties." 
Scenario: Pagina openen zonder de juiste rol
Gegeven ik ben ingelogd als patiënt, assistent of tandarts
Wanneer ik deze pagina probeer te openen
Dan word ik teruggestuurd en zie ik de melding: "Je hebt geen toegang tot deze pagina." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik de toegangslog open
Dan verschijnt de melding: "Onze excuses, de gegevens kunnen op dit moment niet geladen worden. Probeer het later opnieuw."
```

### #392 AVG-toestemming vastleggen

- **Eigenaar:** Arda Özkaya
- **Feature:** PA - Registreren (Patiënt)
- **Pagina:** `index.html#registreren`

Als patiënt wil ik toestemming kunnen geven (en intrekken) voor het verwerken van mijn gegevens, zodat ik weet dat SmilePro mijn gegevens volgens de AVG gebruikt.

**Acceptatiecriteria**

```gherkin
Scenario: Toestemming succesvol vastleggen
Gegeven ik maak een account aan
Wanneer ik de privacyverklaring lees en het vakje aanvink
Dan wordt mijn toestemming met datum en versie van de privacyverklaring opgeslagen 
Scenario: Registreren zonder toestemming
Gegeven ik vul het registratieformulier in
Wanneer ik het vakje voor toestemming niet aanvink
Dan kan ik niet verder en zie ik de melding: "Je moet akkoord gaan met de privacyverklaring om verder te gaan." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik de privacyverklaring lees en het vakje aanvink
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #401 Feedback formulier maken

- **Eigenaar:** Arda Özkaya
- **Feature:** PA - Feedback geven (Patiënt)
- **Pagina:** `index.html#afspraken`

Als patiënt wil ik na een behandeling feedback met een score kunnen geven, zodat de praktijk de zorg kan verbeteren.

**Acceptatiecriteria**

```gherkin
Scenario: Feedback succesvol versturen
Gegeven mijn afspraak is afgerond
Wanneer ik het feedbackformulier invul met een score van 1 tot 5 en verstuur
Dan wordt de feedback opgeslagen en zie ik de melding: "Bedankt voor je feedback!" 
Scenario: Feedback versturen zonder score
Gegeven ik vul alleen een opmerking in
Wanneer ik het formulier verstuur
Dan zie ik de melding: "Kies een score van 1 tot 5." 
Scenario: Feedback voor dezelfde afspraak opnieuw geven
Gegeven ik heb voor deze afspraak al feedback gegeven
Wanneer ik het formulier opnieuw open
Dan zie ik de melding: "Je hebt voor deze afspraak al feedback gegeven." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik het feedbackformulier invul met een score van 1 tot 5 en verstuur
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #455 Patiënt inschrijven

- **Eigenaar:** Andrej Gužvic
- **Feature:** AS - Patiëntgegevens beheren (Assistent)
- **Pagina:** `index.html#inschrijven`

Als assistent wil ik een nieuwe patiënt kunnen inschrijven, zodat ook patiënten zonder eigen account in het systeem staan.

**Acceptatiecriteria**

```gherkin
Scenario: Patiënt succesvol inschrijven
Gegeven de patiënt staat nog niet in het systeem
Wanneer ik alle verplichte gegevens invul en opsla
Dan wordt de patiënt ingeschreven en zie ik de melding: "De patiënt is ingeschreven." 
Scenario: Patiënt staat al ingeschreven
Gegeven er staat al een patiënt met dezelfde naam en geboortedatum
Wanneer ik de patiënt probeer in te schrijven
Dan zie ik de melding: "Deze patiënt staat al ingeschreven." 
Scenario: Verplichte velden zijn leeg
Gegeven ik laat verplichte velden leeg
Wanneer ik op opslaan klik
Dan zie ik bij elk leeg veld "Dit veld is verplicht." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik alle verplichte gegevens invul en opsla
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #464 Afspraak verzetten

- **Eigenaar:** Andrej Gužvic
- **Feature:** AS - Afspraken plannen (Assistent)
- **Pagina:** `index.html#planning`

Als assistent wil ik een afspraak naar een ander tijdstip kunnen verzetten, zodat ik patiënten flexibel kan helpen.

**Acceptatiecriteria**

```gherkin
Scenario: Afspraak succesvol verzetten
Gegeven er is een geplande afspraak en het nieuwe tijdslot is vrij
Wanneer ik de afspraak verzet naar het nieuwe tijdslot
Dan wordt de afspraak bijgewerkt en zie ik de melding: "De afspraak is verzet." 
Scenario: Nieuw tijdslot is al bezet
Gegeven het gekozen tijdslot is al bezet
Wanneer ik de afspraak probeer te verzetten
Dan zie ik de melding: "Dit tijdslot is al bezet. Kies een ander tijdstip." 
Scenario: Afspraak ligt in het verleden
Gegeven de afspraak ligt in het verleden
Wanneer ik de afspraak probeer te verzetten
Dan zie ik de melding: "Een afspraak in het verleden kan niet worden verzet." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik de afspraak verzet naar het nieuwe tijdslot
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #473 Factuur mailen

- **Eigenaar:** Andrej Gužvic
- **Feature:** AS - Facturen opstellen (Assistent)
- **Pagina:** `index.html#facturatie`

Als assistent wil ik een factuur per e-mail naar de patiënt kunnen sturen, zodat de patiënt de factuur snel ontvangt.

**Acceptatiecriteria**

```gherkin
Scenario: Factuur succesvol mailen
Gegeven er is een factuur en de patiënt heeft een e-mailadres
Wanneer ik op "Factuur mailen" klik
Dan wordt de factuur als PDF gemaild en zie ik de melding: "De factuur is verstuurd." 
Scenario: Patiënt heeft geen e-mailadres
Gegeven de patiënt heeft geen e-mailadres
Wanneer ik de factuur probeer te mailen
Dan zie ik de melding: "Deze patiënt heeft geen e-mailadres." 
Scenario: E-mail kan niet worden verstuurd
Gegeven de mailserver is niet bereikbaar
Wanneer ik de factuur mail
Dan zie ik de melding: "De e-mail kon niet worden verstuurd. Probeer het later opnieuw." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik op "Factuur mailen" klik
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #527 Behandelplan maken

- **Eigenaar:** Finnian van Beek
- **Feature:** TA - Dossier bijwerken (Tandarts)
- **Pagina:** `index.html#dossiers`

Als tandarts wil ik een behandelplan met meerdere stappen kunnen maken, zodat de patiënt en de assistent weten welke behandelingen nog volgen.

**Acceptatiecriteria**

```gherkin
Scenario: Behandelplan succesvol opslaan
Gegeven ik heb het dossier van een patiënt geopend
Wanneer ik een behandelplan met stappen invul en opsla
Dan wordt het plan bij de patiënt opgeslagen en zie ik de melding: "Het behandelplan is opgeslagen." 
Scenario: Behandelplan opslaan zonder stappen
Gegeven ik maak een nieuw behandelplan
Wanneer ik het plan zonder stappen opsla
Dan zie ik de melding: "Voeg minimaal één stap toe." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik een behandelplan met stappen invul en opsla
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #536 Tips en nieuws delen

- **Eigenaar:** Finnian van Beek
- **Feature:** TA - Patiënten informeren (Tandarts)
- **Pagina:** `index.html#berichten`

Als tandarts wil ik tips en nieuws voor patiënten kunnen plaatsen, zodat patiënten beter voor hun gebit zorgen.

**Acceptatiecriteria**

```gherkin
Scenario: Tip of nieuwsbericht succesvol plaatsen
Gegeven ik ben ingelogd als tandarts
Wanneer ik een bericht met titel en tekst plaats
Dan verschijnt het bericht bovenaan het nieuwsoverzicht voor patiënten 
Scenario: Bericht plaatsen zonder titel
Gegeven ik schrijf een bericht
Wanneer ik het bericht zonder titel plaats
Dan zie ik de melding: "Vul een titel in." 
Scenario: Er zijn nog geen berichten
Gegeven er zijn nog geen berichten
Wanneer een patiënt het nieuwsoverzicht opent
Dan ziet hij "Er zijn nog geen tips of nieuwsberichten." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik een bericht met titel en tekst plaats
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

## Sprint 3

### #347 Behandelingen en scores tonen

- **Eigenaar:** Joeri Splinter
- **Feature:** PM - Dashboard bekijken (Praktijkmanager)
- **Pagina:** `index.html#kwaliteit`

Als praktijkmanager wil ik een overzicht van de uitgevoerde behandelingen en de feedbackscores van patiënten zien, zodat ik de kwaliteit van de zorg kan bewaken en verbeteren.

**Acceptatiecriteria**

```gherkin
Scenario: Behandelingen en scores succesvol bekijken
Gegeven er zijn behandelingen uitgevoerd en patiënten hebben feedback gegeven
Wanneer ik het overzicht behandelingen en scores open
Dan zie ik per behandeling hoe vaak die is uitgevoerd
En zie ik per tandarts de gemiddelde feedbackscore
En kan ik het overzicht filteren op periode en tandarts 
Scenario: Tandarts heeft nog geen feedback
Gegeven er is voor een tandarts nog geen feedback gegeven
Wanneer ik het overzicht open
Dan zie ik bij die tandarts "Nog geen scores" in plaats van een gemiddelde 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik het overzicht behandelingen en scores open
Dan verschijnt de melding: "Onze excuses, de gegevens kunnen op dit moment niet geladen worden. Probeer het later opnieuw."
```

### #358 Gegevens verwijderen

- **Eigenaar:** Joeri Splinter
- **Feature:** PM - Privacy en beveiliging (Praktijkmanager)
- **Pagina:** `index.html#verwijderen`

Als praktijkmanager wil ik de gegevens van een patiënt op verzoek definitief kunnen verwijderen, zodat de praktijk voldoet aan het AVG-recht op vergetelheid.

**Acceptatiecriteria**

```gherkin
Scenario: Gegevens van een patiënt succesvol verwijderen
Gegeven een patiënt heeft gevraagd om zijn gegevens te verwijderen en heeft geen openstaande afspraken of facturen
Wanneer ik op verwijderen klik en dit bevestig
Dan worden de persoonsgegevens verwijderd of geanonimiseerd
En zie ik de melding: "De gegevens van de patiënt zijn verwijderd."
En wordt de actie vastgelegd in de toegangslog 
Scenario: Verwijderen wordt geannuleerd
Gegeven de bevestigingsdialoog is geopend
Wanneer ik op annuleren klik
Dan wordt er niets verwijderd 
Scenario: Patiënt heeft nog openstaande afspraken of facturen
Gegeven de patiënt heeft nog een toekomstige afspraak of openstaande factuur
Wanneer ik de gegevens probeer te verwijderen
Dan wordt er niets verwijderd en zie ik de melding: "Deze patiënt heeft nog openstaande afspraken of facturen en kan nog niet worden verwijderd." 
Scenario: Pagina openen zonder de juiste rol
Gegeven ik ben ingelogd als patiënt, assistent of tandarts
Wanneer ik deze pagina probeer te openen
Dan word ik teruggestuurd en zie ik de melding: "Je hebt geen toegang tot deze pagina." 
Scenario: Database is niet bereikbaar
Gegeven de database valt weg tijdens het verwijderen
Wanneer ik op verwijderen klik en dit bevestig
Dan wordt de transactie teruggedraaid, blijft alles bewaard en zie ik de melding: "Onze excuses, het verwijderen is niet gelukt. Probeer het later opnieuw."
```

### #410 Profielpagina maken

- **Eigenaar:** Arda Özkaya
- **Feature:** PA - Registreren (Patiënt)
- **Pagina:** `index.html#profiel`

Als patiënt wil ik mijn profiel kunnen bekijken en mijn contactgegevens aanpassen, zodat de praktijk mij altijd kan bereiken.

**Acceptatiecriteria**

```gherkin
Scenario: Profiel succesvol wijzigen
Gegeven ik ben ingelogd als patiënt
Wanneer ik mijn telefoonnummer wijzig en opsla
Dan wordt het profiel bijgewerkt en zie ik de melding: "Je profiel is bijgewerkt." 
Scenario: Profiel opslaan met ongeldig e-mailadres
Gegeven ik wijzig mijn e-mailadres
Wanneer ik een ongeldig e-mailadres invul
Dan zie ik de melding: "Vul een geldig e-mailadres in." 
Scenario: E-mailadres is al in gebruik
Gegeven een ander account gebruikt dit e-mailadres al
Wanneer ik dit e-mailadres opsla
Dan zie ik de melding: "Dit e-mailadres is al in gebruik." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik mijn telefoonnummer wijzig en opsla
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #419 Agenda-koppeling bouwen

- **Eigenaar:** Arda Özkaya
- **Feature:** PA - Afspraak maken (Patiënt)
- **Pagina:** `index.html#afspraken`

Als patiënt wil ik mijn afspraak in mijn eigen agenda kunnen zetten, zodat ik mijn afspraak niet vergeet.

**Acceptatiecriteria**

```gherkin
Scenario: Afspraak succesvol aan agenda toevoegen
Gegeven ik heb een bevestigde afspraak
Wanneer ik op "Toevoegen aan agenda" klik
Dan download ik een .ics-bestand met datum, tijd, locatie en tandarts 
Scenario: Afspraak is geannuleerd
Gegeven mijn afspraak is geannuleerd
Wanneer ik de afspraakdetails open
Dan zie ik geen agendaknop maar de melding: "Deze afspraak is geannuleerd." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik op "Toevoegen aan agenda" klik
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #428 Betaalgateway koppelen

- **Eigenaar:** Arda Özkaya
- **Feature:** PA - Facturen en betalen (Patiënt)
- **Pagina:** `index.html#facturen`

Als patiënt wil ik mijn factuur online kunnen betalen, zodat ik niet zelf hoef over te maken.

**Acceptatiecriteria**

```gherkin
Scenario: Factuur succesvol online betalen
Gegeven ik heb een openstaande factuur
Wanneer ik op betalen klik en de betaling afrond bij de betaalprovider
Dan krijgt de factuur de status betaald en zie ik de melding: "Je betaling is gelukt." 
Scenario: Betaling mislukt of wordt geannuleerd
Gegeven ik ben aan het betalen
Wanneer de betaling mislukt of ik annuleer
Dan blijft de factuur open en zie ik de melding: "Je betaling is niet gelukt. Probeer het opnieuw." 
Scenario: Factuur is al betaald
Gegeven de factuur is al betaald
Wanneer ik de factuur open
Dan zie ik geen betaalknop 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik op betalen klik en de betaling afrond bij de betaalprovider
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #482 Dossiers samenvoegen

- **Eigenaar:** Andrej Gužvic
- **Feature:** AS - Patiëntgegevens beheren (Assistent)
- **Pagina:** `index.html#samenvoegen`

Als assistent wil ik dubbele patiëntdossiers kunnen samenvoegen, zodat elke patiënt maar één dossier heeft.

**Acceptatiecriteria**

```gherkin
Scenario: Dossiers succesvol samenvoegen
Gegeven er zijn twee dossiers van dezelfde patiënt
Wanneer ik beide dossiers kies, aangeef welke gegevens blijven en bevestig
Dan worden afspraken, facturen en dossierregels samengevoegd in één dossier 
Scenario: Dossiers hebben een andere geboortedatum
Gegeven de twee dossiers hebben een andere geboortedatum
Wanneer ik ze probeer samen te voegen
Dan zie ik de waarschuwing "Deze dossiers lijken van verschillende patiënten te zijn." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik beide dossiers kies, aangeef welke gegevens blijven en bevestig
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #491 Herinneringen versturen

- **Eigenaar:** Andrej Gužvic
- **Feature:** AS - Afspraken plannen (Assistent)
- **Pagina:** `index.html#planning`

Als assistent wil ik dat patiënten automatisch een herinnering krijgen voor hun afspraak, zodat er minder patiënten zonder afmelding wegblijven.

**Acceptatiecriteria**

```gherkin
Scenario: Herinnering succesvol versturen
Gegeven een patiënt heeft over 24 uur een afspraak
Wanneer de geplande taak draait
Dan krijgt de patiënt een herinneringsmail en wordt dit bij de afspraak vastgelegd 
Scenario: Patiënt heeft geen e-mailadres
Gegeven de patiënt heeft geen e-mailadres
Wanneer de geplande taak draait
Dan wordt de patiënt overgeslagen en wordt dit gelogd 
Scenario: Afspraak is geannuleerd
Gegeven de afspraak is geannuleerd
Wanneer de geplande taak draait
Dan wordt er geen herinnering verstuurd 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer de geplande taak draait
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #500 Facturen opvolgen

- **Eigenaar:** Andrej Gužvic
- **Feature:** AS - Facturen opstellen (Assistent)
- **Pagina:** `index.html#opvolgen`

Als assistent wil ik verlopen facturen kunnen zien en een betalingsherinnering sturen, zodat facturen op tijd betaald worden.

**Acceptatiecriteria**

```gherkin
Scenario: Betalingsherinnering succesvol versturen
Gegeven er zijn facturen waarvan de betaaltermijn verlopen is
Wanneer ik het overzicht verlopen facturen open en op herinnering klik
Dan krijgt de patiënt een betalingsherinnering en zie ik de datum van de herinnering 
Scenario: Er zijn geen verlopen facturen
Gegeven er zijn geen verlopen facturen
Wanneer ik het overzicht open
Dan zie ik de melding: "Er zijn geen verlopen facturen." 
Scenario: Vandaag al een herinnering verstuurd
Gegeven er is vandaag al een herinnering gestuurd
Wanneer ik opnieuw op herinnering klik
Dan zie ik de melding: "Er is vandaag al een herinnering verstuurd." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik het overzicht verlopen facturen open en op herinnering klik
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #545 Afwezigheid inplannen

- **Eigenaar:** Finnian van Beek
- **Feature:** TA - Agenda beheren (Tandarts)
- **Pagina:** `index.html#beschikbaarheid`

Als tandarts wil ik mijn afwezigheid (vakantie, ziekte) kunnen inplannen, zodat er op die dagen geen afspraken bij mij gemaakt worden.

**Acceptatiecriteria**

```gherkin
Scenario: Afwezigheid succesvol inplannen
Gegeven er staan geen afspraken in de gekozen periode
Wanneer ik mijn afwezigheid opsla
Dan wordt de periode geblokkeerd in mijn agenda 
Scenario: Er staan nog afspraken in de periode
Gegeven er staan nog afspraken in de gekozen periode
Wanneer ik mijn afwezigheid opsla
Dan zie ik de melding: "Er staan nog afspraken in deze periode. Verzet deze eerst." 
Scenario: Einddatum ligt vóór de begindatum
Gegeven ik vul een periode in
Wanneer de einddatum vóór de begindatum ligt
Dan zie ik de melding: "De einddatum moet na de begindatum liggen." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik mijn afwezigheid opsla
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```

### #554 Nieuwe behandelingen melden

- **Eigenaar:** Finnian van Beek
- **Feature:** TA - Patiënten informeren (Tandarts)
- **Pagina:** `index.html#berichten`

Als tandarts wil ik patiënten kunnen informeren over nieuwe behandelingen, zodat zij weten wat de praktijk aanbiedt.

**Acceptatiecriteria**

```gherkin
Scenario: Nieuwe behandeling succesvol melden
Gegeven er is een nieuwe behandeling
Wanneer ik de behandeling meld
Dan zien patiënten met toestemming voor berichten de melding in hun account 
Scenario: Geen patiënten die berichten willen ontvangen
Gegeven geen enkele patiënt wil berichten ontvangen
Wanneer ik de behandeling meld
Dan zie ik de melding: "Er zijn geen patiënten die berichten willen ontvangen." 
Scenario: Database is niet bereikbaar
Gegeven de database is niet bereikbaar
Wanneer ik de behandeling meld
Dan wordt er niets opgeslagen en verschijnt de melding: "Onze excuses, er is iets misgegaan. Probeer het later opnieuw."
```
