# আপডেট নোট

## Birthday Studio · Age 17 + Notes fix

- Sweet 16 / ১৬তম / ষোলোতম birthday copy-কে ১৭ বছরে উন্নীত করা হয়েছে। Existing browser-saved config-ও load-এর সময় migrate হবে।
- Editor-এ বয়স read-only ১৭ হিসেবে দেখানো হয়, যেন একই release-এ ভুল করে পুরোনো বয়স set না হয়।
- Scrapbook note paging state atomic করা হয়েছে; Next/Previous এবং dot navigation সঠিক page index-এ যায়।
- Book shadow layer button interaction block করতে পারবে না।
- বাংলা, English ও Banglish লেখা আলাদা label ও typography-তে সাজানো হয়েছে।
- Swipe, keyboard paging, page-turn motion, progress indicator এবং mobile stacking রাখা/পরিমার্জন করা হয়েছে।


## YouTube soundtrack update
- Added the supplied YouTube video as the default soundtrack.
- Moved the music player to the shared app layer so it appears on Home, Album and Letter pages and remains mounted during in-site navigation.
- Kept the player out of the editor route and retained the editable YouTube URL field.
- Muted autoplay is requested; the first page interaction requests play + sound. Explicit Play and speaker controls remain available when browser policy blocks autoplay.
- Kept the direct YouTube fallback link. Uploaded local audio still takes precedence over the YouTube link.
- Kept the speaker control visible on mobile.


## Footer credit update

সব public page-এর একেবারে নিচে `a little gift from Avro Roy` credit যোগ করা হয়েছে। এটি shared Footer component-এ আছে, তাই Home, Album এবং Letter page-এ একইভাবে দেখা যাবে।
