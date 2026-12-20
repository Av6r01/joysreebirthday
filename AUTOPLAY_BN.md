# অটো-প্লে ও শব্দ চালুর নিয়ম

- Public website-এর Home (`/`), Album (`/album`) এবং Letter (`/letter`) সব পেজে একই shared music player থাকবে।
- Website config load হলে YouTube player muted autoplay শুরু করার চেষ্টা করবে।
- Music widget-এর বাইরে প্রথম tap/click বা keyboard interaction-এ player-কে play এবং sound চালুর command পাঠানো হয়।
- Browser sound autoplay আটকে দিলে নিচের Play এবং speaker button দিয়ে visitor নিজে চালু করতে পারবে। Mobile-এও speaker button দেখা যায়।
- পেজ বদলালে player unmount হয় না, তাই site-এর ভিতরে navigation করলে গান নতুন করে শুরু হওয়ার কথা নয়।
- YouTube embed unavailable হলে direct YouTube link ব্যবহার করা যাবে।

## কেন প্রথমে muted?

আধুনিক browser সাধারণত visitor-এর interaction ছাড়া শব্দসহ autoplay আটকায়। Website code দিয়ে এই restriction bypass করা যায় না। তাই প্রথমে muted autoplay request, পরে visitor interaction-এ sound চালুর চেষ্টা রাখা হয়েছে। YouTube embedding permission, regional/network restriction বা browser setting-এর কারণে playback তবু block হতে পারে।
