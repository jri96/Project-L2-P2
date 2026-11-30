DROP DATABASE IF EXISTS smilepro;
CREATE DATABASE smilepro;
USE smilepro;

CREATE TABLE gebruikers (
    id            INT          NOT NULL AUTO_INCREMENT,
    naam          VARCHAR(100) NOT NULL,
    email         VARCHAR(150) NOT NULL,
    wachtwoord    VARCHAR(255) NOT NULL,
    rol           ENUM('patient', 'assistent', 'tandarts', 'praktijkmanager') NOT NULL,
    aangemaakt_op DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_gebruikers PRIMARY KEY (id),
    CONSTRAINT uq_gebruikers_email UNIQUE (email)
);

CREATE TABLE toegangslog (
    id           INT          NOT NULL AUTO_INCREMENT,
    gebruiker_id INT          NULL,
    actie        VARCHAR(50)  NOT NULL,
    omschrijving VARCHAR(255) NULL,
    tijdstip     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_toegangslog PRIMARY KEY (id),
    CONSTRAINT fk_toegangslog_gebruikers FOREIGN KEY (gebruiker_id) REFERENCES gebruikers (id)
);

-- testgebruikers, wachtwoord is overal: Welkom123!
INSERT INTO gebruikers (naam, email, wachtwoord, rol) VALUES
('Joeri Splinter', 'praktijkmanager@smilepro.nl', '$2y$10$viwKAFOsMfu5Ch.O5f2zh.I6LZwxhTXJyTt9OWJhS5gjg2K0pEizO', 'praktijkmanager'),
('Andrej Guzvic', 'assistent@smilepro.nl', '$2y$10$vjV6p1RRGgcfrfWb9P2Wi.NLIo4hx9KDAcp5qAtXSFM8dJmVf4S.m', 'assistent'),
('Finnian van Beek', 'tandarts@smilepro.nl', '$2y$10$urbg0n3Q6olVBtS1cYhUZOhxaoEorXKVCx6.Eu572VHLWqHSk.1oe', 'tandarts'),
('Arda Ozkaya', 'patient@smilepro.nl', '$2y$10$m8rBQr3xR0YCu3WvQkcT2ehATL7Z9r5bP0/fLRAdi5kXCHGpSV05u', 'patient');

CREATE TABLE patienten (
    id            INT          NOT NULL AUTO_INCREMENT,
    gebruiker_id  INT          NULL,
    voornaam      VARCHAR(50)  NOT NULL,
    achternaam    VARCHAR(50)  NOT NULL,
    geboortedatum DATE         NOT NULL,
    email         VARCHAR(150) NULL,
    telefoon      VARCHAR(20)  NULL,
    CONSTRAINT pk_patienten PRIMARY KEY (id),
    CONSTRAINT fk_patienten_gebruikers FOREIGN KEY (gebruiker_id) REFERENCES gebruikers (id)
);

CREATE TABLE afspraken (
    id           INT          NOT NULL AUTO_INCREMENT,
    patient_id   INT          NOT NULL,
    tandarts_id  INT          NOT NULL,
    datum        DATE         NOT NULL,
    tijd         TIME         NOT NULL,
    behandeling  VARCHAR(100) NOT NULL,
    status       ENUM('gepland', 'voltooid', 'geannuleerd') NOT NULL DEFAULT 'gepland',
    CONSTRAINT pk_afspraken PRIMARY KEY (id),
    CONSTRAINT fk_afspraken_patienten FOREIGN KEY (patient_id) REFERENCES patienten (id),
    CONSTRAINT fk_afspraken_tandarts FOREIGN KEY (tandarts_id) REFERENCES gebruikers (id)
);

CREATE TABLE facturen (
    id             INT           NOT NULL AUTO_INCREMENT,
    patient_id     INT           NOT NULL,
    afspraak_id    INT           NULL,
    bedrag         DECIMAL(8,2)  NOT NULL,
    factuurdatum   DATE          NOT NULL,
    status         ENUM('open', 'betaald') NOT NULL DEFAULT 'open',
    CONSTRAINT pk_facturen PRIMARY KEY (id),
    CONSTRAINT fk_facturen_patienten FOREIGN KEY (patient_id) REFERENCES patienten (id),
    CONSTRAINT fk_facturen_afspraken FOREIGN KEY (afspraak_id) REFERENCES afspraken (id)
);

-- testgegevens
INSERT INTO patienten (gebruiker_id, voornaam, achternaam, geboortedatum, email, telefoon) VALUES
(4, 'Arda', 'Ozkaya', '2006-03-14', 'patient@smilepro.nl', '0612345678'),
(NULL, 'Noor', 'Bakker', '1998-04-17', 'noor.bakker@mail.nl', '0623456789'),
(NULL, 'Sam', 'Jansen', '2001-09-23', 'sam.jansen@mail.nl', '0634567890');

INSERT INTO afspraken (patient_id, tandarts_id, datum, tijd, behandeling, status) VALUES
(1, 3, CURDATE(), '09:00', 'Controle', 'gepland'),
(2, 3, CURDATE(), '10:30', 'Gaatje vullen', 'gepland'),
(3, 3, CURDATE() - INTERVAL 7 DAY, '14:00', 'Gebitsreiniging', 'voltooid');

INSERT INTO facturen (patient_id, afspraak_id, bedrag, factuurdatum, status) VALUES
(3, 3, 85.50, CURDATE() - INTERVAL 7 DAY, 'open'),
(2, NULL, 120.00, CURDATE() - INTERVAL 30 DAY, 'betaald');
