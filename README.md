# EventHub

Node.js backend kursunun dərs layihəsi — tədbir və bilet platforması. Hər dərs bu repo-nu bir addım irəli aparır.

Stack: Node.js 24 · Express 5 · TypeScript 7 (`tsc`, `tsx`) · PostgreSQL 18 (Docker Compose) · `pg` · Postman.

Dərs 13-dən bütün server kodu TypeScript-dədir (`src/**/*.ts`).

## Qatlar (Dərs 14)

Request yuxarıdan aşağı keçir, hər qat yalnız özündən aşağıdakını çağırır:

| Qat | Fayl | İşi |
|---|---|---|
| routes | `src/routes/eventsRouter.ts` | URL + method → middleware və controller |
| controllers | `src/controllers/eventsController.ts` | HTTP: `req`-dən oxuyur, status və JSON qaytarır |
| services | `src/services/eventsService.ts` | Qaydalar: default `status`, PATCH-in merge-i |
| repositories | `src/repositories/eventsRepository.ts` | Yalnız SQL (`pg`) |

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

- Olmayan user-ə tədbir yazmaq və tədbiri olan user-i silmək olmur — FK qoruyur. Kateqoriyası və ya sifarişi olan tədbir də silinmir (Dərs 29)
- `db/schema.sql`-də sıra: yaratmaq — əvvəl istinad olunan, silmək — əvvəl istinad edən
- Query-lər: `db/joins.sql` (Dərs 15), `db/reports.sql` (Dərs 17) — `npm run db:psql`-ə köçürüb işlət
- API-də tədbirin `organizerId`-si var; POST-da məcburidir (Dərs 22-də token-dən gələcək)
- `events.category` sütunu hələlik qalır, API onu işlədir. Dərs 20-də kateqoriyalar API-yə `event_categories`-dən gələcək

## Hesabat (Dərs 17)

`GET /organizers/:id/stats` — təşkilatçının tədbir, sifariş, bilet sayı və gəliri:

```json
{ "organizer": { "id": 2, "name": "Baku Dev Community" }, "eventCount": 3, "orderCount": 4, "ticketsSold": 6, "revenue": 15 }
```

JOIN sətirləri çoxaldır: iki sifarişi olan tədbir nəticədə iki sətirdir. Ona görə tədbirlər `COUNT(DISTINCT e.id)` ilə sayılır.

## Tipli SQL (Dərs 16)

`pool.query<T>()`-dakı `T` type assertion-dur: tsc ona inanır, pg isə sətri olduğu kimi qaytarır və heç nəyi yoxlamır.
Ona görə repository-də iki forma var:

| Tip | Harada | Sahələr |
|---|---|---|
| `EventRow` | yalnız `eventsRepository.ts` | DB-dəki kimi: `starts_at` (`Date`), `organizer_id` |
| `Event` | API, service, controller | JSON-dakı kimi: `startsAt` (ISO mətn), `organizerId` |

`toEvent(row)` birini o birinə çevirir — snake_case → camelCase yalnız orada olur.
`GET /events/:id` və `GET /events` təşkilatçını da qaytarır (JOIN): `"organizer": { "id": 2, "name": "Baku Dev Community" }`.

## Hər dərsin əvvəlində

Hər dərsin iki branch-ı var:

- `ders-NN-start` — dərsin başlanğıcı (starter)
- `ders-NN-end` — dərsin sonu

Dərsə başlamazdan əvvəl öz işinizi commit edin, sonra yeni dərsin başlanğıcından ayrıca branch açın:

```bash
git fetch origin
git switch -c ders-17 origin/ders-17-start
npm install
```

Köhnə işiniz öz branch-ında qalır, toqquşma olmur. İki dərs arasında nə dəyişdiyini görmək üçün:

```bash
git diff origin/ders-16-end origin/ders-17-end
```

## Həllər harada?

Ayrıca `solutions` qovluğu yoxdur — həll Git tarixçəsinin özüdür. Hər tapşırıq bir commit-dir,
məsələn «Dərs 17 · Tapşırıq 2: GET /organizers/:id/stats — service, controller, router».

- **Brauzerdə:** GitHub-da **Commits** → tapşırığın commit-i → yaşıl sətirlər əlavə olunan, qırmızılar silinən koddur
- **Bütün dərsin fərqi:** `git diff origin/ders-17-start origin/ders-17-end`
- **Bir faylı həlldən götürmək:** `git checkout origin/ders-17-end -- db/reports.sql`

Tapşırıq commit-ləri və `ders-NN-end` dərsdən sonra əlavə olunur. `ders-NN-start` və `ders-NN-end` branch-larında kod yazmayın — öz branch-ınızı açın.

## İşə salmaq

```bash
docker compose up -d --wait   # Postgres
npm run db:reset              # cədvəllər və seed data
cp .env.example .env          # Dərs 9-dan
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
```

Postman: Import → `postman/eventhub.postman_collection.json` → Replace.

`.env` Git-ə getmir — hər kəs `.env.example`-dən öz `.env`-ini yaradır.
