# EventHub

Node.js backend kursunun dərs layihəsi — tədbir və bilet platforması. Hər dərs bu repo-nu bir addım irəli aparır.

Stack: Node.js 24 · Express 5 · PostgreSQL 18 (Docker Compose) · `pg` · TypeScript 7 (`tsc`, `tsx`) · Postman.

## Hər dərsin əvvəlində

Hər dərsin iki branch-ı var:

- `ders-NN-start` — dərsin başlanğıcı (starter)
- `ders-NN-end` — dərsin sonu

Dərsə başlamazdan əvvəl öz işinizi commit edin, sonra yeni dərsin başlanğıcından ayrıca branch açın:

```bash
git fetch origin
git switch -c ders-11 origin/ders-11-start
npm install
```

Köhnə işiniz öz branch-ında qalır, toqquşma olmur. İki dərs arasında nə dəyişdiyini görmək üçün:

```bash
git diff origin/ders-10-end origin/ders-11-end
```

## Həllər harada?

Ayrıca `solutions` qovluğu yoxdur — həll Git tarixçəsinin özüdür. Hər tapşırıq bir commit-dir,
məsələn «Dərs 11 · Tapşırıq 1: Category union, bonus status formatEvent-də».

- **Brauzerdə:** GitHub-da **Commits** → tapşırığın commit-i → yaşıl sətirlər əlavə olunan, qırmızılar silinən koddur
- **Bütün dərsin fərqi:** `git diff origin/ders-11-start origin/ders-11-end`
- **Bir faylı həlldən götürmək:** `git checkout origin/ders-11-end -- scripts/report.ts`

Tapşırıq commit-ləri və `ders-NN-end` dərsdən sonra əlavə olunur. `ders-NN-start` və `ders-NN-end` branch-larında kod yazmayın — öz branch-ınızı açın.

## İşə salmaq

```bash
docker compose up -d --wait   # Postgres
npm run db:reset              # cədvəl + 7 tədbir
cp .env.example .env          # Dərs 9-dan
npm run dev
```

TypeScript (Dərs 10-dan) — server işləyərkən ikinci terminalda:

```bash
npm run typecheck             # tsc --noEmit: tipləri yoxlayır, susursa — səhv yoxdur
npm run report                # tsx scripts/report.ts: API-dən hesabat
npx tsx scripts/create-event.ts   # Dərs 11: API-yə tipli POST
npx tsx scripts/publish.ts        # Dərs 11: DRAFT → PUBLISHED (PATCH)
```

Postman: Import → `postman/eventhub.postman_collection.json` → Replace.

`.env` Git-ə getmir — hər kəs `.env.example`-dən öz `.env`-ini yaradır.
