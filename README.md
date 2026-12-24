# EventHub

Node.js backend kursunun dərs layihəsi — tədbir və bilet platforması. Hər dərs bu repo-nu bir addım irəli aparır.

Stack: Node.js 24 · Express 5 · TypeScript 7 (`tsc`, `tsx`) · PostgreSQL 18 (Docker Compose) · `pg` · Prisma 7 · Postman.

Dərs 13-dən bütün server kodu TypeScript-dədir (`src/**/*.ts`).

## Qatlar (Dərs 14)

Request yuxarıdan aşağı keçir, hər qat yalnız özündən aşağıdakını çağırır:

| Qat | Fayl | İşi |
|---|---|---|
| routes | `src/routes/eventsRouter.ts` | URL + method → middleware və controller |
| controllers | `src/controllers/eventsController.ts` | HTTP: `req`-dən oxuyur, status və JSON qaytarır |
| services | `src/services/eventsService.ts` | Qaydalar: default `status` və `categories` |
| repositories | `src/repositories/eventsRepository.ts` | Yalnız baza (Prisma Client, Dərs 19) |

Təşkilatçılar üçün eyni dörd qat: `organizersRouter.ts` → `organizersController.ts` → `organizersService.ts` → `organizersRepository.ts` (Dərs 17).

Tapılmayan tədbir — repository `null` qaytarır, controller onu 404-ə çevirir.

`req.user` hələlik saxtadır: `x-user-id` header-indən (`src/middleware/fakeUser.ts`), tipi `src/types/express.d.ts`-dədir. `GET /me` header ilə `{"id":3}`, header-siz 401 qaytarır. Dərs 22-də JWT gələcək.

## Cədvəllər (Dərs 15, 17)

| Cədvəl | Nə saxlayır |
|---|---|
| `users` | `id`, `name`, `email` (UNIQUE), `role`: `ATTENDEE` · `ORGANIZER` · `ADMIN` |
| `events` | ... `organizer_id` → `users(id)` — **1:N**, bir təşkilatçının çox tədbiri |
| `categories` | `id`, `name` (UNIQUE) |
| `event_categories` | `event_id`, `category_id` — **M:N**, junction table; PK — iki sütun birlikdə |
| `orders` | `user_id`, `event_id`, `quantity`, `total_price`, `created_at` |

- Olmayan user-ə tədbir yazmaq və tədbiri olan user-i silmək olmur — FK qoruyur. Sifarişi olan tədbir də silinmir (Dərs 29). Tədbir silinəndə `event_categories`-dəki cütləri də silinir (`onDelete: Cascade`, Dərs 20)
- Cədvəlləri Dərs 18-dən Prisma migration-ları yaradır (`prisma/migrations/`), `db/schema.sql` yoxdur. `db/seed.sql` yalnız data yazır
- Query-lər: `db/joins.sql` (Dərs 15), `db/reports.sql` (Dərs 17) — `npm run db:psql`-ə köçürüb işlət
- API-də tədbirin `organizerId`-si var; POST-da məcburidir (Dərs 22-də token-dən gələcək)
- `events.category` sütunu Dərs 20-də silinib. Kateqoriyalar yalnız `event_categories`-dədir

## Prisma (Dərs 18)

Bazanın forması bir yerdədir — `prisma/schema.prisma`. Oradan iki şey çıxır:

| Əmr | Nə edir | Nəticə |
|---|---|---|
| `npx prisma migrate dev --name <ad>` | schema ilə bazanı müqayisə edir, fərqi SQL kimi yazır və tətbiq edir | `prisma/migrations/<vaxt>_<ad>/migration.sql` + baza |
| `npx prisma generate` | schema-dan TypeScript client yaradır | `src/generated/prisma/` (Git-ə getmir) |

- **Prisma 7-də `migrate dev` client-i yeniləmir.** Ona görə `npm run db:migrate` ikisini birlikdə edir: `prisma migrate dev && prisma generate` (migration-ın adını soruşur)
- `npm run db:reset` — `prisma migrate reset --force && prisma db seed`: bazanı silir, bütün migration-ları təzədən tətbiq edir, `db/seed.sql`-i yazır
- Modellər PascalCase, sahələr camelCase-dir; bazadakı adlar `@map` / `@@map` ilə qalıb — `db/*.sql` və `pg` ilə yazılmış SQL dəyişməyib
- `role` və `status` — Postgres enum (`Role`, `EventStatus`). `quantity > 0` CHECK-i Prisma schema-sında yazılmır, hazırda bazada yoxdur
- Client: `src/lib/prisma.ts` (`PrismaPg` adapter). Sınaq: `npx tsx --env-file=.env scripts/prisma-check.ts`
- Versiya həmişə açıq: `prisma@7`, `@prisma/client@7` — versiyasız `prisma` 8 RC gətirir. `npm audit fix --force` işlətməyin: Prisma-nı 6-ya endirir

## Prisma Client ilə CRUD (Dərs 19)

`eventsRepository.ts` artıq SQL yazmır. Hər function-un qarşılığı:

| Function | Əvvəl (pg) | İndi (Prisma) | Tapılmasa |
|---|---|---|---|
| `findAll` | `SELECT ... WHERE ...` | `findMany({ where, include, orderBy })` | `[]` |
| `findById` | `SELECT ... JOIN ... WHERE e.id = $1` | `findUnique({ where, include })` | `null` |
| `insert` | `INSERT ... RETURNING` | `create({ data })`, təşkilatçı — `connect` | — |
| `update` | `UPDATE ... RETURNING` | `updateManyAndReturn({ where, data })` | `[]` → `null` |
| `remove` | `DELETE` | `deleteMany({ where })` | `count: 0` → `false` |

- **`update()` və `delete()` olmayan id-də exception atır** (`P2025`) — API 500 verərdi. `...Many` variantları atmır, ona görə 404 yerində qalır
- **`updateMany...` / `deleteMany`-də `where`-i unutma:** `where` olmasa, bütün sətirlər dəyişir
- **`undefined` — «toxunma»:** `where`-də şərt yoxdur, `data`-da sahə dəyişmir. `null` isə bazaya NULL yazır
- Prisma-nın obyekti API-nin forması deyil: `price` — `Decimal`, `startsAt` — `Date`. Çevirmə `toEvent`-dədir
- `organizersRepository.ts` (hesabat) `pg` ilə qalır — Dərs 32

## Relation query-ləri (Dərs 20)

`GET /events` və `GET /events/:id` təşkilatçı və kateqoriyalarla qayıdır, POST kateqoriyaları da yazır:

```json
{ "id": 5, "title": "Ganja Jazz Festival", "organizer": { "id": 3, "name": "Ganja Music Club" }, "categories": ["music", "food"] }
```

- Tədbirlə birlikdə nə gəldiyi bir yerdədir — `eventsRepository.ts`-dəki `WITH_RELATIONS`
- **`include: { organizer: true }` user-in bütün sütunlarını gətirir** (email, role ...), tsc susur. Relation-da həmişə `select` ilə yalnız lazım olanı yaz
- **`satisfies Prisma.EventInclude`** səhv sahə adını tutur. TypeScript 6 və 7 Prisma çağırışının içindəki naməlum sahəni özü tutmur, sorğu işə düşəndə xəta verir
- `?category=food` → `categories: { some: { category: { name } } }`. Filtr yoxdursa, bütün şərt `undefined` olmalıdır: `some: { category: { name: undefined } }` kateqoriyasız tədbirləri siyahıdan atır
- POST: `categories: { create: [{ category: { connect: { name } } }] }` — cüt yaranır, kateqoriya artıq var. Hamısı bir transaction-dadır
- `PATCH` kateqoriyaları dəyişmir: `categories` göndərilsə, 400

## Hesabat (Dərs 17)

`GET /organizers/:id/stats` — təşkilatçının tədbir, sifariş, bilet sayı və gəliri:

```json
{ "organizer": { "id": 2, "name": "Baku Dev Community" }, "eventCount": 3, "orderCount": 4, "ticketsSold": 6, "revenue": 15 }
```

JOIN sətirləri çoxaldır: iki sifarişi olan tədbir nəticədə iki sətirdir. Ona görə tədbirlər `COUNT(DISTINCT e.id)` ilə sayılır.

## Tipli SQL (Dərs 16)

`pool.query<T>()`-dakı `T` type assertion-dur: tsc ona inanır, pg isə sətri olduğu kimi qaytarır və heç nəyi yoxlamır.
Dərs 19-dan bu yol yalnız `organizersRepository.ts`-də qalır: `OrganizerStatsRow` — DB-dəki kimi (`event_count`, string), `toOrganizerStats(row)` — API-nin forması.

`GET /events/:id` və `GET /events` təşkilatçını da qaytarır: `"organizer": { "id": 2, "name": "Baku Dev Community" }`.

## Hər dərsin əvvəlində

Hər dərsin iki branch-ı var:

- `ders-NN-start` — dərsin başlanğıcı (starter)
- `ders-NN-end` — dərsin sonu

Dərsə başlamazdan əvvəl öz işinizi commit edin, sonra yeni dərsin başlanğıcından ayrıca branch açın:

```bash
git fetch origin
git switch -c ders-20 origin/ders-20-start
git clean -fdx prisma/migrations   # köhnə branch-dan qalan migration qovluqlarını silir
npm install
npx prisma generate   # Dərs 18-dən: client Git-də yoxdur
npm run db:reset      # migration-lar + seed
```

`git clean` sətri niyə var: sinifdə hər kəsin yaratdığı migration-ın vaxtı fərqlidir. Branch dəyişəndə köhnə qovluq yerində qala bilər, onda `db:reset` `P3015` və ya `P3018` verir. Bu əmr commit olunmamış migration-ları silir — ona görə yalnız commit-dən və `git switch`-dən sonra işlədin.

Köhnə işiniz öz branch-ında qalır, toqquşma olmur. İki dərs arasında nə dəyişdiyini görmək üçün:

```bash
git diff origin/ders-19-end origin/ders-20-end
```

## Həllər harada?

Ayrıca `solutions` qovluğu yoxdur — həll Git tarixçəsinin özüdür. Hər tapşırıq bir commit-dir,
məsələn «Dərs 20 · Tapşırıq 1: ?category= filtri — some».

- **Brauzerdə:** GitHub-da **Commits** → tapşırığın commit-i → yaşıl sətirlər əlavə olunan, qırmızılar silinən koddur
- **Bütün dərsin fərqi:** `git diff origin/ders-20-start origin/ders-20-end`
- **Bir faylı həlldən götürmək:** `git checkout origin/ders-20-end -- src/repositories/eventsRepository.ts`

Tapşırıq commit-ləri və `ders-NN-end` dərsdən sonra əlavə olunur. `ders-NN-start` və `ders-NN-end` branch-larında kod yazmayın — öz branch-ınızı açın.

## İşə salmaq

```bash
docker compose up -d --wait   # Postgres
cp .env.example .env          # Dərs 9-dan
npm run db:reset              # Prisma migration-ları + seed data
npx prisma generate           # Dərs 18: src/generated/prisma — Git-də yoxdur, hər clone-dan sonra
npm run dev                   # tsx watch: dəyişəndə restart, tip yoxlamır
```

Production kimi (Dərs 13-dən):

```bash
npm run build && npm start    # tsc → dist/*.js, sonra node dist/app.js
```

`dist/` Git-ə getmir — hər `npm run build` onu yenidən yaradır.

Yoxlama və skriptlər — server işləyərkən ikinci terminalda:

```bash
npm run typecheck             # tsc --noEmit: src və scripts; susursa — səhv yoxdur
node check-crud.mjs           # Dərs 9: CRUD yoxlaması, 6 PASS
npm run report                # tsx scripts/report.ts: API-dən hesabat
npx tsx scripts/create-event.ts   # Dərs 11: API-yə tipli POST
npx tsx scripts/publish.ts        # Dərs 11: #7 DRAFT → PUBLISHED (PATCH)
npx tsx scripts/publish.ts 99     # Dərs 12: id terminaldan; tapılmasa — «not found»
npx tsx scripts/create-draft.ts   # Dərs 12: DRAFT tədbir yaradır
npx tsx --env-file=.env scripts/prisma-check.ts   # Dərs 18: Prisma Client ilə oxumaq
```

Postman: Import → `postman/eventhub.postman_collection.json` → Replace.

`.env` Git-ə getmir — hər kəs `.env.example`-dən öz `.env`-ini yaradır.
