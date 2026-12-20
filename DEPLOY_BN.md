# Joyshree Birthday Studio — Web-ready Vercel package

এই ZIP-এর root-এই Vite project রাখা হয়েছে। আলাদা parent folder-এর ভেতরে ঢুকে project খুঁজতে হবে না। `public/media/`-এ website-এ ব্যবহৃত optimized WebP photo, H.264 MP4 video, poster এবং highlight reel আগে থেকেই আছে। Raw/original media archive এখানে রাখা হয়নি, যাতে deploy package অপ্রয়োজনীয়ভাবে বড় না হয়।

## Vercel build configuration

`vercel.json`-এ configuration আগে থেকেই সেট করা:

- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- Client-side routes: `/album` এবং `/letter`-এর জন্য SPA rewrite
- Node version: `.nvmrc` অনুযায়ী 22

## Existing GitHub repository-তে update

1. ZIP extract করো। এর ভেতরের সব project file (`package.json`, `src`, `public`, `index.html`, `vercel.json` ইত্যাদি) আগের local Git project folder-এ copy/replace করো।
2. আগের project folder-এর `.git` directory মুছবে না।
3. PowerShell-এ project root থেকে চালাও:

```powershell
npm ci
npm run typecheck
npm run build
```

সব command সফল হলে:

```powershell
git add -A
git commit -m "Deploy web-ready Joyshree birthday studio"
git push origin main
```

GitHub `main` branch push হলে Vercel-এর connected project নতুন deployment তৈরি করবে।

## Vercel project settings

Repository: `Av6r01/joysreebirthday`

- Framework: Vite
- Root directory: `./`
- Install: `npm ci`
- Build: `npm run build`
- Output: `dist`

`vercel.json`-এ একই settings দেওয়া আছে, তাই সাধারণত manually আলাদা করে বসাতে হবে না। কোনো environment variable প্রয়োজন নেই।

## Local preview

```powershell
npm run dev
```

Production build পরীক্ষা করতে:

```powershell
npm run build
npm run preview
```

## গুরুত্বপূর্ণ সীমাবদ্ধতা

এই packaging pass-এ npm registry/network timeout হওয়ায় এখানে clean dependency install এবং production build সম্পন্ন করা যায়নি। তাই ZIP structure, source-to-media paths, deploy configuration এবং archive integrity যাচাই করা হয়েছে; Vercel build সফল হয়েছে বলে দাবি করা হচ্ছে না। প্রথম network-enabled machine বা Vercel build-এ `npm ci` ও `npm run build` সফল হওয়া আবশ্যক।

`/edit` route development-only; production recipient-facing website-এ editor route ইচ্ছাকৃতভাবে প্রকাশ করা হয় না।


### YouTube soundtrack and autoplay

The supplied YouTube soundtrack loads automatically when the recipient-facing birthday experience is ready. It requests muted autoplay first. The first tap/click/key interaction outside the music widget asks the player to enable sound, and the speaker button provides a manual sound control. Play/Pause is available in the floating player. If the browser blocks muted autoplay too, press Play. Audible autoplay cannot be forced before a user gesture by website code. See `MUSIC_UPDATE_BN.md` and `AUTOPLAY_BN.md`.
