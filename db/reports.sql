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

-- 2. Tədbirlər üzrə satış — sifarişi olmayan tədbir 0 ilə qalır
SELECT e.id, e.title,
       COUNT(o.id) AS order_count,
       COALESCE(SUM(o.quantity), 0) AS tickets_sold,
       COALESCE(SUM(o.total_price), 0) AS revenue
FROM events e
LEFT JOIN orders o ON o.event_id = e.id
GROUP BY e.id, e.title
ORDER BY e.id;

-- 3. Ən azı 3 bilet satılan tədbirlər — HAVING qrupu süzür
SELECT e.id, e.title, SUM(o.quantity) AS tickets_sold
FROM events e
INNER JOIN orders o ON o.event_id = e.id
GROUP BY e.id, e.title
HAVING SUM(o.quantity) >= 3
ORDER BY tickets_sold DESC, e.id;

-- 4. Təşkilatçılar üzrə hesabat — tədbir hər sifariş üçün təkrarlanır, ona görə COUNT(DISTINCT e.id)
SELECT u.id, u.name,
       COUNT(DISTINCT e.id) AS event_count,
       COUNT(o.id) AS order_count,
       COALESCE(SUM(o.quantity), 0) AS tickets_sold,
       COALESCE(SUM(o.total_price), 0) AS revenue
FROM users u
LEFT JOIN events e ON e.organizer_id = u.id
LEFT JOIN orders o ON o.event_id = e.id
WHERE u.role = 'ORGANIZER'
GROUP BY u.id, u.name
ORDER BY u.id;
