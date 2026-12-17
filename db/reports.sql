-- Dərs 17 — kateqoriya və satış hesabatları. VS Code-da yazırıq, psql-ə köçürüb işlədirik (npm run db:psql).

-- 1. Tədbirlər kateqoriyaları ilə — iki JOIN, yol event_categories-dən keçir
SELECT e.id, e.title, c.name AS category
FROM events e
INNER JOIN event_categories ec ON ec.event_id = e.id
INNER JOIN categories c ON c.id = ec.category_id
ORDER BY e.id, c.name;

-- Tapşırıq 1a. food kateqoriyasındakı tədbirlər
SELECT e.id, e.title, e.city
FROM events e
INNER JOIN event_categories ec ON ec.event_id = e.id
INNER JOIN categories c ON c.id = ec.category_id
WHERE c.name = 'food'
ORDER BY e.id;

-- Tapşırıq 1b. Kateqoriyalar tədbir sayı ilə — tədbiri olmayan da görünür
SELECT c.id, c.name, COUNT(ec.event_id) AS event_count
FROM categories c
LEFT JOIN event_categories ec ON ec.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- Bonus. Ganja tədbirləri: kateqoriya və təşkilatçının adı — dörd cədvəl
SELECT e.id, e.title, c.name AS category, u.name AS organizer
FROM events e
INNER JOIN event_categories ec ON ec.event_id = e.id
INNER JOIN categories c ON c.id = ec.category_id
INNER JOIN users u ON u.id = e.organizer_id
WHERE e.city = 'Ganja'
ORDER BY e.id, c.name;
