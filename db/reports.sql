-- Dərs 17 — kateqoriya və satış hesabatları. VS Code-da yazırıq, psql-ə köçürüb işlədirik (npm run db:psql).

-- 1. Tədbirlər kateqoriyaları ilə — iki JOIN, yol event_categories-dən keçir
SELECT e.id, e.title, c.name AS category
FROM events e
INNER JOIN event_categories ec ON ec.event_id = e.id
INNER JOIN categories c ON c.id = ec.category_id
ORDER BY e.id, c.name;
