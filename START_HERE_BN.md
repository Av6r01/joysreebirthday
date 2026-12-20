# Birthday Surprise Studio: শুরু করার গাইড

এই project-টি React + TypeScript + Vite দিয়ে তৈরি করা static birthday microsite। এখানে visitor-এর জন্য আলাদা experience এবং আপনার জন্য browser-based editor আছে। এটি reference website-এর compiled HTML কপি নয়; reference-গুলো থেকে interaction ও layout-এর ধারণা নিয়ে নতুন component-based implementation করা হয়েছে।

## ১. Project-এ কী কী আছে

| Route | কাজ |
|---|---|
| `/` | মূল birthday experience: curtain intro, age reveal, hero, reasons, photo wall, scrapbook, gallery, timeline, magazine cover, nickname cards, letter, VIP pass, cake এবং chat |
| `/album` | আলাদা photo-memory / scrapbook page |
| `/letter` | Letter, VIP pass, chat ও cake-সহ আলাদা keepsake page |
| `/edit` | নিজের তথ্য, লেখা, theme, photo ও soundtrack edit করার Studio |

Editor-এর changes একই browser-এ autosave হয়। `/edit`-এ পরিবর্তন করলেই Vercel-এর deployed website বদলে যায় না। Publish করার জন্য export ZIP-এর config ও media project-এর `public/`-এ বসিয়ে build/deploy করতে হবে।

## ২. Windows 11-এ চালানো

Node.js 22 LTS বা সমমানের supported Node version install করুন। তারপর ZIP extract করে PowerShell-এ project folder-এ যান:

```powershell
cd "C:\Path\To\birthday-studio"
npm install
npm run dev
```

টার্মিনালে Vite যে local URL দেখাবে সেটি browser-এ খুলুন। সাধারণত:

```text
http://localhost:5173/
http://localhost:5173/edit
```

## ৩. Editor ব্যবহার

`/edit` খুলে ধারাবাহিকভাবে:

1. Recipient name, age, birthday date, headline ও subtitle ঠিক করুন।
2. Rose, Lavender, Peach অথবা Midnight theme বেছে নিন।
3. নিজের photos upload করুন। JPG, PNG ও WEBP ব্যবহার করুন; প্রতি photo সর্বোচ্চ 12 MB। প্রতিটি ছবির caption edit করা যায়।
4. Intro text, letter, five reasons, timeline chapters এবং chat messages নিজের মতো লিখুন।
5. চাইলে audio upload করুন। সর্বোচ্চ 25 MB। গান visitor নিজে Play না করা পর্যন্ত শুরু হবে না।
6. Preview খুলে desktop ও mobile দুই জায়গায় পরীক্ষা করুন।
7. **Export deployment ZIP** চাপুন।

Photo wall-এর card visitor mouse/touch দিয়ে drag করতে পারবে। Gallery-র photo click করলে বড় lightbox-এ খুলবে। Scrapbook page navigation, magazine photo navigation ও portrait/landscape toggle, VIP pass flip, letter open/close, chat replay, cake candle interaction এবং optional microphone blow detection আছে।

## ৪. Export করা content deploy করা

Editor একটি `birthday-deployment-package.zip` ডাউনলোড করবে। ZIP extract করলে `gift-config.json`, `media/` এবং `DEPLOY-INSTRUCTIONS.txt` পাবেন।

এই project-এর root-এ:

- `gift-config.json` কপি করুন `public/gift-config.json` হিসেবে।
- Export ZIP-এর `media/` folder কপি করুন `public/media/` হিসেবে।
- বিদ্যমান ফাইল overwrite করতে বললে নতুন export-এর ফাইল দিয়ে replace করুন।

তারপর PowerShell-এ:

```powershell
npm run typecheck
npm run build
npm run preview
```

Preview ঠিক থাকলে GitHub repository-তে project push করুন এবং Vercel-এ repository import করুন। Build settings:

```text
Framework Preset: Vite
Install Command: npm install
Build Command: npm run build
Output Directory: dist
```

কোনো environment variable বা database দরকার নেই। `vercel.json` client-side route refresh-কে `index.html`-এ ফেরত পাঠায়।

## ৫. AI coding tool / v0 / অন্য builder-এর সঙ্গে কাজ

যে tool code edit করতে পারে সেখানে পুরো `birthday-studio` project import/upload করুন। শুধু live website URL দিয়ে কাজ করালে tool অনেক সময় existing data model, IndexedDB এবং export logic বাদ দিয়ে নতুন static mockup বানিয়ে ফেলে। তাই tool-কে অবশ্যই existing files edit করতে বলুন, blank project থেকে নতুন করে বানাতে নয়।

`BUILD_WITH_AI.md`-তে master prompt, visual-only improvement prompt, নতুন section যোগ করার prompt এবং pre-deployment QA prompt দেওয়া আছে। একবারে একটি task দিন। প্রতিটি change-এর পর `npm run typecheck` ও `npm run build` চালাতে বলুন।

## ৬. গুরুত্বপূর্ণ সীমাবদ্ধতা ও নিরাপত্তা

- এটি static frontend; কোনো backend, login, database, analytics বা server-side upload নেই। Unique share-session URL-ও তৈরি করে না।
- Editor-এর autosave কেবল সেই browser/device-এ থাকে। অন্য visitor-এর browser-এ local edits দেখা যাবে না।
- `/edit` route public deployment-এ থাকলে URL জানা visitor editor interface খুলতে পারে, কিন্তু তার changes নিজের browser-এ সীমিত থাকে এবং public site-এ publish হয় না। একেবারে public editor না চাইলে deploy-এর আগে `src/App.tsx` থেকে `/edit` route সরিয়ে দিন।
- Upload করা ছবি ও গান deploy-এর পর public URL-এ পাওয়া যাবে। ব্যক্তিগত ছবি বা copyrighted music ব্যবহার করার আগে প্রকাশের অনুমতি নিশ্চিত করুন।
- Reference ZIP-এর portrait images ও downloaded demo-assets project-এ default হিসেবে রাখা হয়নি, কারণ সেগুলোর owner/redistribution permission যাচাই করা যায়নি। নিজের অনুমতিপ্রাপ্ত ছবি ব্যবহার করুন।
- Browser autoplay policy-এর কারণে audio visitor-এর click ছাড়া চালু হবে না।
- Microphone candle interaction কেবল permission, HTTPS/localhost এবং browser support থাকলে কাজ করবে। Manual button সবসময় বিকল্প হিসেবে আছে।

## ৭. Release checklist

- [ ] নাম, বয়স, তারিখ ও pronoun/text ঠিক আছে
- [ ] নিজের ছবি এবং caption সঠিক
- [ ] Letter, reasons, chapters ও chat-এর সব লেখা personal করা হয়েছে
- [ ] Audio file permission-cleared এবং Play/Pause কাজ করছে
- [ ] `/`, `/album`, `/letter`, `/edit` ঠিকমতো খুলছে
- [ ] 320px, 390px mobile এবং desktop width-এ clipping/overflow নেই
- [ ] Photo drag, lightbox, scrapbook, VIP flip, letter, chat replay ও cake test করা হয়েছে
- [ ] `gift-config.json` ও `public/media/` নতুন export থেকে এসেছে
- [ ] `npm run typecheck` এবং `npm run build` সফল
- [ ] Vercel deployment private/incognito tab এবং দ্বিতীয় device-এ পরীক্ষা করা হয়েছে
