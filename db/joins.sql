-- Dərs 15 — JOIN query-ləri. VS Code-da yazırıq, psql-ə köçürüb işlədirik (npm run db:psql).

-- 1. Tədbirlər təşkilatçının adı ilə
SELECT e.id, e.title, u.name AS organizer
FROM events e
INNER JOIN users u ON u.id = e.organizer_id
ORDER BY e.id;
