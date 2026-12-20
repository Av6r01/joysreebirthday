# Joyshree Birthday Studio — Bug Fix ও Animation Update

**আপডেট:** ২১ ডিসেম্বর ২০২৬  
**Source:** `source/birthday-studio/`

## কী কী পরিবর্তন করা হয়েছে

### ১. Animation ও visual effects

- Hero background-এ ধীর ambient drift, featured photo-তে float effect এবং decorative star-এ subtle pulse যোগ করা হয়েছে।
- Birthday music চলার সময় player disc ঘোরে; mobile navigation menu খোলার সময় entrance animation হয়।
- Video highlight card ও প্রতিটি video card scroll-এ fade/slide reveal হয়; hover-এ card lift effect আছে।
- Album ও Letter subpage-এর intro animation যোগ হয়েছে।
- Button press, video card hover, photo focus এবং footer interaction-এর feedback উন্নত করা হয়েছে।
- আগে থেকেই থাকা Curtain, Hero heading, SectionTitle, PhotoWall, Scrapbook, Letter, VIP Pass, Cake ও Chat-এর Framer Motion/CSS interactions রাখা হয়েছে।
- OS/browser-এর `prefers-reduced-motion` accessibility preference সম্মান করা হয়। এই setting চালু থাকলে কিছু motion স্বাভাবিকভাবেই কমে বা বন্ধ হয়।

### ২. Button ও interaction fixes

- Photo lightbox-এর close `X` button-এ কার্যকর click handler যোগ করা হয়েছে। Background click এবং Escape key দিয়েও lightbox বন্ধ হয়; open থাকা অবস্থায় body scroll lock হয়, বন্ধ হলে আগের scroll setting ফিরে আসে।
- Scrapbook ও Magazine-এর controls এবং Letter/Photo-এর motion buttons-এ স্পষ্ট `type="button"` দেওয়া হয়েছে। সব ২৯টি button-এর type ও click handler static audit-এ পরীক্ষা করা হয়েছে।
- Footer-এর back-to-top link Album/Letter route থেকেও মূল page-এর `#top`-এ ফেরে; route change-এ scroll manager hash target বা নতুন page-এর top-এ scroll করে।
- Hero photo fallback এখন editor থেকে IndexedDB-তে upload করা ছবির object URL-ও ব্যবহার করতে পারে।
- Scrapbook ও Magazine-এর page/landscape controls-এ আগের navigation behavior রাখা হয়েছে; button semantics পরিষ্কার করা হয়েছে।

### ৩. Reliability ও error handling

- Birthday countdown-এ configured birthday date-এর বছর পেরিয়ে গেলেও পরবর্তী recurring birthday সঠিকভাবে হিসাব হয়; জন্মদিনের দিনেই “আজ জন্মদিন” দেখায়।
- Curtain intro-তে sessionStorage block হলে open/skip button আর আটকে থাকে না।
- Cake-এর microphone action secure context/API support যাচাই করে; permission বা browser failure হলে manual candle button ব্যবহার করা যায়। Safari-এর `webkitAudioContext` fallback রাখা হয়েছে। Manual candle button চাপলে running microphone-ও বন্ধ হয়।
- Music player source বদলালে পুরোনো playback state reset হয়; play/load error হলে বাংলায় error message দেখায়।
- IndexedDB transaction শেষ হলে database connection বন্ধ হয়। Async media load চলার সময় page/unmount হলে নতুন object URL তৈরি না করে stale URL leak প্রতিরোধ করা হয়েছে।
- Audio replace করার সময় নতুন file আগে save হয়; save ব্যর্থ হলে পুরোনো audio মুছে যায় না।
- Editor-এ photo remove, audio clear এবং local reset ব্যর্থ হলে unhandled promise না রেখে user-facing notice দেখায়; local reset-এ IndexedDB media-ও clear হয়।
- Age ও birthday date-এর কিছু hard-coded display value configuration থেকে dynamic করা হয়েছে।
- Source root-এ matching `package-lock.json` যোগ করা হয়েছে; এর root dependencies `package.json`-এর সঙ্গে মেলে।

## এই pass-এ সম্পন্ন checks

- ৩১টি TypeScript/TSX file syntax parse/transpile: **০ syntax diagnostic**।
- CSS parser: **৬৫৫ rules, ২,৩৭৮ declarations**, parse error নেই।
- ৭৫টি relative source import: **০ missing import**।
- ৪২টি `/media/...` source reference: **০ missing asset**।
- ২৯টি native/motion button: **০ missing explicit button type**, সবগুলোতে click handler আছে।
- `public/media/`-এ মোট **৪২টি** public media file পাওয়া গেছে।
- ৩৪টি WebP/JPEG/PNG image file integrity check-এ error পাওয়া যায়নি।
- ৮টি MP4 file `ffmpeg` দিয়ে full decode করা হয়েছে; কোনো decode error পাওয়া যায়নি। Browser playback/controls test তবু আলাদা করে করা হয়নি।
- `package-lock.json`-এর root dependencies/devDependencies `package.json`-এর সঙ্গে মেলে।

## যেগুলো এই environment-এ যাচাই করা যায়নি

npm dependency install registry/network failure-এ সম্পন্ন হয়নি (`npm ci --offline`-এ প্রয়োজনীয় package cache miss; আগের online attempt-এ registry DNS timeout ছিল)। তাই:

- পূর্ণ `npm run typecheck` সফল হয়েছে বলা যাচ্ছে না।
- `npm run build` বা `npm run preview` চালানো যায়নি।
- বাস্তব browser-এ desktop/mobile visual QA, animation playback, audio permission, lightbox keyboard focus এবং deployed route পরীক্ষা করা হয়নি।

তাই source-level syntax, imports, assets ও button audit পাস করলেও একে এখনই fully build-verified বা bug-free বলা যাবে না। Network-সহ Windows PC-তে project folder খুলে নিচের commands চালাতে হবে:

```powershell
npm ci
npm run typecheck
npm run build
npm run preview
```

এরপর `/`, `/album` এবং `/letter` desktop ও mobile browser-এ পরীক্ষা করতে হবে। `/edit` শুধু development mode-এ available; production build-এ এটি ইচ্ছাকৃতভাবে বন্ধ। এই ZIP পরিবর্তন করে তৈরি করা হয়েছে, GitHub repository বা Vercel deployment নিজে থেকে পরিবর্তন করা হয়নি।


## সর্বশেষ local music ও language update

- Supplied Reha — Vanshh MP3 `public/audio/reha-vanshh.mp3`-এ bundle করা হয়েছে।
- Visitor-facing YouTube iframe, embed panel ও YouTube open link সরানো হয়েছে।
- Home, Album ও Letter route-এ একই local audio player থাকবে; route navigation-এ track restart হওয়ার কথা নয়।
- Muted autoplay request, first interaction-এ sound enable, Play/Pause এবং Sound control রয়েছে।
- Mobile view-তে Play ও Sound button দুটোই visible; player width ছোট screen-এ fit করে।
- Default track editor export ZIP-এ `audio/` folder-সহ include হয়। Custom uploaded audio default track-কে replace করতে পারে।
- Non-caption UI copy-তে English ও natural Banglish ব্যবহার করা হয়েছে; photo/video captions এবং birthday letter/greetings বাংলায় রাখা হয়েছে।
- Source syntax, archive, media reference ও production build-এর ফল আলাদাভাবে `WEB_READY_QA_BN.md`-এ উল্লেখ করা হয়েছে।
