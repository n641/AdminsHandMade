# HandMade — Plan 2 of 3: Admins-App (Provider + Super Admin)

The second build. One project, **login-only** (no public signup), role-routed into a Provider experience and a Super Admin experience. This plan also stands up the **shared frontend foundation** (`packages/shared`) that the user-app (Plan 3) reuses.

**Depends on:** Plan 1 backend complete (BE-13 green). **Companion:** `HandMade_Design_Tokens.md` + Figma `HandMade-v2` (node IDs cited). **RPC rule:** drive every order/review transition through the Plan-1 RPCs.

---

## Phase 0 — Shared foundation (`packages/shared`, built here, reused by Plan 3)

**S0-1 — Monorepo + tooling.** pnpm/npm workspaces: `apps/admins-app`, `packages/shared`, `apps/user-app` (placeholder). Vite + React 18 + React Router v6 + TanStack Query + React Hook Form + Zod.
**S0-2 — Design tokens.** Port `HandMade_Design_Tokens.md` → shared Tailwind preset + `tokens.css`; Nunito Sans + Cairo; `status.*` map keyed to `order_status`; `rounded-card`, ink-tinted shadows, `badge` text style.
**S0-3 — i18n + RTL.** react-i18next (`en.json`/`ar.json`); language toggle sets `<html dir lang>`; logical CSS; flipped directional icons; Cairo line-height bump.
**S0-4 — Supabase client + auth.** Typed client (Plan 1 types); auth context; `RequireAuth` + `RequireRole`.
**S0-5 — Shared UI kit.** Button, InputField, StatusBadge (status-map driven), QuantityStepper, FilterChip, ImageGallery, EmptyState, DataTable, KPI card, **AdminSidebar (280px)**, modal, toast. Render all on `/_kit` in EN + AR.
**DoD:** both apps boot; `/_kit` renders cleanly in both languages; guards redirect by role.

---

## Phase 1 — Auth & role routing (admins-app)

**A-1 — Login** `1:9/1:91` (email+password, language toggle). **No signup screen.** Forgot `1:464/1:620` + Reset `1:531/1:679`.
**A-2 — Role gate.** After login, `superadmin` → Super Admin layout; `provider` → Provider layout; `user` role is rejected with a message (buyers use the user-app).
**A-3 — App shell.** Sidebar nav (`Aside - Side Navigation Shell` `3:4887` / `3:4940` / `3:5146`), top bar, content canvas (`3:4680`), language toggle, logout.
**DoD:** a provider and a super admin each land in the correct layout; a buyer account cannot enter.

---

## Phase 2 — Provider module (flows P1–P7)

**P-1 — Store Settings** `3:6404`: store name/logo/bio, **transfer/bank details** (shown to buyers), **WhatsApp number**. *(P1)*
**P-2 — Products list** `My Products`: status, stock, edit/delete.
**P-3 — Add/Edit Product** `3:4939` + **Variant builder** `3:5145`:
  - Type toggle Simple ↔ Variant.
  - Simple: single price + stock.
  - Variant: provider **creates their own option types** (e.g. Color, Size) and values (name + hex); **generate the cartesian combinations**; set **per-SKU photo / price / stock** (each combination = one `product_variants` row). *(P2)*
**P-4 — Orders** `3:5452`: filter by status + payment method; **Confirm / Reject** at the gate (`confirm_order` / `reject_order`). *(P3)*
**P-5 — Order Detail** `3:5649`: items, buyer info, delivery info (type/address/notes/contact), payment method.
  - Transfer → view receipt → `verify_payment` / `reject_payment`.
  - COD → `mark_out_for_delivery` → `mark_collected`.
  - `complete_order`; WhatsApp the buyer. *(P4, P5, P7)*
**P-6 — Payments** `3:5905`: split — transfer receipts to verify + COD awaiting collection.
**P-7 — Reviews** `3:6159`: list; **Flag for removal requires a `flag_reason`** → `flag_review`; review stays visible with a "Pending super-admin review" badge; **no direct delete**. *(P6)*
**P-8 — Dashboard** `3:4153`: KPIs — pending to confirm, receipts to verify, COD to collect, total sales, product count.
**DoD:** a provider publishes a multi-SKU product, runs a full transfer order and a full COD order via RPCs, and flags a review with a reason (which stays visible).

---

## Phase 3 — Super Admin module (flows SA1–SA5)

**SA-1 — Dashboard** `3:6591`: platform totals — all orders, all payments, revenue, providers, **pending applications**, **flagged reviews awaiting moderation**.
**SA-2 — Providers** `3:7244`: list, activate/deactivate (`set_provider_status`), open store; **Create Provider** `3:7523` (`create_provider`). *(SA1, SA5)*
**SA-3 — Partner Applications**: queue → **Approve** (`approve_application` → provisions provider + elevates role) / **Reject** (`reject_application`). *(SA1)*
**SA-4 — Flagged Reviews**: queue showing **the review + the provider's `flag_reason` + the flagging provider** → `moderate_review` **Approve removal** (`removed`) / **Keep review** (`published`); stays visible until decided. *(SA2)*
**SA-5 — All Orders / All Payments**: platform-wide, filter by provider / status / payment method. *(SA4)*
**SA-6 — Categories** `4:7999/4:8253` (CRUD: AR/EN name + image, sort), **Banners** (image, link, order, active), **Users** (list/manage). *(SA3, SA5)*
**DoD:** super admin approves an application (user becomes a provider), moderates a flagged review both ways while seeing the reason, CRUDs a category and a banner, and views any order/payment platform-wide.

---

## Phase 4 — Admins-app polish
Responsive (admin uses the 280px sidebar at tablet+); full RTL pass; loading/empty/error states on every table and queue; re-run relevant RLS/authorization checks (provider cannot reach another provider's data or `moderate_review`).
**DoD:** both roles work end-to-end in EN + AR; authorization holds.

**Build order:** Phase 0 → 1 → 2 → 3 → 4. Phase 0 is shared — Plan 3 starts from it. Do not begin Plan 3 until Phase 0 + 1 are stable.
