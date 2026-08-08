# 💊 Vtocube - Dori Eslatuvchi Tizim

Vtocube - bu odamlarga dorilarini o'z vaqtida ichishni eslatuvchi zamonaviy veb-ilova.

## 🚀 Xususiyatlari

- ✅ Dori qo'shish va boshqarish
- ⏰ Avtomatik eslatmalar
- 📊 Dori ichish statistikasi
- 🤖 AI yordamchi (dorilar haqida maslahat)
- 📱 Mobil qurilmalar bilan integratsiya

## 🛠️ Texnologiyalar

- **Frontend:** Next.js 15, React, TypeScript, Tailwind CSS
- **Backend:** Supabase (PostgreSQL + Authentication + Realtime)
- **AI:** OpenAI API
- **Hosting:** Vercel

## 📦 O'rnatish

1. Loyihani yuklab oling:
\`\`\`bash
git clone <repo-url>
cd vtocube-app
\`\`\`

2. Dependencies o'rnating:
\`\`\`bash
npm install
\`\`\`

3. Environment variables sozlang (.env.local):
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
OPENAI_API_KEY=your-openai-api-key
\`\`\`

4. Supabase database setup:
- Supabase loyiha yarating: https://supabase.com
- SQL Editor da \`supabase-schema.sql\` faylni run qiling
- URL va anon key ni .env.local ga qo'shing

5. Development serverni ishga tushiring:
\`\`\`bash
npm run dev
\`\`\`

6. Brauzerda oching: http://localhost:3000

## 📱 Sahifalar

- `/` - Bosh sahifa
- `/dashboard` - Asosiy dashboard (dorilar ro'yxati)
- `/dashboard/add` - Yangi dori qo'shish
- `/dashboard/ai` - AI yordamchi

## 🗄️ Database Struktura

- `profiles` - Foydalanuvchi profillari
- `medications` - Dorilar ma'lumoti
- `medication_logs` - Dori ichish tarixi
- `ai_conversations` - AI chat tarixi

## 🔐 Xavfsizlik

- Row Level Security (RLS) yoqilgan
- Har bir foydalanuvchi faqat o'z ma'lumotlarini ko'radi
- Supabase Authentication bilan himoyalangan

## 📝 Keyingi Qadamlar

1. ✅ Supabase bilan to'liq integratsiya
2. ✅ Authentication (login/register)
3. ✅ Real-time eslatmalar
4. ✅ Push notifications
5. ✅ OpenAI API integratsiyasi
6. ✅ Mobile responsive dizayn
7. ✅ PWA support (offline ishlash)

## 👨‍💻 Ishlab chiqish

\`\`\`bash
npm run dev      # Development
npm run build    # Production build
npm run start    # Production server
npm run lint     # Code linting
\`\`\`

## 📞 Aloqa

Savollar uchun: support@vtocube.uz

---

Vtocube bilan sog'lig'ingizni muhofaza qiling! 💊❤️
