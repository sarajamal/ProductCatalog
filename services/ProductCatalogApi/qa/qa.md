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

## Client — product count in the list title (2026-12-21, branch `feature/client-product-count`)

| ID | Case | Expected | Result | Evidence |
|---|---|---|---|---|
| QA-18 | Product list title shows how many products there are | "المنتجات (12)" with the current 12 products | Pass — verified in Chrome at http://localhost:4200, no console errors | evidence/20261221-QA-18-product-count.jpg |
| QA-19 | Count is hidden while loading and when there are no products | No count shown | Pass — unit tests in `product-list.component.spec.ts` (7 of 7 Angular tests pass), `npm run build` succeeds | — |

## Client — remove the product count from the list title (2026-12-22, branch `feature/client-remove-product-count`)

| ID | Case | Expected | Result | Evidence |
|---|---|---|---|---|
| QA-20 | Product list title shows no count | Title is just "المنتجات" (replaces QA-18 / QA-19) | Pass — verified in Chrome at http://localhost:4200, no console errors | evidence/20261222-QA-20-remove-product-count.jpg |
| QA-21 | Unit tests catch the change | Old count test fails after the edit; updated test passes | Pass — before the test update: 1 FAILED, 6 SUCCESS; after: 6 of 6 SUCCESS | — |

## Regression checklist (run after any API change)
- [ ] `GET /api/products` returns list with categories
- [ ] `POST /api/products` with price 0 → 400 with `Price` error
- [ ] `PUT /api/products/{id}` → 204
- [ ] `DELETE /api/products/{id}` → 204, then `GET` → 404
- [ ] `GET /api/categories` returns list
- [ ] Angular list / add / edit / delete work at http://localhost:4200
