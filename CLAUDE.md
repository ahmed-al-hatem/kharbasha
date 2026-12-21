# Kharbasha UI — ذاكرة المشروع

> يُقرأ في كل جلسة. مختصر ودقيق. حدّثه عند تغيّر قرار أو إنجاز مرحلة.
> آخر تحديث: 2026-12-21 (المهمة 0 والمهمة 1: مراجعة مستقلة بعد الاستلام من وكيل سابق).

## الفكرة
- **Kharbasha UI (خربشة)**: UI Kit بأسلوب shadcn/ui. الكود يُنسخ إلى مشروع المطوّر عبر CLI ويصبح ملكه.
- "خربشة" كلمة شامية للرسم العفوي بخط اليد (scribble)، وهي هوية التصميم.
- المستودع `ahmed-al-hatem/kharbasha` (Private). العمل على `dev`.

## هوية التصميم (المرجع التفصيلي: `DESIGN.md`)
دفتر مدرسة مربّعات: ورق كريمي بشبكة خفيفة، خطوط يدوية للعناوين، حدود مرسومة غير مستقيمة تماماً،
ظلال صلبة مزاحة (offset hard shadows)، تظليل ماركر خلف الكلمات المهمة وخط ماركر أحمر تحت العناوين،
شرائط تشبه الشريط اللاصق، وbadges بألوان باستيل.

## القرارات المعتمدة من المالك
| القرار | المعتمد |
|---|---|
| الاسم | Kharbasha (الاسم المبدئي في المرحلة 0 كان Nibfolio وتغيّر) |
| النطاق | البدء بالمكوّنات ذات التصميم، واستكمال حالات وأحجام الـ16 ذات التصميم الجزئي |
| المكوّنات الـ26 الناقصة | مؤجلة (لكن انظر "مشكلة مفتوحة" أدناه بخصوص P0) |
| الخط العربي | Marhey + Noto Sans Arabic، قابل للتغيير لاحقاً |
| الوضع الداكن | مشتق من ألوان الورق والحبر، مع فحص التباين |
| التباين | درجات دلالية متوافقة مع WCAG AA |
| عناصر موقع التوثيق الإضافية | تُبنى داخل الـkit نفسه |
| GitHub | Private حتى اكتمال المشروع |
| `main` | لا يُدمج فيه شيء قبل التحقق النهائي وموافقة المالك |

**مشكلة مفتوحة (تنتظر قرار المالك):** 9 مكوّنات من P0 ضمن المؤجَّل (Textarea, Label, Checkbox,
Radio Group, Switch, Select, Dropdown Menu, Skeleton, Spinner)، وهذا يخالف قاعدة "P0 قبل أي شيء".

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
9. لا تثق بادعاءات الوكيل السابق (`handoff/`) دون تحقق فعلي بأوامر.

## الـStack
React 19 + TypeScript strict · Tailwind CSS v4 + CSS variables · Radix UI · cva + clsx + tailwind-merge · Lucide ·
React Hook Form + Zod · Vitest + Testing Library + vitest-axe · Next.js App Router + MDX · pnpm workspaces + Turborepo.

## البنية
- `packages/tokens` توليد `tokens.css`/`tokens.json` · `packages/ui` المكوّنات (`src/components`) ·
  `packages/cli` الـCLI (`bin.mjs`, `install.mjs`, `generate.mjs`) · `apps/docs` موقع Next.js ·
  `registry/` سجل JSON مولَّد · `docs/` و`examples/` محتوى صفحات المكوّنات · `handoff/` أرشيف التسليم (لا يُنشر).
- ملفات الحالة: `PROGRESS.md` · `DECISIONS.md` · `QA.md` · `GAPS.md` · `CHANGELOG.md`.

## الأوامر (من الجذر، pnpm 11.25.0، Node ≥ 22.12)
```sh
pnpm install --frozen-lockfile
pnpm --filter @kharbasha/docs dev     # موقع التوثيق محلياً
pnpm typecheck
pnpm lint                              # يشمل scripts/check-styles.mjs
pnpm test
pnpm build
# بناء tarball للـCLI (الناتج packages/cli/kharbasha-0.1.0.tgz):
pnpm --filter kharbasha build && (cd packages/cli && pnpm pack)
```

## الحالة
- المهمة 0 (هذا الملف): ✅
- المهمة 1 (مراجعة مستقلة): ✅ تقرير المراجعة في `REVIEW.md`. **بانتظار موافقة المالك قبل الإصلاح.**
- المهام 2–5 (إصلاحات، Vercel Preview، QA، تجهيز الإصدار): لم تبدأ.
