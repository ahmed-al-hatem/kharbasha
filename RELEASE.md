# الخطوات المتبقية للإصدار العام

كل خطوة رئيسية أدناه تحتاج **موافقة منفصلة من المالك**. لم يُنفَّذ منها شيء بعد.
آخر تحديث: 2026-12-21.

## 0. قبل أي خطوة عامة
- [ ] **اختيار الترخيص.** الحزم الآن `UNLICENSED`. أقترح MIT، وهو المعتاد لمكتبات النسخ مثل shadcn/ui. المطلوب: ملف `LICENSE` في الجذر وداخل `packages/cli`، وتحديث حقل `license` في كل `package.json`. الخطوط مرخّصة بـSIL OFL 1.1، ونصوص تراخيصها في `apps/docs/public/fonts/`.
- [ ] **مراجعة PR الإصدار من `dev` إلى `main` ودمجه.** الدمج ينشر production تلقائياً على Vercel.
- [ ] **سجل DNS في Cloudflare:** `CNAME kharbasha → 2a3f6ac08852cee9.vercel-dns-017.com` مع Proxy = DNS only. بعده تحقّق أن `https://kharbasha.ahmadhatem.dev` يعمل بشهادة SSL.

## 1. النشر على npm (الحزمة `kharbasha` فقط)
`@kharbasha/ui` و`@kharbasha/tokens` حزم داخلية: يصل كودها للمستخدم عبر الـregistry المضمّن في الـCLI، فتبقى `private`.
- [ ] حجز الاسم: `kharbasha` غير مستخدم على npm حتى الآن (الرد 404).
- [ ] حساب npm مع تفعيل 2FA. ويُفضَّل النشر من GitHub Actions مع npm provenance بدل النشر اليدوي.
- [ ] في `packages/cli/package.json`: حذف `"private": true`، وإضافة `"publishConfig": { "access": "public", "provenance": true }`.
- [ ] تحديث `packages/cli/README.md` ليستخدم `npx kharbasha@latest init` بدل tarball المحلي.
- [ ] تحديث نصوص الموقع: "Private preview · Install the local CLI first" في `apps/docs/app/page.tsx` والدليل.
- [ ] `pnpm --filter kharbasha build && (cd packages/cli && npm publish --dry-run)`، ثم مراجعة قائمة الملفات (المتوقع: 4 ملفات + 39 مدخلاً، بحجم ~38 KB).
- [ ] النشر بوسم `0.1.0`، ثم وسم Git `v0.1.0`، ثم GitHub Release بمحتوى `CHANGELOG.md`.
- [ ] اختبار بعد النشر: `npx kharbasha@0.1.0 init` في مشروع Next.js ومشروع Vite جديدين.

## 2. الدومين
- [ ] بعد سجل DNS: التحقق من أن `sitemap.xml` و`llms.txt` وصورة Open Graph تستخدم `https://kharbasha.ahmadhatem.dev`. هذا مضبوط عبر `DOCS_ORIGIN` في بيئة Production.
- [ ] اختياري: تحويل `kharbasha-docs.vercel.app` إلى الدومين الرئيسي.

## 3. جعل المستودع عاماً
- [ ] **مجلد `handoff/`:** فيه تقارير الوكيل السابق، و`worktrees.bundle` (تاريخ Git الكامل للفروع المحلية، فحصته gitleaks بلا أسرار)، ولقطات شاشة. القرار: حذفه، أو نقله إلى مستودع خاص منفصل، أو إبقاؤه. **الحذف يحتاج موافقتك.**
- [ ] الملفات المرجعية `DESIGN.md` و`INVENTORY.md` و`EVIDENCE.md` تصف موقعاً مرجعياً خارجياً. راجع إن كان نشرها عاماً مناسباً.
- [ ] إعادة فحص الأسرار مباشرة قبل التحويل: `gitleaks git --log-opts="--all"`. آخر نتيجة: 0.
- [ ] إضافة `CONTRIBUTING.md` و`SECURITY.md` وقوالب Issues.
- [ ] حماية فرع `main`: Pull Request إلزامي وفحوصات إلزامية. وإضافة CI على GitHub Actions يشغّل typecheck وlint وtest وbuild.
- [ ] Vercel: بعد أن يصبح المستودع عاماً، تبقى المعاينات محمية. راجع إعداد "Git Fork Protection" حتى لا تُنشر PRs الغرباء تلقائياً.

## 4. بعد الإصدار
- [ ] اختبار Safari حقيقي على macOS وiOS، وقارئ شاشة (VoiceOver وNVDA)، وأجهزة لمس.
- [ ] المكوّنات الـ17 المؤجلة من P1 (Combobox وPopover وCommand وCalendar وDate Picker وغيرها) تحتاج تصاميم.
