-- SmilePro – databaseschema (MySQL 8)
-- Hoort bij alle user stories van project-L2-P2 (Sprint 1 t/m 3).
-- Uitvoeren:  mysql -u root -p < database/schema.sql   (daarna eventueel database/testdata.sql)

DROP DATABASE IF EXISTS smilepro;
CREATE DATABASE smilepro CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE smilepro;

-- #234 Registratiepagina, #245 Veilig inloggen, #256 Patiëntgegevens, #392 AVG-toestemming,
-- #410 Profiel, #455 Patiënt inschrijven, #358 Gegevens verwijderen
CREATE TABLE gebruiker (
  id                       INT AUTO_INCREMENT PRIMARY KEY,
  rol                      ENUM('patient','assistent','tandarts','manager') NOT NULL,
  voornaam                 VARCHAR(50)  NOT NULL,
  achternaam               VARCHAR(80)  NOT NULL,
  email                    VARCHAR(120) NULL UNIQUE,          -- NULL = geen e-mailadres (ingeschreven aan de balie)
  wachtwoord_hash          VARCHAR(255) NULL,                 -- password_hash(); NULL = geen account
  geboortedatum            DATE         NULL,
  telefoon                 VARCHAR(20)  NULL,
  adres                    VARCHAR(120) NULL,
  postcode                 VARCHAR(7)   NULL,
  woonplaats               VARCHAR(60)  NULL,
  medisch                  TEXT         NULL,
  berichten_toestemming    TINYINT(1)   NOT NULL DEFAULT 0,  -- #554
  verwijderd_op            DATETIME     NULL,                 -- #358 geanonimiseerd
  aangemaakt_op            DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_patient_dubbel (achternaam, voornaam, geboortedatum)  -- #455 "staat al ingeschreven"
);

CREATE TABLE privacyverklaring (
  versie         VARCHAR(30) PRIMARY KEY,
  geldig_vanaf   DATE NOT NULL
);

-- #392: toestemming met datum en versie, intrekken = ingetrokken_op invullen
CREATE TABLE toestemming (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  gebruiker_id    INT NOT NULL,
  versie          VARCHAR(30) NOT NULL,
  gegeven_op      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ingetrokken_op  DATETIME NULL,
  FOREIGN KEY (gebruiker_id) REFERENCES gebruiker(id) ON DELETE CASCADE,
  FOREIGN KEY (versie) REFERENCES privacyverklaring(versie)
);

-- #287 Beschikbaarheid instellen
CREATE TABLE beschikbaarheid (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  tandarts_id  INT NOT NULL,
  dag          TINYINT NOT NULL CHECK (dag BETWEEN 1 AND 7),   -- 1 = maandag
  begintijd    TIME NOT NULL,
  eindtijd     TIME NOT NULL,
  CHECK (eindtijd > begintijd),
  FOREIGN KEY (tandarts_id) REFERENCES gebruiker(id)
);

-- #545 Afwezigheid inplannen
CREATE TABLE afwezigheid (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  tandarts_id  INT NOT NULL,
  van          DATE NOT NULL,
  tot          DATE NOT NULL,
  reden        VARCHAR(40) NOT NULL,
  CHECK (tot >= van),
  FOREIGN KEY (tandarts_id) REFERENCES gebruiker(id)
);

-- #267 Online afspraak, #278 Annuleren, #298 Accepteren, #437 Dubbele boekingen, #464 Verzetten, #491 Herinneringen
CREATE TABLE afspraak (
  id                     INT AUTO_INCREMENT PRIMARY KEY,
  patient_id             INT NOT NULL,
  tandarts_id            INT NOT NULL,
  soort                  VARCHAR(40) NOT NULL,
  datum                  DATE NOT NULL,
  tijd                   TIME NOT NULL,
  status                 ENUM('aangevraagd','bevestigd','afgerond','geannuleerd') NOT NULL DEFAULT 'aangevraagd',
  herinnering_verstuurd  DATETIME NULL,
  aangemaakt_op          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  -- Geannuleerde afspraken tellen niet mee: actief_slot is dan NULL en NULL-waarden botsen niet in een UNIQUE-index.
  actief_slot            TINYINT GENERATED ALWAYS AS (IF(status = 'geannuleerd', NULL, 1)) STORED,
  UNIQUE KEY uq_geen_dubbele_boeking (tandarts_id, datum, tijd, actief_slot),
  FOREIGN KEY (patient_id)  REFERENCES gebruiker(id),
  FOREIGN KEY (tandarts_id) REFERENCES gebruiker(id)
);

-- #446 Factuur genereren: behandelingen per afspraak
CREATE TABLE tarief (
  code          VARCHAR(5) PRIMARY KEY,
  omschrijving  VARCHAR(80) NOT NULL,
  prijs         DECIMAL(8,2) NOT NULL
);
CREATE TABLE behandeling (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  afspraak_id   INT NOT NULL,
  tarief_code   VARCHAR(5) NOT NULL,
  prijs         DECIMAL(8,2) NOT NULL,                  -- prijs op moment van behandelen
  FOREIGN KEY (afspraak_id) REFERENCES afspraak(id),
  FOREIGN KEY (tarief_code) REFERENCES tarief(code)
);

-- #383 Facturenpagina, #428 Betalen, #446 Genereren, #473 Mailen, #500 Opvolgen
CREATE TABLE factuur (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nummer        VARCHAR(12) NOT NULL UNIQUE,            -- bv. F2026-0001
  afspraak_id   INT NOT NULL UNIQUE,                    -- één factuur per afspraak
  patient_id    INT NOT NULL,
  datum         DATE NOT NULL,
  totaal        DECIMAL(10,2) NOT NULL,
  status        ENUM('open','betaald') NOT NULL DEFAULT 'open',
  betaald_op    DATETIME NULL,
  gemaild_op    DATETIME NULL,
  FOREIGN KEY (afspraak_id) REFERENCES afspraak(id),
  FOREIGN KEY (patient_id)  REFERENCES gebruiker(id)
);
CREATE TABLE factuurregel (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  factuur_id    INT NOT NULL,
  omschrijving  VARCHAR(80) NOT NULL,
  bedrag        DECIMAL(8,2) NOT NULL,
  FOREIGN KEY (factuur_id) REFERENCES factuur(id) ON DELETE CASCADE
);
CREATE TABLE betalingsherinnering (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  factuur_id    INT NOT NULL,
  datum         DATE NOT NULL,
  UNIQUE KEY uq_een_per_dag (factuur_id, datum),        -- #500 "vandaag al een herinnering verstuurd"
  FOREIGN KEY (factuur_id) REFERENCES factuur(id)
);

-- #509 Dossier, #527 Behandelplan
CREATE TABLE dossier_notitie (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  patient_id   INT NOT NULL,
  tandarts_id  INT NOT NULL,
  tijdstip     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  tekst        TEXT NOT NULL,
  FOREIGN KEY (patient_id)  REFERENCES gebruiker(id),
  FOREIGN KEY (tandarts_id) REFERENCES gebruiker(id)
);
CREATE TABLE behandelplan (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  patient_id   INT NOT NULL,
  tandarts_id  INT NOT NULL,
  titel        VARCHAR(120) NOT NULL,
  aangemaakt_op DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id)  REFERENCES gebruiker(id),
  FOREIGN KEY (tandarts_id) REFERENCES gebruiker(id)
);
CREATE TABLE behandelplan_stap (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  behandelplan_id  INT NOT NULL,
  volgorde         TINYINT NOT NULL,
  omschrijving     VARCHAR(200) NOT NULL,
  FOREIGN KEY (behandelplan_id) REFERENCES behandelplan(id) ON DELETE CASCADE
);

-- #401 Feedback, #347 Scores
CREATE TABLE feedback (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  afspraak_id  INT NOT NULL UNIQUE,                     -- één keer feedback per afspraak
  score        TINYINT NOT NULL CHECK (score BETWEEN 1 AND 5),
  opmerking    TEXT NULL,
  gegeven_op   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (afspraak_id) REFERENCES afspraak(id)
);

-- #536 Tips en nieuws, #554 Nieuwe behandelingen melden
CREATE TABLE nieuwsbericht (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  tandarts_id  INT NOT NULL,
  titel        VARCHAR(120) NOT NULL,
  tekst        TEXT NOT NULL,
  geplaatst_op DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tandarts_id) REFERENCES gebruiker(id)
);
CREATE TABLE melding (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  patient_id   INT NOT NULL,
  tandarts_id  INT NOT NULL,
  titel        VARCHAR(120) NOT NULL,
  tekst        TEXT NULL,
  aangemaakt_op DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  gelezen      TINYINT(1) NOT NULL DEFAULT 0,
  FOREIGN KEY (patient_id)  REFERENCES gebruiker(id) ON DELETE CASCADE,
  FOREIGN KEY (tandarts_id) REFERENCES gebruiker(id)
);

-- #245, #336 Toegangslog (AVG): alleen INSERT, nooit UPDATE of DELETE
CREATE TABLE toegangslog (
  id            BIGINT AUTO_INCREMENT PRIMARY KEY,
  gebruiker_id  INT NULL,
  patient_id    INT NULL,
  type          ENUM('ingelogd','bekeken','gewijzigd','geweigerd','verwijderd') NOT NULL,
  actie         VARCHAR(255) NOT NULL,
  tijdstip      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_log_tijd (tijdstip),
  INDEX idx_log_gebruiker (gebruiker_id)
);
DELIMITER $$
CREATE TRIGGER toegangslog_geen_update BEFORE UPDATE ON toegangslog FOR EACH ROW
  SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'De toegangslog kan niet worden gewijzigd.'$$
CREATE TRIGGER toegangslog_geen_delete BEFORE DELETE ON toegangslog FOR EACH ROW
  SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'De toegangslog kan niet worden verwijderd.'$$
DELIMITER ;

-- #314 Dashboard: cijfers voor de praktijkmanager in één query
CREATE VIEW v_dashboard AS
SELECT
  (SELECT COUNT(*) FROM afspraak WHERE datum = CURDATE() AND status <> 'geannuleerd')   AS afspraken_vandaag,
  (SELECT COUNT(*) FROM gebruiker WHERE rol = 'patient' AND verwijderd_op IS NULL)      AS aantal_patienten,
  (SELECT COUNT(*) FROM factuur WHERE status = 'open')                                  AS openstaande_facturen,
  (SELECT COALESCE(SUM(totaal), 0) FROM factuur WHERE status = 'open')                  AS openstaand_bedrag;

-- #347 Behandelingen en scores: gemiddelde feedbackscore per tandarts, hoogste eerst
CREATE VIEW v_feedback_per_tandarts AS
SELECT
  t.id                                  AS tandarts_id,
  CONCAT(t.voornaam, ' ', t.achternaam) AS tandarts,
  COUNT(f.id)                           AS aantal_scores,
  ROUND(AVG(f.score), 1)                AS gemiddelde_score
FROM gebruiker t
LEFT JOIN afspraak a ON a.tandarts_id = t.id
LEFT JOIN feedback f ON f.afspraak_id = a.id
WHERE t.rol = 'tandarts'
GROUP BY t.id, t.voornaam, t.achternaam
ORDER BY gemiddelde_score DESC;

-- Vaste gegevens
INSERT INTO privacyverklaring VALUES ('v1.2', '2026-09-01');
INSERT INTO tarief VALUES
  ('C11','Controle',29.50), ('M03','Gebitsreiniging, 5 min',15.60), ('X10','Röntgenfoto',18.40),
  ('A10','Verdoving',16.50), ('V71','Vulling één vlak',57.00), ('V72','Vulling twee vlakken',79.20),
  ('E13','Wortelkanaalbehandeling',170.00);
