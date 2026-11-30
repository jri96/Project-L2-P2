/* Gegenereerd uit Azure DevOps (project-L2-P2) – alle Product Backlog Items */
const STORIES = [
 {
  "id": 234,
  "titel": "Registratiepagina maken",
  "sprint": "Sprint 1",
  "eigenaar": "Arda Özkaya",
  "feature": "PA - Registreren",
  "epic": "Patiënt",
  "verhaal": "Als nieuwe patiënt wil ik een account aanmaken met mijn persoonlijke gegevens (naam, geboortedatum, adres, contactinformatie) en medisch dossier, zodat de praktijk mijn gegevens digitaal kan beheren en fouten door handmatige registratie verdwijnen.",
  "scenarios": [
   "Account succesvol aanmaken",
   "Registreren met een leeg verplicht veld",
   "E-mailadres is al in gebruik"
  ],
  "route": "registreren",
  "hint": "Probeer ook patient@smilepro.nl (al in gebruik).",
  "ac": "Scenario: Account succesvol aanmaken\nGegeven ik ben een nieuwe bezoeker op de registratiepagina\nWanneer ik alle verplichte velden correct invul\nEn ik toestemming geef voor de privacyverklaring\nEn ik op de knop \"Registreren\" klik\nDan wordt mijn account opgeslagen in de database\nEn zie ik de melding: \"Je account is aangemaakt.\"\nEn kan ik inloggen met mijn e-mailadres en wachtwoord \nScenario: Registreren met een leeg verplicht veld\nGegeven ik ben op de registratiepagina\nWanneer ik een verplicht veld leeg laat\nEn ik op de knop \"Registreren\" klik\nDan wordt er geen account aangemaakt\nEn zie ik bij het veld de melding: \"Dit veld is verplicht.\"\nEn blijven de andere ingevulde gegevens staan \nScenario: E-mailadres is al in gebruik\nGegeven er bestaat al een account met mijn e-mailadres\nWanneer ik me registreer met dat e-mailadres\nDan wordt er geen account aangemaakt\nEn zie ik de melding: \"Dit e-mailadres is al in gebruik.\""
 },
 {
  "id": 245,
  "titel": "Veilig inloggen bouwen",
  "sprint": "Sprint 1",
  "eigenaar": "Joeri Splinter",
  "feature": "PM - Privacy en beveiliging",
  "epic": "Praktijkmanager",
  "verhaal": "Als patiënt of medewerker van SmilePro wil ik veilig inloggen met e-mail en wachtwoord, zodat alleen bevoegde personen toegang hebben tot patiëntgegevens (AVG).",
  "scenarios": [
   "Succesvol inloggen",
   "Inloggen met onjuiste gegevens",
   "Beveiligde pagina openen zonder in te loggen"
  ],
  "route": "inloggen",
  "hint": "Open daarna #dashboard zonder in te loggen.",
  "ac": "Scenario: Succesvol inloggen\nGegeven ik heb een geldig account\nEn ik ben op de inlogpagina\nWanneer ik mijn e-mailadres en wachtwoord correct invul\nEn ik op de knop \"Inloggen\" klik\nDan word ik doorgestuurd naar de startpagina die bij mijn rol hoort\nEn wordt het inloggen vastgelegd in de toegangslog \nScenario: Inloggen met onjuiste gegevens\nGegeven ik ben op de inlogpagina\nWanneer ik een onjuist e-mailadres of wachtwoord invul\nEn ik op de knop \"Inloggen\" klik\nDan blijf ik op de inlogpagina\nEn zie ik de melding: \"E-mailadres of wachtwoord is onjuist.\" \nScenario: Beveiligde pagina openen zonder in te loggen\nGegeven ik ben niet ingelogd\nWanneer ik een beveiligde pagina open\nDan word ik doorgestuurd naar de inlogpagina"
 },
 {
  "id": 256,
  "titel": "Patiëntgegevens bewerken",
  "sprint": "Sprint 1",
  "eigenaar": "Andrej Gužvic",
  "feature": "AS - Patiëntgegevens beheren",
  "epic": "Assistent",
  "verhaal": "Als assistent wil ik de gegevens van een patiënt kunnen bekijken en bijwerken, zodat de gegevens van patiënten altijd kloppen.",
  "scenarios": [
   "Patiëntgegevens succesvol bijwerken",
   "Patiëntgegevens opslaan met ongeldige invoer",
   "Patiëntgegevens openen zonder de juiste rol"
  ],
  "route": "patienten",
  "hint": "Als Sara (assistent). Als patiënt: open #patient-6.",
  "ac": "Scenario: Patiëntgegevens succesvol bijwerken\nGegeven ik ben ingelogd als assistent\nEn ik heb de gegevens van een patiënt geopend\nWanneer ik de gegevens van de patiënt wijzig\nEn ik op de knop \"Opslaan\" klik\nDan worden de wijzigingen opgeslagen in de database\nEn zie ik de melding: \"De gegevens zijn opgeslagen.\"\nEn wordt de wijziging vastgelegd in de toegangslog \nScenario: Patiëntgegevens opslaan met ongeldige invoer\nGegeven ik bewerk de gegevens van een patiënt\nWanneer ik een verplicht veld leeg laat of een geboortedatum in de toekomst invul\nEn ik op de knop \"Opslaan\" klik\nDan worden de wijzigingen niet opgeslagen\nEn zie ik bij het veld een duidelijke foutmelding\nEn blijven de andere ingevulde gegevens staan \nScenario: Patiëntgegevens openen zonder de juiste rol\nGegeven ik ben ingelogd als patiënt\nWanneer ik de gegevens van een andere patiënt probeer te openen\nDan zie ik de melding: \"Je hebt geen toegang tot deze pagina.\""
 },
 {
  "id": 267,
  "titel": "Online afspraak maken",
  "sprint": "Sprint 1",
  "eigenaar": "Arda Özkaya",
  "feature": "PA - Afspraak maken",
  "epic": "Patiënt",
  "verhaal": "Als patiënt wil ik online een afspraak maken bij een beschikbare tandarts voor een behandeling, zodat ik snel geholpen word zonder telefonisch te plannen en dubbele boekingen voorkomen worden.",
  "scenarios": [
   "Afspraak succesvol maken",
   "Tijdslot is al bezet",
   "Afspraak maken op een datum in het verleden"
  ],
  "route": "afspraak-maken",
  "hint": "Als Emma. Kies een tijd met \"bezet\" voor de foutmelding.",
  "ac": "Scenario: Afspraak succesvol maken\nGegeven ik ben ingelogd als patiënt\nEn er is een vrij tijdslot bij de tandarts\nWanneer ik een tandarts, soort afspraak, datum en tijd kies\nEn ik op de knop \"Afspraak maken\" klik\nDan wordt de afspraak opgeslagen met de status \"aangevraagd\"\nEn zie ik de melding: \"Je afspraak is aangevraagd.\"\nEn zie ik de afspraak in mijn overzicht \nScenario: Tijdslot is al bezet\nGegeven het gekozen tijdslot is al geboekt\nWanneer ik dat tijdslot probeer te boeken\nDan wordt er geen afspraak opgeslagen\nEn zie ik de melding: \"Dit tijdslot is al bezet. Kies een ander tijdstip.\" \nScenario: Afspraak maken op een datum in het verleden\nGegeven ik ben op de pagina \"Afspraak maken\"\nWanneer ik een datum in het verleden kies\nEn ik op de knop \"Afspraak maken\" klik\nDan wordt de afspraak niet opgeslagen\nEn zie ik de melding: \"Kies een datum vanaf vandaag.\""
 },
 {
  "id": 287,
  "titel": "Beschikbaarheid instellen",
  "sprint": "Sprint 1",
  "eigenaar": "Finnian van Beek",
  "feature": "TA - Agenda beheren",
  "epic": "Tandarts",
  "verhaal": "Als tandarts wil ik mijn beschikbaarheid (dagen en tijdblokken) kunnen instellen, zodat patiënten alleen echte vrije momenten kunnen boeken.",
  "scenarios": [
   "Tijdblok succesvol toevoegen",
   "Tijdblok overlapt met een bestaand tijdblok",
   "Eindtijd ligt vóór de begintijd"
  ],
  "route": "beschikbaarheid",
  "hint": "Als Tom: maandag 11:00–13:00 overlapt.",
  "ac": "Scenario: Tijdblok succesvol toevoegen\nGegeven ik ben ingelogd als tandarts\nEn ik ben op de pagina \"Beschikbaarheid\"\nWanneer ik een dag, begintijd en eindtijd kies\nEn ik op de knop \"Tijdblok toevoegen\" klik\nDan wordt het tijdblok opgeslagen\nEn zie ik de melding: \"Het tijdblok is toegevoegd.\"\nEn kunnen patiënten in dit tijdblok een afspraak maken \nScenario: Tijdblok overlapt met een bestaand tijdblok\nGegeven ik heb op maandag al een tijdblok van 09:00 tot 12:00\nWanneer ik op maandag een tijdblok van 11:00 tot 13:00 toevoeg\nDan wordt het tijdblok niet opgeslagen\nEn zie ik de melding: \"Dit tijdblok overlapt met een bestaand tijdblok.\" \nScenario: Eindtijd ligt vóór de begintijd\nGegeven ik ben op de pagina \"Beschikbaarheid\"\nWanneer ik een eindtijd kies die vóór de begintijd ligt\nEn ik op de knop \"Tijdblok toevoegen\" klik\nDan wordt het tijdblok niet opgeslagen\nEn zie ik de melding: \"De eindtijd moet na de begintijd liggen.\""
 },
 {
  "id": 314,
  "titel": "Dashboard maken",
  "sprint": "Sprint 1",
  "eigenaar": "Joeri Splinter",
  "feature": "PM - Dashboard bekijken",
  "epic": "Praktijkmanager",
  "verhaal": "Als praktijkmanager wil ik een dashboard met de belangrijkste cijfers van de praktijk zien, zodat ik in één oogopslag weet hoe het met de praktijk gaat.",
  "scenarios": [
   "Dashboard succesvol bekijken",
   "Dashboard bekijken zonder gegevens",
   "Pagina openen zonder de juiste rol",
   "Database is niet bereikbaar"
  ],
  "route": "dashboard",
  "hint": "Als Mila. Testpaneel: lege praktijk / database offline.",
  "ac": "Scenario: Dashboard succesvol bekijken\nGegeven ik ben ingelogd als praktijkmanager\nWanneer ik het dashboard open\nDan zie ik het aantal afspraken van vandaag, het aantal patiënten en het aantal openstaande facturen\nEn zie ik een menu naar de overige onderdelen \nScenario: Dashboard bekijken zonder gegevens\nGegeven er zijn nog geen afspraken, patiënten of facturen\nWanneer ik het dashboard open\nDan zie ik bij de kaarten de waarde 0 en de melding: \"Er zijn nog geen gegevens beschikbaar.\" \nScenario: Pagina openen zonder de juiste rol\nGegeven ik ben ingelogd als patiënt, assistent of tandarts\nWanneer ik deze pagina probeer te openen\nDan word ik teruggestuurd en zie ik de melding: \"Je hebt geen toegang tot deze pagina.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik het dashboard open\nDan verschijnt de melding: \"Onze excuses, de gegevens kunnen op dit moment niet geladen worden. Probeer het later opnieuw.\""
 },
 {
  "id": 383,
  "titel": "Facturenpagina maken",
  "sprint": "Sprint 1",
  "eigenaar": "Arda Özkaya",
  "feature": "PA - Facturen en betalen",
  "epic": "Patiënt",
  "verhaal": "Als patiënt wil ik een overzicht van mijn facturen kunnen bekijken, zodat ik weet welke behandelingen ik nog moet betalen.",
  "scenarios": [
   "Facturen succesvol bekijken",
   "Patiënt heeft nog geen facturen",
   "Factuur van een andere patiënt openen",
   "Database is niet bereikbaar"
  ],
  "route": "facturen",
  "hint": "Als Emma; #factuur-3 is van Noah.",
  "ac": "Scenario: Facturen succesvol bekijken\nGegeven ik ben ingelogd als patiënt en er zijn facturen voor mij\nWanneer ik de facturenpagina open\nDan zie ik per factuur de datum, behandeling, het bedrag en de status (open/betaald) \nScenario: Patiënt heeft nog geen facturen\nGegeven ik heb nog geen facturen\nWanneer ik de facturenpagina open\nDan zie ik de melding: \"Je hebt nog geen facturen.\" \nScenario: Factuur van een andere patiënt openen\nGegeven ik ben ingelogd als patiënt\nWanneer ik via de URL een factuur van een andere patiënt open\nDan zie ik de melding: \"Je hebt geen toegang tot deze factuur.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik de facturenpagina open\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 437,
  "titel": "Dubbele boekingen blokkeren",
  "sprint": "Sprint 1",
  "eigenaar": "Andrej Gužvic",
  "feature": "AS - Afspraken plannen",
  "epic": "Assistent",
  "verhaal": "Als assistent wil ik dat het systeem dubbele boekingen blokkeert, zodat een tandarts nooit twee afspraken op hetzelfde moment heeft.",
  "scenarios": [
   "Afspraak succesvol inplannen in een vrij tijdslot",
   "Tijdslot is al bezet",
   "Twee gebruikers boeken tegelijk hetzelfde tijdslot",
   "Database is niet bereikbaar"
  ],
  "route": "planning",
  "hint": "Als Sara: knop \"Test: twee gebruikers tegelijk\".",
  "ac": "Scenario: Afspraak succesvol inplannen in een vrij tijdslot\nGegeven het tijdslot bij de tandarts is vrij\nWanneer ik een afspraak in dat tijdslot inplan\nDan wordt de afspraak opgeslagen \nScenario: Tijdslot is al bezet\nGegeven het tijdslot bij de tandarts is al bezet\nWanneer ik een afspraak in dat tijdslot probeer in te plannen\nDan wordt de afspraak niet opgeslagen en zie ik de melding: \"Dit tijdslot is al bezet. Kies een ander tijdstip.\" \nScenario: Twee gebruikers boeken tegelijk hetzelfde tijdslot\nGegeven twee gebruikers boeken tegelijk hetzelfde tijdslot\nWanneer beide op opslaan klikken\nDan wordt maar één afspraak opgeslagen en krijgt de ander de melding dat het tijdslot bezet is \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik een afspraak in dat tijdslot inplan\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 446,
  "titel": "Factuur genereren",
  "sprint": "Sprint 1",
  "eigenaar": "Andrej Gužvic",
  "feature": "AS - Facturen opstellen",
  "epic": "Assistent",
  "verhaal": "Als assistent wil ik na een behandeling een factuur kunnen genereren, zodat de patiënt een correcte rekening krijgt.",
  "scenarios": [
   "Factuur succesvol genereren",
   "Afspraak is al gefactureerd",
   "Factuur genereren zonder behandelingen",
   "Database is niet bereikbaar"
  ],
  "route": "facturatie",
  "hint": "Als Sara: de vulling van Emma heeft nog geen behandelingen.",
  "ac": "Scenario: Factuur succesvol genereren\nGegeven een afspraak is afgerond en de behandelingen zijn ingevuld\nWanneer ik op \"Factuur genereren\" klik\nDan wordt er een factuur met uniek factuurnummer, factuurregels en totaalbedrag aangemaakt met de status open \nScenario: Afspraak is al gefactureerd\nGegeven voor de afspraak bestaat al een factuur\nWanneer ik opnieuw een factuur probeer te genereren\nDan zie ik de melding: \"Voor deze afspraak is al een factuur gemaakt.\" \nScenario: Factuur genereren zonder behandelingen\nGegeven er zijn geen behandelingen ingevuld\nWanneer ik een factuur probeer te genereren\nDan zie ik de melding: \"Voeg minimaal één behandeling toe.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik op \"Factuur genereren\" klik\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 509,
  "titel": "Dossier inzien en bijwerken",
  "sprint": "Sprint 1",
  "eigenaar": "Finnian van Beek",
  "feature": "TA - Dossier bijwerken",
  "epic": "Tandarts",
  "verhaal": "Als tandarts wil ik het dossier van een patiënt kunnen inzien en aanvullen, zodat ik de behandelgeschiedenis van de patiënt bijhoud.",
  "scenarios": [
   "Dossier succesvol inzien en bijwerken",
   "Notitie opslaan zonder tekst",
   "Pagina openen zonder de juiste rol",
   "Database is niet bereikbaar"
  ],
  "route": "dossiers",
  "hint": "Als Tom. Als patiënt: open #dossier-6.",
  "ac": "Scenario: Dossier succesvol inzien en bijwerken\nGegeven ik ben ingelogd als tandarts\nWanneer ik het dossier van een patiënt open en een notitie toevoeg\nDan zie ik de behandelgeschiedenis met de nieuwe notitie bovenaan en wordt de actie in de toegangslog vastgelegd \nScenario: Notitie opslaan zonder tekst\nGegeven ik heb het dossier geopend\nWanneer ik een lege notitie probeer op te slaan\nDan zie ik de melding: \"Vul een notitie in.\" \nScenario: Pagina openen zonder de juiste rol\nGegeven ik ben ingelogd als patiënt\nWanneer ik het dossier van een andere patiënt probeer te openen\nDan zie ik de melding: \"Je hebt geen toegang tot deze pagina.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik het dossier van een patiënt open en een notitie toevoeg\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 518,
  "titel": "Bevestiging versturen",
  "sprint": "Sprint 1",
  "eigenaar": "Finnian van Beek",
  "feature": "TA - Patiënten informeren",
  "epic": "Tandarts",
  "verhaal": "Als tandarts wil ik dat de patiënt automatisch een bevestiging krijgt als ik een afspraak bevestig, zodat de patiënt weet wanneer hij moet komen.",
  "scenarios": [
   "Bevestiging succesvol versturen",
   "Patiënt heeft geen e-mailadres",
   "E-mail kan niet worden verstuurd",
   "Database is niet bereikbaar"
  ],
  "route": "agenda",
  "hint": "Als Tom: accepteer het verzoek van Henk (geen e-mail).",
  "ac": "Scenario: Bevestiging succesvol versturen\nGegeven er is een aangevraagde afspraak\nWanneer ik de afspraak bevestig\nDan krijgt de patiënt een bevestigingsmail met datum, tijd en tandarts en zie ik de melding: \"Bevestiging verstuurd.\" \nScenario: Patiënt heeft geen e-mailadres\nGegeven de patiënt heeft geen e-mailadres\nWanneer ik de afspraak bevestig\nDan blijft de afspraak bevestigd en zie ik de melding: \"De patiënt heeft geen e-mailadres, er is geen bevestiging verstuurd.\" \nScenario: E-mail kan niet worden verstuurd\nGegeven de mailserver is niet bereikbaar\nWanneer ik de afspraak bevestig\nDan blijft de afspraak bevestigd en zie ik de melding: \"De bevestiging kon niet worden verstuurd.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik de afspraak bevestig\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 298,
  "titel": "Verzoeken accepteren",
  "sprint": "Sprint 2",
  "eigenaar": "Finnian van Beek",
  "feature": "TA - Agenda beheren",
  "epic": "Tandarts",
  "verhaal": "Als tandarts wil ik aangevraagde afspraken kunnen accepteren, zodat mijn agenda klopt en patiënten zekerheid hebben over hun afspraak.",
  "scenarios": [
   "Afspraakverzoek succesvol accepteren",
   "Tijdslot van het verzoek is al bezet",
   "Verzoek van een andere tandarts accepteren"
  ],
  "route": "agenda",
  "hint": "Als Tom: het spoedconsult van Emma botst met een bevestigde afspraak. Als Lisa: open #accepteren-1.",
  "ac": "Scenario: Afspraakverzoek succesvol accepteren\nGegeven ik ben ingelogd als tandarts\nEn er is een afspraak met de status \"aangevraagd\"\nWanneer ik bij die afspraak op de knop \"Accepteren\" klik\nDan krijgt de afspraak de status \"bevestigd\"\nEn zie ik de melding: \"De afspraak is geaccepteerd.\"\nEn verdwijnt de afspraak uit de lijst met verzoeken \nScenario: Tijdslot van het verzoek is al bezet\nGegeven er staat al een bevestigde afspraak op hetzelfde tijdstip\nWanneer ik het verzoek probeer te accepteren\nDan wordt het verzoek niet geaccepteerd\nEn zie ik de melding: \"Dit tijdslot is al bezet. Verzet het verzoek naar een ander tijdstip.\" \nScenario: Verzoek van een andere tandarts accepteren\nGegeven het verzoek hoort bij een andere tandarts\nWanneer ik het verzoek probeer te accepteren\nDan zie ik de melding: \"Je hebt geen toegang tot dit verzoek.\""
 },
 {
  "id": 325,
  "titel": "Omzet en afspraken tonen",
  "sprint": "Sprint 2",
  "eigenaar": "Joeri Splinter",
  "feature": "PM - Dashboard bekijken",
  "epic": "Praktijkmanager",
  "verhaal": "Als praktijkmanager wil ik de omzet en het aantal afspraken per periode kunnen zien, zodat ik kan volgen hoe de praktijk financieel en qua drukte presteert.",
  "scenarios": [
   "Omzet en afspraken succesvol bekijken",
   "Geen gegevens in de gekozen periode",
   "Einddatum ligt vóór de begindatum",
   "Database is niet bereikbaar"
  ],
  "route": "omzet",
  "hint": "Als Mila: kies een periode of een eigen periode met einde vóór begin.",
  "ac": "Scenario: Omzet en afspraken succesvol bekijken\nGegeven ik ben ingelogd als praktijkmanager en er zijn facturen en afspraken\nWanneer ik een periode kies (week, maand of jaar)\nDan zie ik de totale omzet en het aantal afspraken in die periode\nEn zie ik een grafiek met de verdeling per dag of maand \nScenario: Geen gegevens in de gekozen periode\nGegeven er zijn geen facturen of afspraken in de gekozen periode\nWanneer ik die periode kies\nDan zie ik de melding: \"Er zijn geen afspraken of facturen in deze periode.\" \nScenario: Einddatum ligt vóór de begindatum\nGegeven ik kies een eigen periode\nWanneer de einddatum vóór de begindatum ligt\nDan wordt er niets opgehaald en zie ik de melding: \"De einddatum moet na de begindatum liggen.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik een periode kies (week, maand of jaar)\nDan verschijnt de melding: \"Onze excuses, de gegevens kunnen op dit moment niet geladen worden. Probeer het later opnieuw.\""
 },
 {
  "id": 336,
  "titel": "Toegangslog tonen",
  "sprint": "Sprint 2",
  "eigenaar": "Joeri Splinter",
  "feature": "PM - Privacy en beveiliging",
  "epic": "Praktijkmanager",
  "verhaal": "Als praktijkmanager wil ik kunnen zien wie wanneer patiëntgegevens heeft bekeken of gewijzigd, zodat ik kan controleren of de praktijk zich aan de AVG houdt.",
  "scenarios": [
   "Toegangslog succesvol bekijken",
   "Toegangslog is nog leeg",
   "Pagina openen zonder de juiste rol",
   "Database is niet bereikbaar"
  ],
  "route": "log",
  "hint": "Als Mila: filter op gebruiker of datum.",
  "ac": "Scenario: Toegangslog succesvol bekijken\nGegeven er staan registraties in de toegangslog\nWanneer ik de toegangslog open\nDan zie ik per regel de datum/tijd, gebruiker, rol, actie (bekeken/gewijzigd) en patiënt\nEn staan de nieuwste regels bovenaan\nEn kan ik de regels niet wijzigen of verwijderen\nEn kan ik de regels filteren op gebruiker of datum \nScenario: Toegangslog is nog leeg\nGegeven er zijn nog geen registraties\nWanneer ik de toegangslog open\nDan zie ik de melding: \"Er zijn nog geen toegangsregistraties.\" \nScenario: Pagina openen zonder de juiste rol\nGegeven ik ben ingelogd als patiënt, assistent of tandarts\nWanneer ik deze pagina probeer te openen\nDan word ik teruggestuurd en zie ik de melding: \"Je hebt geen toegang tot deze pagina.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik de toegangslog open\nDan verschijnt de melding: \"Onze excuses, de gegevens kunnen op dit moment niet geladen worden. Probeer het later opnieuw.\""
 },
 {
  "id": 392,
  "titel": "AVG-toestemming vastleggen",
  "sprint": "Sprint 2",
  "eigenaar": "Arda Özkaya",
  "feature": "PA - Registreren",
  "epic": "Patiënt",
  "verhaal": "Als patiënt wil ik toestemming kunnen geven (en intrekken) voor het verwerken van mijn gegevens, zodat ik weet dat SmilePro mijn gegevens volgens de AVG gebruikt.",
  "scenarios": [
   "Toestemming succesvol vastleggen",
   "Registreren zonder toestemming",
   "Database is niet bereikbaar"
  ],
  "route": "registreren",
  "hint": "Registreer zonder vinkje; intrekken via Profiel.",
  "ac": "Scenario: Toestemming succesvol vastleggen\nGegeven ik maak een account aan\nWanneer ik de privacyverklaring lees en het vakje aanvink\nDan wordt mijn toestemming met datum en versie van de privacyverklaring opgeslagen \nScenario: Registreren zonder toestemming\nGegeven ik vul het registratieformulier in\nWanneer ik het vakje voor toestemming niet aanvink\nDan kan ik niet verder en zie ik de melding: \"Je moet akkoord gaan met de privacyverklaring om verder te gaan.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik de privacyverklaring lees en het vakje aanvink\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 401,
  "titel": "Feedback formulier maken",
  "sprint": "Sprint 2",
  "eigenaar": "Arda Özkaya",
  "feature": "PA - Feedback geven",
  "epic": "Patiënt",
  "verhaal": "Als patiënt wil ik na een behandeling feedback met een score kunnen geven, zodat de praktijk de zorg kan verbeteren.",
  "scenarios": [
   "Feedback succesvol versturen",
   "Feedback versturen zonder score",
   "Feedback voor dezelfde afspraak opnieuw geven",
   "Database is niet bereikbaar"
  ],
  "route": "afspraken",
  "hint": "Als Emma: de vulling van vorige week heeft nog geen feedback.",
  "ac": "Scenario: Feedback succesvol versturen\nGegeven mijn afspraak is afgerond\nWanneer ik het feedbackformulier invul met een score van 1 tot 5 en verstuur\nDan wordt de feedback opgeslagen en zie ik de melding: \"Bedankt voor je feedback!\" \nScenario: Feedback versturen zonder score\nGegeven ik vul alleen een opmerking in\nWanneer ik het formulier verstuur\nDan zie ik de melding: \"Kies een score van 1 tot 5.\" \nScenario: Feedback voor dezelfde afspraak opnieuw geven\nGegeven ik heb voor deze afspraak al feedback gegeven\nWanneer ik het formulier opnieuw open\nDan zie ik de melding: \"Je hebt voor deze afspraak al feedback gegeven.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik het feedbackformulier invul met een score van 1 tot 5 en verstuur\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 455,
  "titel": "Patiënt inschrijven",
  "sprint": "Sprint 2",
  "eigenaar": "Andrej Gužvic",
  "feature": "AS - Patiëntgegevens beheren",
  "epic": "Assistent",
  "verhaal": "Als assistent wil ik een nieuwe patiënt kunnen inschrijven, zodat ook patiënten zonder eigen account in het systeem staan.",
  "scenarios": [
   "Patiënt succesvol inschrijven",
   "Patiënt staat al ingeschreven",
   "Verplichte velden zijn leeg",
   "Database is niet bereikbaar"
  ],
  "route": "inschrijven",
  "hint": "Als Sara: probeer Emma de Boer, 12-03-1994.",
  "ac": "Scenario: Patiënt succesvol inschrijven\nGegeven de patiënt staat nog niet in het systeem\nWanneer ik alle verplichte gegevens invul en opsla\nDan wordt de patiënt ingeschreven en zie ik de melding: \"De patiënt is ingeschreven.\" \nScenario: Patiënt staat al ingeschreven\nGegeven er staat al een patiënt met dezelfde naam en geboortedatum\nWanneer ik de patiënt probeer in te schrijven\nDan zie ik de melding: \"Deze patiënt staat al ingeschreven.\" \nScenario: Verplichte velden zijn leeg\nGegeven ik laat verplichte velden leeg\nWanneer ik op opslaan klik\nDan zie ik bij elk leeg veld \"Dit veld is verplicht.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik alle verplichte gegevens invul en opsla\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 464,
  "titel": "Afspraak verzetten",
  "sprint": "Sprint 2",
  "eigenaar": "Andrej Gužvic",
  "feature": "AS - Afspraken plannen",
  "epic": "Assistent",
  "verhaal": "Als assistent wil ik een afspraak naar een ander tijdstip kunnen verzetten, zodat ik patiënten flexibel kan helpen.",
  "scenarios": [
   "Afspraak succesvol verzetten",
   "Nieuw tijdslot is al bezet",
   "Afspraak ligt in het verleden",
   "Database is niet bereikbaar"
  ],
  "route": "planning",
  "hint": "Als Sara: Verzetten in de lijst Komende afspraken.",
  "ac": "Scenario: Afspraak succesvol verzetten\nGegeven er is een geplande afspraak en het nieuwe tijdslot is vrij\nWanneer ik de afspraak verzet naar het nieuwe tijdslot\nDan wordt de afspraak bijgewerkt en zie ik de melding: \"De afspraak is verzet.\" \nScenario: Nieuw tijdslot is al bezet\nGegeven het gekozen tijdslot is al bezet\nWanneer ik de afspraak probeer te verzetten\nDan zie ik de melding: \"Dit tijdslot is al bezet. Kies een ander tijdstip.\" \nScenario: Afspraak ligt in het verleden\nGegeven de afspraak ligt in het verleden\nWanneer ik de afspraak probeer te verzetten\nDan zie ik de melding: \"Een afspraak in het verleden kan niet worden verzet.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik de afspraak verzet naar het nieuwe tijdslot\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 473,
  "titel": "Factuur mailen",
  "sprint": "Sprint 2",
  "eigenaar": "Andrej Gužvic",
  "feature": "AS - Facturen opstellen",
  "epic": "Assistent",
  "verhaal": "Als assistent wil ik een factuur per e-mail naar de patiënt kunnen sturen, zodat de patiënt de factuur snel ontvangt.",
  "scenarios": [
   "Factuur succesvol mailen",
   "Patiënt heeft geen e-mailadres",
   "E-mail kan niet worden verstuurd",
   "Database is niet bereikbaar"
  ],
  "route": "facturatie",
  "hint": "Als Sara: Henk heeft geen e-mailadres. Mails staan in het Testpaneel.",
  "ac": "Scenario: Factuur succesvol mailen\nGegeven er is een factuur en de patiënt heeft een e-mailadres\nWanneer ik op \"Factuur mailen\" klik\nDan wordt de factuur als PDF gemaild en zie ik de melding: \"De factuur is verstuurd.\" \nScenario: Patiënt heeft geen e-mailadres\nGegeven de patiënt heeft geen e-mailadres\nWanneer ik de factuur probeer te mailen\nDan zie ik de melding: \"Deze patiënt heeft geen e-mailadres.\" \nScenario: E-mail kan niet worden verstuurd\nGegeven de mailserver is niet bereikbaar\nWanneer ik de factuur mail\nDan zie ik de melding: \"De e-mail kon niet worden verstuurd. Probeer het later opnieuw.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik op \"Factuur mailen\" klik\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 527,
  "titel": "Behandelplan maken",
  "sprint": "Sprint 2",
  "eigenaar": "Finnian van Beek",
  "feature": "TA - Dossier bijwerken",
  "epic": "Tandarts",
  "verhaal": "Als tandarts wil ik een behandelplan met meerdere stappen kunnen maken, zodat de patiënt en de assistent weten welke behandelingen nog volgen.",
  "scenarios": [
   "Behandelplan succesvol opslaan",
   "Behandelplan opslaan zonder stappen",
   "Database is niet bereikbaar"
  ],
  "route": "dossiers",
  "hint": "Als Tom: in een dossier, onderaan.",
  "ac": "Scenario: Behandelplan succesvol opslaan\nGegeven ik heb het dossier van een patiënt geopend\nWanneer ik een behandelplan met stappen invul en opsla\nDan wordt het plan bij de patiënt opgeslagen en zie ik de melding: \"Het behandelplan is opgeslagen.\" \nScenario: Behandelplan opslaan zonder stappen\nGegeven ik maak een nieuw behandelplan\nWanneer ik het plan zonder stappen opsla\nDan zie ik de melding: \"Voeg minimaal één stap toe.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik een behandelplan met stappen invul en opsla\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 536,
  "titel": "Tips en nieuws delen",
  "sprint": "Sprint 2",
  "eigenaar": "Finnian van Beek",
  "feature": "TA - Patiënten informeren",
  "epic": "Tandarts",
  "verhaal": "Als tandarts wil ik tips en nieuws voor patiënten kunnen plaatsen, zodat patiënten beter voor hun gebit zorgen.",
  "scenarios": [
   "Tip of nieuwsbericht succesvol plaatsen",
   "Bericht plaatsen zonder titel",
   "Er zijn nog geen berichten",
   "Database is niet bereikbaar"
  ],
  "route": "berichten",
  "hint": "Als Tom; patiënten zien het onder Nieuws.",
  "ac": "Scenario: Tip of nieuwsbericht succesvol plaatsen\nGegeven ik ben ingelogd als tandarts\nWanneer ik een bericht met titel en tekst plaats\nDan verschijnt het bericht bovenaan het nieuwsoverzicht voor patiënten \nScenario: Bericht plaatsen zonder titel\nGegeven ik schrijf een bericht\nWanneer ik het bericht zonder titel plaats\nDan zie ik de melding: \"Vul een titel in.\" \nScenario: Er zijn nog geen berichten\nGegeven er zijn nog geen berichten\nWanneer een patiënt het nieuwsoverzicht opent\nDan ziet hij \"Er zijn nog geen tips of nieuwsberichten.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik een bericht met titel en tekst plaats\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 347,
  "titel": "Behandelingen en scores tonen",
  "sprint": "Sprint 3",
  "eigenaar": "Joeri Splinter",
  "feature": "PM - Dashboard bekijken",
  "epic": "Praktijkmanager",
  "verhaal": "Als praktijkmanager wil ik een overzicht van de uitgevoerde behandelingen en de feedbackscores van patiënten zien, zodat ik de kwaliteit van de zorg kan bewaken en verbeteren.",
  "scenarios": [
   "Behandelingen en scores succesvol bekijken",
   "Tandarts heeft nog geen feedback",
   "Database is niet bereikbaar"
  ],
  "route": "kwaliteit",
  "hint": "Als Mila: Dr. Lisa Visser heeft nog geen scores.",
  "ac": "Scenario: Behandelingen en scores succesvol bekijken\nGegeven er zijn behandelingen uitgevoerd en patiënten hebben feedback gegeven\nWanneer ik het overzicht behandelingen en scores open\nDan zie ik per behandeling hoe vaak die is uitgevoerd\nEn zie ik per tandarts de gemiddelde feedbackscore\nEn kan ik het overzicht filteren op periode en tandarts \nScenario: Tandarts heeft nog geen feedback\nGegeven er is voor een tandarts nog geen feedback gegeven\nWanneer ik het overzicht open\nDan zie ik bij die tandarts \"Nog geen scores\" in plaats van een gemiddelde \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik het overzicht behandelingen en scores open\nDan verschijnt de melding: \"Onze excuses, de gegevens kunnen op dit moment niet geladen worden. Probeer het later opnieuw.\""
 },
 {
  "id": 358,
  "titel": "Gegevens verwijderen",
  "sprint": "Sprint 3",
  "eigenaar": "Joeri Splinter",
  "feature": "PM - Privacy en beveiliging",
  "epic": "Praktijkmanager",
  "verhaal": "Als praktijkmanager wil ik de gegevens van een patiënt op verzoek definitief kunnen verwijderen, zodat de praktijk voldoet aan het AVG-recht op vergetelheid.",
  "scenarios": [
   "Gegevens van een patiënt succesvol verwijderen",
   "Verwijderen wordt geannuleerd",
   "Patiënt heeft nog openstaande afspraken of facturen",
   "Pagina openen zonder de juiste rol",
   "Database is niet bereikbaar"
  ],
  "route": "verwijderen",
  "hint": "Als Mila: Sanne kan weg; Emma heeft nog open zaken.",
  "ac": "Scenario: Gegevens van een patiënt succesvol verwijderen\nGegeven een patiënt heeft gevraagd om zijn gegevens te verwijderen en heeft geen openstaande afspraken of facturen\nWanneer ik op verwijderen klik en dit bevestig\nDan worden de persoonsgegevens verwijderd of geanonimiseerd\nEn zie ik de melding: \"De gegevens van de patiënt zijn verwijderd.\"\nEn wordt de actie vastgelegd in de toegangslog \nScenario: Verwijderen wordt geannuleerd\nGegeven de bevestigingsdialoog is geopend\nWanneer ik op annuleren klik\nDan wordt er niets verwijderd \nScenario: Patiënt heeft nog openstaande afspraken of facturen\nGegeven de patiënt heeft nog een toekomstige afspraak of openstaande factuur\nWanneer ik de gegevens probeer te verwijderen\nDan wordt er niets verwijderd en zie ik de melding: \"Deze patiënt heeft nog openstaande afspraken of facturen en kan nog niet worden verwijderd.\" \nScenario: Pagina openen zonder de juiste rol\nGegeven ik ben ingelogd als patiënt, assistent of tandarts\nWanneer ik deze pagina probeer te openen\nDan word ik teruggestuurd en zie ik de melding: \"Je hebt geen toegang tot deze pagina.\" \nScenario: Database is niet bereikbaar\nGegeven de database valt weg tijdens het verwijderen\nWanneer ik op verwijderen klik en dit bevestig\nDan wordt de transactie teruggedraaid, blijft alles bewaard en zie ik de melding: \"Onze excuses, het verwijderen is niet gelukt. Probeer het later opnieuw.\""
 },
 {
  "id": 410,
  "titel": "Profielpagina maken",
  "sprint": "Sprint 3",
  "eigenaar": "Arda Özkaya",
  "feature": "PA - Registreren",
  "epic": "Patiënt",
  "verhaal": "Als patiënt wil ik mijn profiel kunnen bekijken en mijn contactgegevens aanpassen, zodat de praktijk mij altijd kan bereiken.",
  "scenarios": [
   "Profiel succesvol wijzigen",
   "Profiel opslaan met ongeldig e-mailadres",
   "E-mailadres is al in gebruik",
   "Database is niet bereikbaar"
  ],
  "route": "profiel",
  "hint": "Als Emma: probeer noah@smilepro.nl.",
  "ac": "Scenario: Profiel succesvol wijzigen\nGegeven ik ben ingelogd als patiënt\nWanneer ik mijn telefoonnummer wijzig en opsla\nDan wordt het profiel bijgewerkt en zie ik de melding: \"Je profiel is bijgewerkt.\" \nScenario: Profiel opslaan met ongeldig e-mailadres\nGegeven ik wijzig mijn e-mailadres\nWanneer ik een ongeldig e-mailadres invul\nDan zie ik de melding: \"Vul een geldig e-mailadres in.\" \nScenario: E-mailadres is al in gebruik\nGegeven een ander account gebruikt dit e-mailadres al\nWanneer ik dit e-mailadres opsla\nDan zie ik de melding: \"Dit e-mailadres is al in gebruik.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik mijn telefoonnummer wijzig en opsla\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 419,
  "titel": "Agenda-koppeling bouwen",
  "sprint": "Sprint 3",
  "eigenaar": "Arda Özkaya",
  "feature": "PA - Afspraak maken",
  "epic": "Patiënt",
  "verhaal": "Als patiënt wil ik mijn afspraak in mijn eigen agenda kunnen zetten, zodat ik mijn afspraak niet vergeet.",
  "scenarios": [
   "Afspraak succesvol aan agenda toevoegen",
   "Afspraak is geannuleerd",
   "Database is niet bereikbaar"
  ],
  "route": "afspraken",
  "hint": "Als Emma: Details van een bevestigde of geannuleerde afspraak.",
  "ac": "Scenario: Afspraak succesvol aan agenda toevoegen\nGegeven ik heb een bevestigde afspraak\nWanneer ik op \"Toevoegen aan agenda\" klik\nDan download ik een .ics-bestand met datum, tijd, locatie en tandarts \nScenario: Afspraak is geannuleerd\nGegeven mijn afspraak is geannuleerd\nWanneer ik de afspraakdetails open\nDan zie ik geen agendaknop maar de melding: \"Deze afspraak is geannuleerd.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik op \"Toevoegen aan agenda\" klik\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 428,
  "titel": "Betaalgateway koppelen",
  "sprint": "Sprint 3",
  "eigenaar": "Arda Özkaya",
  "feature": "PA - Facturen en betalen",
  "epic": "Patiënt",
  "verhaal": "Als patiënt wil ik mijn factuur online kunnen betalen, zodat ik niet zelf hoef over te maken.",
  "scenarios": [
   "Factuur succesvol online betalen",
   "Betaling mislukt of wordt geannuleerd",
   "Factuur is al betaald",
   "Database is niet bereikbaar"
  ],
  "route": "facturen",
  "hint": "Als Emma: factuur F…-0002 is open.",
  "ac": "Scenario: Factuur succesvol online betalen\nGegeven ik heb een openstaande factuur\nWanneer ik op betalen klik en de betaling afrond bij de betaalprovider\nDan krijgt de factuur de status betaald en zie ik de melding: \"Je betaling is gelukt.\" \nScenario: Betaling mislukt of wordt geannuleerd\nGegeven ik ben aan het betalen\nWanneer de betaling mislukt of ik annuleer\nDan blijft de factuur open en zie ik de melding: \"Je betaling is niet gelukt. Probeer het opnieuw.\" \nScenario: Factuur is al betaald\nGegeven de factuur is al betaald\nWanneer ik de factuur open\nDan zie ik geen betaalknop \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik op betalen klik en de betaling afrond bij de betaalprovider\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 482,
  "titel": "Dossiers samenvoegen",
  "sprint": "Sprint 3",
  "eigenaar": "Andrej Gužvic",
  "feature": "AS - Patiëntgegevens beheren",
  "epic": "Assistent",
  "verhaal": "Als assistent wil ik dubbele patiëntdossiers kunnen samenvoegen, zodat elke patiënt maar één dossier heeft.",
  "scenarios": [
   "Dossiers succesvol samenvoegen",
   "Dossiers hebben een andere geboortedatum",
   "Database is niet bereikbaar"
  ],
  "route": "samenvoegen",
  "hint": "Als Sara: Emma de Boer + E. de Boer.",
  "ac": "Scenario: Dossiers succesvol samenvoegen\nGegeven er zijn twee dossiers van dezelfde patiënt\nWanneer ik beide dossiers kies, aangeef welke gegevens blijven en bevestig\nDan worden afspraken, facturen en dossierregels samengevoegd in één dossier \nScenario: Dossiers hebben een andere geboortedatum\nGegeven de twee dossiers hebben een andere geboortedatum\nWanneer ik ze probeer samen te voegen\nDan zie ik de waarschuwing \"Deze dossiers lijken van verschillende patiënten te zijn.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik beide dossiers kies, aangeef welke gegevens blijven en bevestig\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 491,
  "titel": "Herinneringen versturen",
  "sprint": "Sprint 3",
  "eigenaar": "Andrej Gužvic",
  "feature": "AS - Afspraken plannen",
  "epic": "Assistent",
  "verhaal": "Als assistent wil ik dat patiënten automatisch een herinnering krijgen voor hun afspraak, zodat er minder patiënten zonder afmelding wegblijven.",
  "scenarios": [
   "Herinnering succesvol versturen",
   "Patiënt heeft geen e-mailadres",
   "Afspraak is geannuleerd",
   "Database is niet bereikbaar"
  ],
  "route": "planning",
  "hint": "Als Sara: \"Geplande taak nu uitvoeren\" onder Planning.",
  "ac": "Scenario: Herinnering succesvol versturen\nGegeven een patiënt heeft over 24 uur een afspraak\nWanneer de geplande taak draait\nDan krijgt de patiënt een herinneringsmail en wordt dit bij de afspraak vastgelegd \nScenario: Patiënt heeft geen e-mailadres\nGegeven de patiënt heeft geen e-mailadres\nWanneer de geplande taak draait\nDan wordt de patiënt overgeslagen en wordt dit gelogd \nScenario: Afspraak is geannuleerd\nGegeven de afspraak is geannuleerd\nWanneer de geplande taak draait\nDan wordt er geen herinnering verstuurd \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer de geplande taak draait\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 500,
  "titel": "Facturen opvolgen",
  "sprint": "Sprint 3",
  "eigenaar": "Andrej Gužvic",
  "feature": "AS - Facturen opstellen",
  "epic": "Assistent",
  "verhaal": "Als assistent wil ik verlopen facturen kunnen zien en een betalingsherinnering sturen, zodat facturen op tijd betaald worden.",
  "scenarios": [
   "Betalingsherinnering succesvol versturen",
   "Er zijn geen verlopen facturen",
   "Vandaag al een herinnering verstuurd",
   "Database is niet bereikbaar"
  ],
  "route": "opvolgen",
  "hint": "Als Sara: Noah heeft een verlopen factuur.",
  "ac": "Scenario: Betalingsherinnering succesvol versturen\nGegeven er zijn facturen waarvan de betaaltermijn verlopen is\nWanneer ik het overzicht verlopen facturen open en op herinnering klik\nDan krijgt de patiënt een betalingsherinnering en zie ik de datum van de herinnering \nScenario: Er zijn geen verlopen facturen\nGegeven er zijn geen verlopen facturen\nWanneer ik het overzicht open\nDan zie ik de melding: \"Er zijn geen verlopen facturen.\" \nScenario: Vandaag al een herinnering verstuurd\nGegeven er is vandaag al een herinnering gestuurd\nWanneer ik opnieuw op herinnering klik\nDan zie ik de melding: \"Er is vandaag al een herinnering verstuurd.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik het overzicht verlopen facturen open en op herinnering klik\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 545,
  "titel": "Afwezigheid inplannen",
  "sprint": "Sprint 3",
  "eigenaar": "Finnian van Beek",
  "feature": "TA - Agenda beheren",
  "epic": "Tandarts",
  "verhaal": "Als tandarts wil ik mijn afwezigheid (vakantie, ziekte) kunnen inplannen, zodat er op die dagen geen afspraken bij mij gemaakt worden.",
  "scenarios": [
   "Afwezigheid succesvol inplannen",
   "Er staan nog afspraken in de periode",
   "Einddatum ligt vóór de begindatum",
   "Database is niet bereikbaar"
  ],
  "route": "beschikbaarheid",
  "hint": "Als Tom: een periode met afspraken wordt geweigerd.",
  "ac": "Scenario: Afwezigheid succesvol inplannen\nGegeven er staan geen afspraken in de gekozen periode\nWanneer ik mijn afwezigheid opsla\nDan wordt de periode geblokkeerd in mijn agenda \nScenario: Er staan nog afspraken in de periode\nGegeven er staan nog afspraken in de gekozen periode\nWanneer ik mijn afwezigheid opsla\nDan zie ik de melding: \"Er staan nog afspraken in deze periode. Verzet deze eerst.\" \nScenario: Einddatum ligt vóór de begindatum\nGegeven ik vul een periode in\nWanneer de einddatum vóór de begindatum ligt\nDan zie ik de melding: \"De einddatum moet na de begindatum liggen.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik mijn afwezigheid opsla\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 },
 {
  "id": 554,
  "titel": "Nieuwe behandelingen melden",
  "sprint": "Sprint 3",
  "eigenaar": "Finnian van Beek",
  "feature": "TA - Patiënten informeren",
  "epic": "Tandarts",
  "verhaal": "Als tandarts wil ik patiënten kunnen informeren over nieuwe behandelingen, zodat zij weten wat de praktijk aanbiedt.",
  "scenarios": [
   "Nieuwe behandeling succesvol melden",
   "Geen patiënten die berichten willen ontvangen",
   "Database is niet bereikbaar"
  ],
  "route": "berichten",
  "hint": "Als Tom: Emma en Sanne willen berichten ontvangen.",
  "ac": "Scenario: Nieuwe behandeling succesvol melden\nGegeven er is een nieuwe behandeling\nWanneer ik de behandeling meld\nDan zien patiënten met toestemming voor berichten de melding in hun account \nScenario: Geen patiënten die berichten willen ontvangen\nGegeven geen enkele patiënt wil berichten ontvangen\nWanneer ik de behandeling meld\nDan zie ik de melding: \"Er zijn geen patiënten die berichten willen ontvangen.\" \nScenario: Database is niet bereikbaar\nGegeven de database is niet bereikbaar\nWanneer ik de behandeling meld\nDan wordt er niets opgeslagen en verschijnt de melding: \"Onze excuses, er is iets misgegaan. Probeer het later opnieuw.\""
 }
];
