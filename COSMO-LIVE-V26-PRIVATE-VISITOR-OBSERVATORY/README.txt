COSMO V12 — expanded interactive archive.
Added:
- A larger VOID RADIO / NOW PLAYING section.
- The now-playing UI syncs with the embedded YouTube player: title, current time, duration and play/pause state update from the IFrame API.
- Animated equalizer while playing.
- Six new COSMO system modules with icons.
- Music status mirrors into the page.
- Character remains removed.
- Discord presence endpoint remains ready; backend should return {"online":true/false}.
The YouTube IFrame API officially exposes getVideoData(), getCurrentTime(), getDuration() and player state events, so the site can mirror the embedded player's current track/state. See Google Developers: https://developers.google.com/youtube/iframe_api_reference
