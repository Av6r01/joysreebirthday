# Joyshree Birthday Studio — শুরু করার গাইড

এই ZIP-এর root-এ সরাসরি website project রাখা হয়েছে। Extract করার পর একই folder-এ `package.json`, `src/`, `public/`, `package-lock.json` এবং `vercel.json` থাকবে।

## ১. প্রয়োজন

- Windows 10/11 ও PowerShell
- Node.js 22
- npm dependency install করার জন্য internet connection

## ২. Local-এ website চালানো

ZIP extract করে extracted folder-এ PowerShell খোলো। তারপর:

```powershell
npm ci
npm run dev
```

Vite যে local URL দেখাবে সেটি browser-এ খোলো, সাধারণত `http://localhost:5173/`।

## ৩. Website-এ যা আছে

- Hero section, birthday headline, opening note এবং selected portrait photo
- Bengali birthday wish, scrapbook, memory gallery ও birthday letter
- ২৬টি optimized WebP photo
- ৭টি portrait MP4 video এবং silent highlight reel; visitor Play না করলে video শুরু হয় না
- Timeline, cake interaction, short messages, four visual themes
- `/album` এবং `/letter` subpages
- Reha — Vanshh local MP3 soundtrack; YouTube video panel ছাড়া website-এর ভেতরেই compact player
- Development-only `/edit` local editor

## ৪. Editor সম্পর্কে

Local development server চালু থাকলে `http://localhost:5173/edit` থেকে text, theme, photo ও audio পরিবর্তন করা যায়। এটি browser-এর local storage/IndexedDB-তে কাজ করে, কোনো shared online admin panel নয়। Production website-এ `/edit` ইচ্ছাকৃতভাবে বন্ধ থাকে। Video upload/reorder/caption editing এখনো editor-এ নেই।

## ৫. Build পরীক্ষা

```powershell
npm run typecheck
npm run build
npm run preview
```

`npm ci` আগে সফল হতে হবে। `npm run build` TypeScript validation এবং Vite production build চালায়।

## ৬. GitHub ও Vercel deploy

এই package existing repository `Av6r01/joysreebirthday`-তে update করার জন্য প্রস্তুত। Extract করা project-এর ফাইলগুলো আগের local Git project folder-এ replace করো, কিন্তু `.git` folder মুছবে না। এরপর:

```powershell
git add -A
git commit -m "Deploy web-ready Joyshree birthday studio"
git push origin main
```

Vercel-এর সঙ্গে GitHub repository connected থাকলে push-এর পর নতুন deployment শুরু হবে। `vercel.json`-এ install command, build command, output directory এবং SPA route rewrite আগে থেকেই দেওয়া আছে। বিস্তারিত [DEPLOY_BN.md](./DEPLOY_BN.md) দেখো।

## ৭. Media ও privacy

Website-এর ব্যবহৃত optimized photo/video `public/media/`-এ আছে। Deploy হলে এগুলো public URL-এ পাওয়া যাবে। শুধু প্রকাশের অনুমতি আছে এমন media ব্যবহার করো। Audio default-এ বন্ধ; কোনো audio source না থাকলে music player বাজবে না।

## ৮. যাচাইয়ের সীমা

এই packaging pass-এ source-to-media path, archive contents, ৩৪টি image integrity এবং ৮টি MP4 full decode check পাস করেছে। কিন্তু npm registry/network timeout-এর কারণে এই environment-এ `npm ci`, পূর্ণ TypeScript build, Vite production build এবং real-browser desktop/mobile QA সম্পন্ন হয়নি। তাই deploy-এর আগে local machine বা Vercel-এ clean install/build সফল হওয়া জরুরি।
