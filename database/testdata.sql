-- SmilePro – testdata (dezelfde demo-gebruikers als in de website)
-- Wachtwoord voor alle accounts: Welkom123!  (hash gemaakt met PHP password_hash, PASSWORD_DEFAULT)
USE smilepro;

SET @pw = '$2y$10$Ha94jw7ngkXd7tH91ADIUuRae7cyW6RGr0OrmbomYDfGf94i5fgRe';

INSERT INTO gebruiker (id, rol, voornaam, achternaam, email, wachtwoord_hash, geboortedatum, telefoon, adres, postcode, woonplaats, medisch, berichten_toestemming) VALUES
 (1,'manager','Mila','Jansen','manager@smilepro.nl',@pw,NULL,NULL,NULL,NULL,NULL,NULL,0),
 (2,'assistent','Sara','Bakker','assistent@smilepro.nl',@pw,NULL,NULL,NULL,NULL,NULL,NULL,0),
 (3,'tandarts','Tom','de Groot','tandarts@smilepro.nl',@pw,NULL,NULL,NULL,NULL,NULL,NULL,0),
 (4,'tandarts','Lisa','Visser','lisa@smilepro.nl',@pw,NULL,NULL,NULL,NULL,NULL,NULL,0),
 (5,'patient','Emma','de Boer','patient@smilepro.nl',@pw,'1994-03-12','06-12345678','Lijnbaan 12','3012 EL','Rotterdam','Allergisch voor penicilline.',1),
 (6,'patient','Noah','Smit','noah@smilepro.nl',@pw,'1988-11-02','06-87654321','Coolsingel 40','3011 AD','Rotterdam',NULL,0),
 (7,'patient','Henk','de Vries',NULL,NULL,'1951-06-23','010-1234567','Kade 3','3024 EA','Rotterdam','Gebruikt bloedverdunners.',0),
 (8,'patient','E.','de Boer',NULL,NULL,'1994-03-12','06-12345678','Lijnbaan 12','3012 EL','Rotterdam',NULL,0),
 (9,'patient','Sanne','Mulder','sanne@smilepro.nl',@pw,'2001-09-30','06-11223344','Nieuwe Binnenweg 101','3014 GH','Rotterdam',NULL,1);

INSERT INTO toestemming (gebruiker_id, versie, gegeven_op) VALUES (5,'v1.2','2026-09-02 10:00'), (6,'v1.2','2026-09-05 14:12'), (9,'v1.2','2026-09-10 09:30');

INSERT INTO beschikbaarheid (tandarts_id, dag, begintijd, eindtijd) VALUES
 (3,1,'09:00','12:00'),(3,1,'13:00','17:00'),(3,2,'09:00','12:00'),(3,2,'13:00','17:00'),(3,3,'09:00','12:00'),(3,3,'13:00','17:00'),
 (3,4,'09:00','12:00'),(3,4,'13:00','17:00'),(3,5,'09:00','12:00'),(3,5,'13:00','17:00'),
 (4,1,'08:30','12:30'),(4,3,'08:30','12:30'),(4,5,'08:30','12:30');

-- Afspraken relatief aan vandaag
INSERT INTO afspraak (id, patient_id, tandarts_id, soort, datum, tijd, status) VALUES
 (1,5,3,'Controle',        CURDATE() + INTERVAL 5 DAY,  '10:00','aangevraagd'),
 (2,5,3,'Gebitsreiniging', CURDATE(),                   '14:00','bevestigd'),
 (3,6,4,'Controle',        CURDATE() + INTERVAL 2 DAY,  '09:00','aangevraagd'),
 (4,7,3,'Vulling',         CURDATE() + INTERVAL 3 DAY,  '11:00','aangevraagd'),
 (5,5,3,'Vulling',         CURDATE() - INTERVAL 7 DAY,  '09:30','afgerond'),
 (6,6,4,'Controle',        CURDATE() - INTERVAL 5 DAY,  '10:00','afgerond'),
 (7,5,3,'Controle',        CURDATE() - INTERVAL 30 DAY, '11:00','afgerond'),
 (8,5,3,'Gebitsreiniging', CURDATE() - INTERVAL 14 DAY, '15:00','afgerond'),
 (9,6,4,'Controle',        CURDATE() - INTERVAL 40 DAY, '09:00','afgerond'),
 (10,6,3,'Controle',       CURDATE() + INTERVAL 6 DAY,  '15:00','bevestigd'),
 (12,7,4,'Controle',       CURDATE() + INTERVAL 1 DAY,  '09:00','bevestigd'),
 (13,6,3,'Controle',       CURDATE() + INTERVAL 1 DAY,  '10:00','geannuleerd'),
 (14,9,3,'Controle',       CURDATE() - INTERVAL 60 DAY, '13:30','afgerond');

INSERT INTO behandeling (afspraak_id, tarief_code, prijs) VALUES
 (6,'C11',29.50),(6,'X10',18.40),(7,'C11',29.50),(7,'V71',57.00),(8,'M03',15.60),(8,'M03',15.60),(9,'C11',29.50),
 (14,'C11',29.50),(14,'X10',18.40),(14,'A10',16.50),(14,'V71',57.00);

INSERT INTO factuur (id, nummer, afspraak_id, patient_id, datum, totaal, status) VALUES
 (1,'F2026-0001',7,5, CURDATE() - INTERVAL 29 DAY, 86.50,'betaald'),
 (2,'F2026-0002',8,5, CURDATE() - INTERVAL 13 DAY, 31.20,'open'),
 (3,'F2026-0003',9,6, CURDATE() - INTERVAL 39 DAY, 29.50,'open'),
 (4,'F2026-0004',14,9,CURDATE() - INTERVAL 59 DAY,121.40,'betaald');
INSERT INTO factuurregel (factuur_id, omschrijving, bedrag) VALUES
 (1,'Controle (C11)',29.50),(1,'Vulling één vlak (V71)',57.00),(2,'Gebitsreiniging, 5 min (M03)',15.60),(2,'Gebitsreiniging, 5 min (M03)',15.60),
 (3,'Controle (C11)',29.50),(4,'Controle (C11)',29.50),(4,'Röntgenfoto (X10)',18.40),(4,'Verdoving (A10)',16.50),(4,'Vulling één vlak (V71)',57.00);

INSERT INTO dossier_notitie (patient_id, tandarts_id, tijdstip, tekst) VALUES
 (5,3,NOW() - INTERVAL 30 DAY,'Cariës 36 distaal, vulling één vlak geplaatst. Controle over 6 maanden.'),
 (5,3,NOW() - INTERVAL 14 DAY,'Gebitsreiniging, lichte tandsteenvorming onderfront. Poetsinstructie gegeven.'),
 (6,4,NOW() - INTERVAL 5 DAY,'Controle, bitewings gemaakt. Geen bijzonderheden.');

INSERT INTO behandelplan (id, patient_id, tandarts_id, titel) VALUES (1,5,3,'Herstel onderkaak rechts');
INSERT INTO behandelplan_stap (behandelplan_id, volgorde, omschrijving) VALUES (1,1,'Vulling 46 (twee vlakken)'),(1,2,'Röntgenfoto ter controle'),(1,3,'Controle na 6 maanden');

INSERT INTO feedback (afspraak_id, score, opmerking) VALUES (7,4,'Vriendelijk en duidelijk uitgelegd.'), (14,5,NULL);

INSERT INTO nieuwsbericht (tandarts_id, titel, tekst, geplaatst_op) VALUES
 (3,'Poetsen na het ontbijt of ervoor?','Na zure dranken zoals sinaasappelsap kun je beter 30 minuten wachten met poetsen. Poets daarom het liefst vóór het ontbijt.', NOW() - INTERVAL 3 DAY),
 (4,'Praktijk gesloten op 2e kerstdag','Bij spoed kun je de dienstdoende tandarts bellen via ons algemene nummer.', NOW() - INTERVAL 20 DAY);
