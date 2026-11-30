# QA — ProductCatalogApi

## Phase 1 — Repository restructure (2026-11-17)

| ID | Case | Expected | Result | Evidence |
|---|---|---|---|---|
| QA-01 | Angular client builds from new path `src/product-catalog-client` | `npm run build` succeeds | See phase 1 verification in [evidence](../evidence/README.md) | evidence/README.md |
| QA-02 | API builds from new path | `dotnet run` from `src/ProductCatalogApi` succeeds | Pass (2026-11-17, started by start-dev.bat, data loaded in client) | — |
| QA-03 | `scripts\start-dev.bat` opens two windows and both apps start | API on 5233, client on 4200 | Pass (2026-11-17, 6 products + 3 categories shown, no console errors) | — |
| QA-04 | `.bat` files have CRLF endings | `file *.bat` shows CRLF | Pass | evidence/README.md |
| QA-05 | No secrets in tracked files | connection string empty in `appsettings.json` | Pass | — |

## Client — lighter page background (2026-11-17, branch `feature/client-lighter-background`)

| ID | Case | Expected | Result | Evidence |
|---|---|---|---|---|
| QA-06 | Page background gradient is lighter; title and cards still readable | Lighter purple/blue gradient, white title readable | Pass — verified in Chrome at http://localhost:4200 | evidence/20261117-QA-06-lighter-background.jpg |

## Client — sort by stock + low-stock alert (2026-11-22, branch `feature/client-stock-sort-low-alert`)

| ID | Case | Expected | Result | Evidence |
|---|---|---|---|---|
| QA-07 | Product list is sorted by stock, lowest first | Rows ordered 40, 60, 65, 66, 77, 97, 206 with the current data | Pass — verified in Chrome at http://localhost:4200 | — |
| QA-08 | Products with stock below 20 are highlighted | Red row, red stock number, "مخزون منخفض" badge, alert line with the count | Pass — no real product is below 20, so two stock values were changed in the browser only (nothing saved) to preview: 2 rows red, alert "2 منتج" | evidence/20261122-QA-07-low-stock-sort.jpg |
| QA-09 | Angular compiles | `ng build --configuration development` succeeds | Pass (clean copy, npm ci) | — |

## Client + API — add category (2026-11-30, branch `feature/client-create-category`)

| ID | Case | Expected | Result | Evidence |
|---|---|---|---|---|
| QA-10 | `POST /api/categories` with an empty / blank name | 400 `ValidationProblem` | Pass (2026-11-30) | evidence/20261130-QA-10-create-category.txt |
| QA-11 | `POST /api/categories` with a 1-character name ("X") | 400 (name must be 2–50 characters) | Pass (2026-11-30) | evidence/20261130-QA-10-create-category.txt |
| QA-12 | `POST /api/categories` with an existing name in another case ("books") | 409 Conflict, nothing saved | Pass (2026-11-30) | evidence/20261130-QA-10-create-category.txt |
| QA-13 | Category form: submit with empty name | Message «❌ يجب إضافة اسم الفئة» under the field, no request sent | Pass — checked in Chrome (page elements) | evidence/20261130-QA-10-create-category.txt |
| QA-14 | Category form: submit "books" | POST → 409, message «⚠️ الفئة «books» موجودة من قبل.» under the field | Pass — checked in Chrome (network + page elements) | evidence/20261130-QA-10-create-category.txt |
| QA-15 | Category form: add a new name | 201, success message, new category appears in the product form dropdown | Pass (2026-11-30, with the owner's OK) — "Toys" added: POST 201, then GET 200; message «✅ تمت إضافة الفئة «Toys».»; dropdown now Electronics, Books, Clothing, Toys | evidence/20261130-QA-10-create-category.txt |
| QA-16 | Angular unit tests | `ng test` passes (incl. 4 `CategoryFormComponent` specs) | Pass — 9 of 9 | evidence/20261130-QA-10-create-category.txt |

## Regression checklist (run after any API change)
- [ ] `GET /api/products` returns list with categories
- [ ] `POST /api/products` with price 0 → 400 with `Price` error
- [ ] `PUT /api/products/{id}` → 204
- [ ] `DELETE /api/products/{id}` → 204, then `GET` → 404
- [ ] `GET /api/categories` returns list
- [ ] `POST /api/categories` with an existing name → 409
- [ ] Angular list / add / edit / delete work at http://localhost:4200
