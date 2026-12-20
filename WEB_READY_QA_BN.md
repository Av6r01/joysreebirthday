# Joyshree Birthday Studio · Web-ready QA report

## এই আপডেটে সংশোধিত বিষয়

- জন্মদিনের বয়স সব default display ও copy-তে ১৭ বছর করা হয়েছে।
- আগে browser-এর localStorage বা `gift-config.json`-এ ১৬ বছর save থাকলেও config load করার সময় age ১৭-তে migrate হবে। বাংলা, English, Sweet 16 এবং Banglish বয়স-লেখার পরিচিত variant-ও migration-এ ঠিক করা হয়।
- Story, Hero reveal, VIP Pass এবং birthday chat-এর বয়স একই `gift.age` value থেকে আসে।
- Notes/Scrapbook-এর বাংলা, English ও Banglish copy আলাদা language label-সহ দেখানো হয়।
- Next/Previous, six note dots, keyboard arrow/PageUp/PageDown/Home/End এবং mobile swipe navigation রাখা হয়েছে।
- Page number, progress bar ও current note accessible live state-এ update হয়।
- Book shadow-কে pointer-event থেকে বাদ দিয়ে navigation controls-কে উপরের clickable layer-এ তোলা হয়েছে।
- Page ও direction এক state-এ রাখা হয়েছে, যাতে rapid interaction-এর সময় state mismatch না হয়।
- Desktop spread ও mobile stacked layout-এর জন্য note typography/spacing আলাদা করে fine-tune করা হয়েছে।

## এই প্যাকেজে করা যাচাই

- `defaultGift.age` = 17 এবং source-এর birthday copy-তে পুরোনো ১৬তম/Sweet 16 text নেই; migration pattern ইচ্ছাকৃতভাবে code-এ আছে।
- Notes data-তে ৬টি entry আছে; প্রতিটিতে বাংলা, English ও Banglish text আছে।
- Previous/Next button-এ disabled boundary logic আছে; dots note index-এ navigate করে।
- Local media reference-এর path `public/`-এর সঙ্গে মিলিয়ে যাচাই করা হয়েছে।

## Build verification limitation

এই execution environment-এ `npm ci` timeout করেছে এবং dependency folders অসম্পূর্ণ ছিল। তাই TypeScript build ও Vite production build-কে পাস হয়েছে বলা হচ্ছে না। Local/CI environment-এ চালাও:

```bash
npm ci
npm run typecheck
npm run build
```

Vercel settings: Framework `Vite`, Install `npm ci`, Build `npm run build`, Output `dist`, Root `./`।


## YouTube soundtrack and autoplay
- Supplied video ID is configured as the default soundtrack: `x5jfluo1_Yc`.
- The iframe is mounted automatically when the recipient-facing experience is ready and requests muted autoplay.
- First page interaction outside the music widget asks the player to unmute; a dedicated speaker button is also available.
- Play/Pause commands are wired to the iframe; closing the player pauses playback.
- Direct YouTube link remains available if embedding is disabled or unavailable.
- This is best-effort autoplay. Browser autoplay settings can still block playback, and audible playback cannot be forced before user interaction.

## Verification limit
The modified TSX source was syntax-transpiled and the archive/media paths were checked. A dependency-backed `npm run typecheck`, Vite production build and live YouTube/browser playback test were not completed because dependencies are not installed and the environment's npm network access was unavailable.
