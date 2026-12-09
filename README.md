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

Tapılmayan tədbir — repository `null` qaytarır, controller onu 404-ə çevirir.

`req.user` hələlik saxtadır: `x-user-id` header-indən (`src/middleware/fakeUser.ts`), tipi `src/types/express.d.ts`-dədir. `GET /me` header ilə `{"id":3}`, header-siz 401 qaytarır. Dərs 22-də JWT gələcək.

## Hər dərsin əvvəlində

Hər dərsin iki branch-ı var:

- `ders-NN-start` — dərsin başlanğıcı (starter)
- `ders-NN-end` — dərsin sonu

Dərsə başlamazdan əvvəl öz işinizi commit edin, sonra yeni dərsin başlanğıcından ayrıca branch açın:

```bash
git fetch origin
git switch -c ders-14 origin/ders-14-start
npm install
```

Köhnə işiniz öz branch-ında qalır, toqquşma olmur. İki dərs arasında nə dəyişdiyini görmək üçün:

```bash
git diff origin/ders-13-end origin/ders-14-end
```

## Həllər harada?

Ayrıca `solutions` qovluğu yoxdur — həll Git tarixçəsinin özüdür. Hər tapşırıq bir commit-dir,
məsələn «Dərs 14 · Tapşırıq 1: createEvent və deleteEvent — qatlarda».

- **Brauzerdə:** GitHub-da **Commits** → tapşırığın commit-i → yaşıl sətirlər əlavə olunan, qırmızılar silinən koddur
- **Bütün dərsin fərqi:** `git diff origin/ders-14-start origin/ders-14-end`
- **Bir faylı həlldən götürmək:** `git checkout origin/ders-14-end -- src/services/eventsService.ts`

Tapşırıq commit-ləri və `ders-NN-end` dərsdən sonra əlavə olunur. `ders-NN-start` və `ders-NN-end` branch-larında kod yazmayın — öz branch-ınızı açın.

## İşə salmaq

```bash
docker compose up -d --wait   # Postgres
npm run db:reset              # cədvəl + 7 tədbir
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
