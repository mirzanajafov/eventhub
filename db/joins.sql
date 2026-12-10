-- Dərs 15 — JOIN query-ləri. VS Code-da yazırıq, psql-ə köçürüb işlədirik (npm run db:psql).

-- 1. Tədbirlər təşkilatçının adı ilə
SELECT e.id, e.title, u.name AS organizer
FROM events e
INNER JOIN users u ON u.id = e.organizer_id
ORDER BY e.id;

-- Tapşırıq 1a. Baku-dakı tədbirlər təşkilatçının adı ilə
SELECT e.id, e.title, e.city, u.name AS organizer
FROM events e
INNER JOIN users u ON u.id = e.organizer_id
WHERE e.city = 'Baku'
ORDER BY e.id;

-- Tapşırıq 1b. Tukazban-ın tədbirləri
SELECT e.id, e.title, e.starts_at
FROM events e
INNER JOIN users u ON u.id = e.organizer_id
WHERE u.name = 'Tukazban'
ORDER BY e.starts_at;

-- Bonus. DRAFT tədbirlər — təşkilatçının email-i ilə
SELECT e.id, e.title, u.name AS organizer, u.email
FROM events e
INNER JOIN users u ON u.id = e.organizer_id
WHERE e.status = 'DRAFT'
ORDER BY e.id;
