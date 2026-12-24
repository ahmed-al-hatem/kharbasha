# Kharbasha UI — ذاكرة المشروع

> يُقرأ في كل جلسة. مختصر ودقيق. حدّثه عند تغيّر قرار أو إنجاز مرحلة.
> آخر تحديث: 2026-12-22 (المهمة 6: الثيمات الداكنة).

## الفكرة
- **Kharbasha UI (خربشة)**: UI Kit بأسلوب shadcn/ui. الكود يُنسخ إلى مشروع المطوّر عبر CLI ويصبح ملكه.
- "خربشة" كلمة شامية للرسم العفوي بخط اليد (scribble)، وهي هوية التصميم.
- المستودع `ahmed-al-hatem/kharbasha` (Private). العمل على `dev`.

## هوية التصميم (المرجع التفصيلي: `reference/DESIGN.md` في المستودع الخاص `ahmed-al-hatem/kharbasha-handoff-archive`، والمرجع الأصلي هو TwinDesk لـInukaAsith، مذكور في قسم Credits)
دفتر مدرسة مربّعات: ورق كريمي بشبكة خفيفة، خطوط يدوية للعناوين، حدود مرسومة غير مستقيمة تماماً،
ظلال صلبة مزاحة (offset hard shadows)، تظليل ماركر خلف الكلمات المهمة وخط ماركر أحمر تحت العناوين،
شرائط تشبه الشريط اللاصق، وbadges بألوان باستيل.

## القرارات المعتمدة من المالك
| القرار | المعتمد |
|---|---|
| الاسم | Kharbasha (الاسم المبدئي في المرحلة 0 كان Nibfolio وتغيّر) |
| النطاق | البدء بالمكوّنات ذات التصميم، واستكمال حالات وأحجام الـ16 ذات التصميم الجزئي |
| المكوّنات الناقصة | مكوّنات P0 التسعة بُنيت بموافقة المالك (2026-12-21)، و17 من P1 المؤجلة بُنيت بتصاميم أصلية بموافقة المالك (2026-12-24، القرارات 24 إلى 26) |
| الخط العربي | Marhey + Noto Sans Arabic، قابل للتغيير لاحقاً |
| الوضع الداكن | حبر الليل (midnight) افتراضياً، ومعه chalkboard وcharcoal وmulberry في `packages/tokens/themes.mjs`، مع فحص التباين (المالك، 2026-12-22) |
| التباين | درجات دلالية متوافقة مع WCAG AA |
| عناصر موقع التوثيق الإضافية | تُبنى داخل الـkit نفسه |
| GitHub | **عام** منذ 2026-12-21 (كان Private حتى الإصدار) |
| `main` | لا يُدمج فيه شيء قبل التحقق النهائي وموافقة المالك |
| الترخيص | MIT |

**قرار معلّق:** اتجاه الظل المزاح في RTL ثابت مؤقتاً (`DECISIONS.md` بند 15) حتى يؤكد المالك.

## القواعد الثابتة
1. التصميم يحكم الشكل، والمتطلبات (`ui-kit-requirements.md`) تحكم السلوك. أي تعارض يُسجّل في `DECISIONS.md`.
2. Tokens فقط: لا hex ولا px ولا قيم Tailwind اعتباطية (`[...]`) داخل المكوّنات.
3. RTL: logical properties فقط. ممنوع `ml-` `mr-` `pl-` `pr-` `left-` `right-` `text-left` `text-right`.
4. Accessibility: Radix للسلوك التفاعلي، تباين WCAG AA، كيبورد كامل، focus-visible واضح.
5. الأولوية صارمة: كل P0 قبل أي شيء آخر.
6. Git: بادئات `feat/` `fix/` `refactor/` `chore/` `wip/` للفروع والـcommits. كل إصلاح في فرع منفصل يُدمج في `dev`.
7. لا أسرار (مفاتيح، توكنز، كلمات مرور) في أي ملف بالمستودع.
8. اسأل المالك قبل: الدمج في `main`، النشر على npm، جعل المستودع عاماً، نشر production، حذف ملفات أو مكوّنات،
   إعادة كتابة تاريخ Git، أو تغيير أي قرار من الجدول أعلاه.
9. لا تثق بادعاءات الوكيل السابق دون تحقق فعلي بأوامر. تسليمه (`handoff/`) نُقل إلى المستودع الخاص `ahmed-al-hatem/kharbasha-handoff-archive`.

## الـStack
React 19 + TypeScript strict · Tailwind CSS v4 + CSS variables · Radix UI · cva + clsx + tailwind-merge · Lucide ·
React Hook Form + Zod · Vitest + Testing Library + vitest-axe · Next.js App Router + MDX · pnpm workspaces + Turborepo.

## البنية
- `packages/tokens` توليد `tokens.css`/`tokens.json` · `packages/ui` المكوّنات (`src/components`) ·
  `packages/cli` الـCLI (`bin.mjs`, `install.mjs`, `generate.mjs`) · `apps/docs` موقع Next.js ·
  `registry/` سجل JSON مولَّد · `docs/` و`examples/` محتوى صفحات المكوّنات · `.github/readme/` صور README.
- ملفات الحالة: `PROGRESS.md` · `DECISIONS.md` · `QA.md` · `CHANGELOG.md` · `RELEASE.md`.

## الأوامر (من الجذر، pnpm 11.25.0، Node ≥ 22.12)
```sh
pnpm install --frozen-lockfile
pnpm --filter @kharbasha/docs dev     # موقع التوثيق محلياً
pnpm typecheck
pnpm lint                              # يشمل scripts/check-styles.mjs
pnpm test
pnpm build
# بناء tarball للـCLI (الناتج packages/cli/kharbasha-0.3.0.tgz):
pnpm --filter kharbasha build && (cd packages/cli && pnpm pack)
```

## الحالة
- المهمة 0 (هذا الملف): ✅
- المهمة 1 (مراجعة مستقلة): ✅ التقرير في `REVIEW.md`.
- المهمة 2 (الإصلاحات): ✅ كل P0 مكتمل (19 من 19)، و37 مكوّناً إجمالاً، و109 اختبارات ناجحة. التفاصيل في `REVIEW.md` §6.
- المهمة 3 (Vercel): ✅ مشروع `kharbasha-docs` (`prj_pMoLK5DwHmtjZyWR3zth1ddQnOSA`) في فريق `ahmed-al-hatems-projects`،
  مربوط بـGitHub. فرع `main` = Production، و`dev` والفروع الأخرى = Preview. Root Directory هو `apps/docs`، والبناء
  `cd ../.. && pnpm turbo run build --filter=@kharbasha/docs...` على Node 22.x. الحماية: Vercel Authentication (Standard
  Protection)، أي أن المعاينات محمية والدومين المخصص عام. `DOCS_ORIGIN` مضبوط للـProduction فقط، والمعاينات تستخدم
  `VERCEL_BRANCH_URL`. الدومين `https://kharbasha.ahmadhatem.dev` **يعمل** (CNAME في Cloudflare بوضع DNS only، وشهادة Let's Encrypt).
  PR #1 (`dev` → `main`) دُمج بموافقة المالك. **أي دمج لاحق في `main` يحتاج موافقة جديدة** لأنه ينشر production.
- المهمة 4 (QA): ✅ Chromium وFirefox وWebKit: 0 مخالفات axe في 164 لقطة لكل محرك، و5/5 اختبارات كيبورد. Lighthouse:
  desktop 100 في كل الفئات، وmobile أداء 96 و91، وCLS 0. التثبيت النظيف في Next.js وVite ناجح. التفاصيل في `QA.md`.
- المهمة 5 (تجهيز الإصدار): ✅ README وCHANGELOG وبيانات `package.json`، والحزمة نظيفة (`publint` يمر). خطوات النشر العام
  في `RELEASE.md`، وكل خطوة تحتاج موافقة. PR #2 (`dev` → `main`) دُمج بموافقة المالك في 2026-12-21 (`4b41c59`)، وproduction محدَّث وREADY.
- المهمة 6 (الثيمات الداكنة، 2026-12-22): ✅ في `main` وعلى الموقع العام. المحرّك في
  `packages/tokens/themes.mjs` (`createDark` يصحّح التباين)، وصفحة `/themes` للمعاينة والتخصيص، وأمر `kharbasha theme`
  و`init --theme`. القرارات 21 إلى 23 في `DECISIONS.md`. فحص Chromium وFirefox وWebKit: 0 مخالفات.
- **`kharbasha@0.2.0` منشور على npm** (2026-12-22) من الوسم `v0.2.0` (`b0eff2e`)، ثم دُمج PR #10 في `main` (`f8bfa65`).
- **`kharbasha@0.2.1` منشور على npm** (2026-12-22، تحديث المكتبات) من الوسم `v0.2.1` (`ce597f7`)، ثم دُمج PR #19 في `main` (`3f80200`).
- **`kharbasha@0.2.2` منشور على npm** (2026-12-24، بلا تغيير للمستخدمين) من الوسم `v0.2.2` (`ae9be86`) عبر `release.yml` وtrusted publishing، أول نشر مؤتمت.
- **الإصدار 0.3.0 مجهَّز** (2026-12-24، المكوّنات الـ17 المؤجلة، والمجموع 54): يُنشر عند دمج المالك لـPR `Release 0.3.0` في `main`. التفاصيل في CHANGELOG.
- الترخيص: MIT (قرار المالك، 2026-12-21).
- `handoff/` نُقل إلى `ahmed-al-hatem/kharbasha-handoff-archive` (خاص)، وحُذف من هنا (2026-12-21) دون إعادة كتابة التاريخ، فما زال في الـcommit `f4dfbb6`.
- **`kharbasha@0.1.0` منشور على npm** (2026-12-21) مع provenance، عبر `release.yml` من الوسم `v0.1.0`.
- **الإصدارات مؤتمتة** (قرار المالك، 2026-12-22): `/release patch|minor|major` في Claude Code (`.claude/skills/release`)
  يرفع الإصدار ويكتب CHANGELOG ويشغّل الفحوصات ويفتح PR إلى `dev`. بعد دمجه، `/release` يفتح PR من `dev` إلى `main`
  بعنوان `Release X.Y.Z`. **دمج المالك لهذا الـPR (merge commit) هو الموافقة على النشر.** بعده `release.yml` ينشر على npm
  (trusted publishing) ويعمل الوسم `vX.Y.Z` وGitHub Release من CHANGELOG. الجلسات لا تدمج ولا تنشئ وسوماً ولا تنشر
  بنفسها. التفاصيل في `RELEASE.md`.
- المستودع عام، و`main` محمي بـruleset: لا push مباشر، والدمج عبر PR فقط بعد نجاح فحص `checks`. والإبلاغ الخاص عن الثغرات مفعّل.
- الأتمتة (2026-12-22): `dependabot.yml` (مجموعات أسبوعية إلى `dev`، أما PRs الأمنية فتُفتح إلى `main` دائماً) و`codeql.yml`،
  وCI يتحقق أن `registry/` مطابق للمصدر. الـactions مثبّتة على SHA. PR مجموعة `registry` من Dependabot يحتاج تشغيل
  `pnpm --filter kharbasha registry` ثم commit. لا تفعّل CodeQL default setup لأنه يتعارض مع الـworkflow.
- **تحديث الملفات المشتركة** (2026-12-24): كل ملف `.ts`/`.tsx` في `registry/base.json` يحمل `released`، أي بصمات كل نسخة صدرت منه. `kharbasha add` يستبدل نسخة المشروع إذا طابقت بصمة منها (لم يعدّلها المستخدم)، ويُبقي المعدَّلة. القائمة تكبر فقط: `generate.mjs` يقرأ `registry/base.json` الحالي ويضيف بصمة النسخة الجديدة، فلا تحذف الملف ولا تعدّل القائمة يدوياً.
- تحسين صغير لاحق: روابط preload للخطوط تتكرر مرتين في `<head>` (React يرفعها)، وهذا غير ضار.
- الحزمة الوحيدة المعدّة للنشر على npm هي `kharbasha` (الـCLI). `@kharbasha/ui` و`@kharbasha/tokens` تبقيان `private`.

## ملاحظات تقنية
- مكوّن جديد = `components/x.tsx` + `styles/x.css` (يُستورد في `styles/tokens.css`، والـlint يتحقق) + `x.test.tsx`
  + `examples/x.tsx` + `docs/x.md` + إدخال في `apps/docs/app/catalog.ts` و`demos.tsx` + تحديث العدد في
  `apps/docs/tests/site.test.mjs`، ثم `pnpm --filter kharbasha registry`.
- ثيم جاهز جديد = إدخال في `presets` داخل `packages/tokens/themes.mjs`، ثم `pnpm --filter @kharbasha/tokens build` و`pnpm --filter kharbasha registry`.
- قواعد حالات المكوّن (checked وغيرها) التي يجب أن تتغلب على كلاسات Tailwind تُكتب في `@layer utilities`.
- Firefox وWebKit ليسا مثبّتين مسبقاً. ثبّتهما في مجلد منفصل:
  `PLAYWRIGHT_BROWSERS_PATH=<dir> npx playwright@1.63.0 install firefox webkit` ثم `install-deps`. يحتاج المضيفين
  `cdn.playwright.dev` و`playwright.download.prss.microsoft.com`، وهما متاحان في بيئة `kharbasha`.
- لا تمرّر `var(...)` في سمات SVG (width/height/stroke-width): WebKit يرفضها. استخدم CSS.
- عطّل التليمتري محلياً: `TURBO_TELEMETRY_DISABLED=1 NEXT_TELEMETRY_DISABLED=1`.
