# الإصدارات

آخر تحديث: 2026-12-22.

## طريقة الإصدار (مؤتمتة منذ 2026-12-22)

دمج المالك لـPR الإصدار في `main` هو الموافقة الوحيدة. كل ما قبله وبعده آلي.

1. **Claude Code:** `/release patch` أو `minor` أو `major` (الـskill في `.claude/skills/release`). ينطلق من `origin/dev`،
   ويرفع `version` في `packages/cli` وأماكن عرضه (README والصفحة الرئيسية للموقع وقالب البلاغ وCLAUDE.md) عبر
   `scripts/release.mjs`، ويكتب قسم الإصدار في CHANGELOG من الـcommits منذ آخر وسم، ويشغّل registry وtypecheck وlint
   وtest وbuild و`npm pack --dry-run`، ثم يفتح PR من `chore/release-X.Y.Z` إلى `main` بعنوان `Release X.Y.Z`، ويتوقف.
   لا يدمج ولا ينشئ وسماً ولا ينشر.
2. **المالك:** يراجع الـPR ويدمجه بـ**Create a merge commit**. الدمج يتطلب نجاح فحص `checks` (ruleset على `main`).
3. **`.github/workflows/release.yml` عند كل push إلى `main`:**
   - `plan`: يقرأ الإصدار، ويسأل npm إن كان منشوراً، ويتحقق من وجود الوسم والـGitHub Release. إن كان كل شيء موجوداً
     (أي دمج عادي بلا رفع إصدار) لا يفعل شيئاً.
   - `publish` (بيئة `npm`): typecheck وlint وtest وbuild و`npm pack --dry-run`، ثم `npm publish --provenance` عبر
     trusted publishing (OIDC، بلا token).
   - `github`: ينشئ الوسم `vX.Y.Z` على commit الدمج، وGitHub Release من قسم CHANGELOG، ثم يحدّث `dev` من `main`
     (fast-forward، أو merge commit إن كان في `dev` شيء جديد، أو PR إن تعذّر الدفع).
   - Vercel ينشر الموقع من `main` في الوقت نفسه، فقد يعرض الموقع الإصدار الجديد قبل وصوله إلى npm بدقيقة أو اثنتين.
4. إعادة تشغيل الـworkflow آمنة: كل خطوة تتخطى ما هو موجود، فلا نشر مرتين.

**مسار يدوي احتياطي:** دفع الوسم `vX.Y.Z` يدوياً يشغّل الـworkflow نفسه (ينشر إن لم يكن منشوراً، وينشئ الـRelease)،
بشرط أن يطابق الوسم `version` في `packages/cli`.

**ثوابت لا تتغير بلا إعادة إعداد على npmjs.com:** اسم الملف `release.yml` واسم البيئة `npm`، لأن الـtrusted publisher
على npm مربوط بهما.

**إعدادات المالك:**
- بيئة `npm` في GitHub: إن كان فيها Required reviewer فسيطلب كل نشر موافقة ثانية بعد الدمج. لإبقاء الدمج موافقةً وحيدة
  تُزال المراجعة من Settings ← Environments ← `npm`. وإن كان فيها "Deployment branches and tags" مقيّداً بالوسوم فقط،
  يُضاف `main`.
- تحديث `dev` تلقائياً يحتاج أن يسمح `dev` بالدفع من GitHub Actions. إن كان محمياً، يفتح الـworkflow PR بدلاً من ذلك،
  وهذا يحتاج "Allow GitHub Actions to create and approve pull requests" في Settings ← Actions ← General.

# سجل الخطوات السابقة

## 0. قبل أي خطوة عامة
- [x] **الترخيص: MIT** (قرار المالك، 2026-12-21). ملف `LICENSE` في الجذر وداخل `packages/cli`، وحقل `license` = `MIT` في كل `package.json`. الخطوط مرخّصة بـSIL OFL 1.1، ونصوص تراخيصها في `apps/docs/public/fonts/`.
- [x] **PR #2 من `dev` إلى `main` دُمج** (2026-12-21)، وproduction محدَّث.
- [x] **سجل DNS في Cloudflare** أُضيف (2026-12-21). `https://kharbasha.ahmadhatem.dev` يعمل بشهادة Let's Encrypt صالحة حتى 2027-03-21، وHTTP يحوّل إلى HTTPS (308)، وHSTS مفعّل.

## 1. النشر على npm (الحزمة `kharbasha` فقط)
`@kharbasha/ui` و`@kharbasha/tokens` حزم داخلية: يصل كودها للمستخدم عبر الـregistry المضمّن في الـCLI، فتبقى `private`.

### مُجهَّز (فرع `chore/npm-release`، PR مسودة إلى `dev`)
- [x] `packages/cli/package.json`: حُذف `private`، وأُضيف `publishConfig` = `{ "access": "public", "provenance": true }`. مع provenance، النشر لا يعمل إلا من GitHub Actions.
- [x] `.github/workflows/release.yml`: ينشر **فقط** عند دفع وسم `v*.*.*`. يتحقق أن الوسم يطابق إصدار الحزمة، ويشغّل typecheck وlint وtest، ثم `npm publish --provenance --access public`. يعمل داخل بيئة GitHub اسمها `npm`.
- [x] `.github/workflows/ci.yml`: الفحوصات الأربعة على كل push وPR إلى `dev` و`main`.
- [x] تحويل README وREADME الـCLI والدليل والموقع إلى `npx kharbasha@latest`.
- [x] `npm publish --dry-run`: الحزمة `kharbasha@0.1.0`، بحجم 38.2 KB و44 ملفاً، ووصول عام. وactionlint بلا ملاحظات.
- [x] محاكاة `npx --package=<tgz> kharbasha init --rtl` ثم `add checkbox select` في مشروع فارغ: تعمل.

### خطوات المالك (مرة واحدة، على npmjs.com وGitHub)
- [ ] حساب npm مع **2FA** مفعّل.
- [ ] إنشاء **Environment** باسم `npm` في GitHub (Settings ← Environments)، ويُفضَّل إضافة نفسك كـ"Required reviewer" ليتطلب كل نشر موافقتك.
- [x] النشر الأول: أنشئ في npm **Granular Access Token** بصلاحية Read and write، مقيّداً بأقصر مدة. احفظه كـsecret اسمه `NPM_TOKEN` في بيئة `npm` فقط. **لا تكتبه في المحادثة أو في أي ملف.**
- [x] بعد النشر الأول: فعّل **Trusted Publishing** في إعدادات الحزمة على npmjs.com (GitHub Actions، المستودع `ahmed-al-hatem/kharbasha`، الملف `release.yml`، البيئة `npm`)، ثم احذف الـtoken والـsecret. فعله المالك في 2026-12-22 (انظر تسلسل الإصدار).

### تسلسل الإصدار
- [x] PR #4 دُمج في `dev`، وCI نجح على `f71e60c`.
- [x] تاريخ الإصدار في `CHANGELOG.md`: 2026-12-21.
- [x] الوسم `v0.1.0` على `f71e60c`. أنشأه المالك، لأن الجلسة ممنوعة من إنشاء الوسوم. شغّل `release.yml` (run 50869436849) بعد موافقة المالك، ونجحت كل الخطوات.
- [x] **`kharbasha@0.1.0` منشور على npm** (`latest`)، مع provenance (SLSA v1). الـintegrity مطابق للتجربة الجافة المحلية.
- [x] `npx kharbasha@0.1.0 init` ثم `add button dialog select` من npm مباشرة، في مشروعين جديدين (Next.js وVite): البناء ناجح، والثيم والوضع الداكن وRTL وDialog وSelect تعمل، وaxe 0، وأخطاء console 0.
- [x] **المالك (2026-12-22):** فعّل Trusted Publishing على npm (`ahmed-al-hatem/kharbasha`، `release.yml`، البيئة `npm`)، وضبط Publishing access على "Require two-factor authentication and disallow bypass 2fa tokens"، وحذف الـtoken من npm والـsecret `NPM_TOKEN` من بيئة `npm` في GitHub (حسب كلامه، لم تتحقق منه الجلسة). بعدها حُذف `NODE_AUTH_TOKEN` من `release.yml`، فالنشر صار عبر OIDC فقط. أول إصدار بعد هذا التغيير يثبت أنه يعمل.
- [ ] دمج `dev` في `main` لتحديث نصوص الموقع إلى `npx kharbasha@latest`.
- [ ] GitHub Release للوسم `v0.1.0` بمحتوى `CHANGELOG.md`، يُنشأ من واجهة GitHub.

## 2. الدومين
- [x] `sitemap.xml` (41 رابطاً) و`llms.txt` وصورة Open Graph تستخدم `https://kharbasha.ahmadhatem.dev`. كل الصفحات ترجع 200، و0 أخطاء console.
- [ ] اختياري: تحويل `kharbasha-docs.vercel.app` إلى الدومين الرئيسي.

## 3. جعل المستودع عاماً
- [x] **المستودع عام** (2026-12-21، قرار المالك). ترخيص TwinDesk هو GPL-3.0، والمطابق فقط 20 تعريف لون. التفاصيل في DECISIONS بند 20.
- [x] `main` محمي بالـruleset "Protect main" (Active): منع الحذف وforce push، وPR إلزامي، وفحص `checks` إلزامي، دون قائمة استثناء. وPrivate vulnerability reporting مفعّل. تحققت من الاثنين عبر الـAPI في 2026-12-22.
- [ ] اختياري: topics للمستودع.
- [x] **مجلد `handoff/`** نُقل إلى المستودع الخاص [`ahmed-al-hatem/kharbasha-handoff-archive`](https://github.com/ahmed-al-hatem/kharbasha-handoff-archive) (تحققت من مطابقة الـ29 ملفاً بـSHA-256)، ثم حُذف من هنا (2026-12-21). لم يُعَد كتابة التاريخ، فالمحتوى ما زال في الـcommit `f4dfbb6`، وهو بلا أسرار حسب فحص gitleaks.
- [x] الملفات المرجعية الخمسة (`DESIGN.md` و`INVENTORY.md` و`EVIDENCE.md` و`GAPS.md` و`CONTRAST.md`) تحلّل موقع TwinDesk. نُقلت إلى `reference/` في الأرشيف الخاص (2026-12-21)، وأُضيف قسم Credits في README. **المالك:** يتحقق من ترخيص TwinDesk قبل جعل المستودع عاماً.
- [ ] إعادة فحص الأسرار مباشرة قبل التحويل: `gitleaks git --log-opts="--all"`. آخر نتيجة: 0.
- [ ] إضافة `CONTRIBUTING.md` و`SECURITY.md` وقوالب Issues.
- [ ] حماية فرع `main`: Pull Request إلزامي وفحوصات إلزامية. وإضافة CI على GitHub Actions يشغّل typecheck وlint وtest وbuild.
- [ ] Vercel: بعد أن يصبح المستودع عاماً، تبقى المعاينات محمية. راجع إعداد "Git Fork Protection" حتى لا تُنشر PRs الغرباء تلقائياً.

## 4. بعد الإصدار
- [ ] اختبار Safari حقيقي على macOS وiOS، وقارئ شاشة (VoiceOver وNVDA)، وأجهزة لمس.
- [ ] المكوّنات الـ17 المؤجلة من P1 (Combobox وPopover وCommand وCalendar وDate Picker وغيرها) تحتاج تصاميم.

## 5. الإصدار 0.2.0 (الثيمات الداكنة)
الوسم يُنشأ على `dev` قبل الدمج في `main`، حتى تكون الأوامر التي يعرضها الموقع متاحة على npm قبل نشره.
- [x] `version` = 0.2.0 في `packages/cli`، وCHANGELOG والموقع وREADME محدّثة (2026-12-22).
- [x] الفحص على Chromium وFirefox وWebKit. التفاصيل في `QA.md`.
- [x] دمج PR #8 (تحديث `zod` الأمني) في `dev`. دمجه المالك (2026-12-22).
- [x] الوسم `v0.2.0` على `b0eff2e`. أنشأه المالك ووافق على بيئة `npm`، ونجح التشغيل 50943262179 (2026-12-22).
- [x] `kharbasha@0.2.0` من npm في مشروع Vite جديد: `init --theme` و`add` و`theme` والبناء ناجحة، و0 ثغرات. ظهر الإصدار في السجل بعد نحو دقيقتين من النشر.
- [x] PR #10 من `dev` إلى `main` دُمج بموافقة المالك (`f8bfa65`)، والموقع العام يعرض 0.2.0 وصفحة `/themes`.

## 6. الإصدار 0.2.1 (تحديث المكتبات)
- [x] `version` = 0.2.1 في `packages/cli`، وCHANGELOG والموقع وREADME محدّثة (2026-12-22).
- [x] الفحص على Chromium وFirefox وWebKit، وتجربة الحزمة في مشاريع جديدة ومشروع من 0.2.0. التفاصيل في `QA.md`.
- [x] الوسم `v0.2.1` على `ce597f7`. أنشأه المالك ووافق على بيئة `npm`، ونجح التشغيل 51096980213 (2026-12-22).
- [x] `kharbasha@0.2.1` من npm في مشروع Vite جديد: `init --theme` و`add` و`theme` والبناء ناجحة، و0 ثغرات.
- [x] PR #19 من `dev` إلى `main` دُمج بموافقة المالك (`3f80200`)، والموقع العام يعرض 0.2.1.
