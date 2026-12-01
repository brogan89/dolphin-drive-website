// Edit this file to update the site. No build step: commit and push, GitHub Pages does the rest.

// Shows: date is local NZ time, "YYYY-MM-DDTHH:MM". Each show disappears 24 hours after it starts;
// with none left, the Shows section and its nav link hide themselves.
// link is optional (tickets / Facebook event).
window.SHOWS = [
  {
    date: "2026-11-28T20:00",
    title: "Before The Wrecking Ball pt5 (Finale)",
    venue: "Nirvara Lounge",
    city: "Hamilton",
    link: ""
  }
];

// Music. Each single gets an embedded Spotify player.
// spotifyTrack = the ID from the track's share link: open.spotify.com/track/<ID>
window.SINGLES = [
  { title: "Day Drinking", blurb: "Count us in! We're day drinking!", cover: "assets/img/day-drinking.jpg", spotifyTrack: "5WrXErjuQPLsifnYxm6zQK" },
  { title: "Tango", blurb: "So in love that I could tango!", cover: "assets/img/tango.jpg", spotifyTrack: "6rz2kQ3eJBNOxC35NOLvTF" }
];

// Demos, shown on the /demos page in this order.
// Put the .mp3 in assets/audio/demos/ and add a line here.
window.DEMOS = [
  { title: "Not Alone", file: "not-alone.mp3" },
  { title: "Superstar", file: "superstar.mp3" },
  { title: "Breakdown", file: "breakdown.mp3" },
  { title: "To The Moon and Back", file: "to-the-moon-and-back.mp3" },
  { title: "Covered In Flies", file: "covered-in-flies.mp3" },
  { title: "Find My Own Way Home", file: "find-my-own-way-home.mp3" },
  { title: "Deep In Cider", file: "deep-in-cider.mp3" },
  { title: "Moans of Existence", file: "moans-of-existence.mp3" },
  { title: "Live 4eva", file: "live-4eva.mp3" },
  { title: "Death Grip", file: "death-grip.mp3" },
  { title: "Dance The Night Away", file: "dance-the-night-away.mp3" },
  { title: "The Colours The Magic", file: "the-colours-the-magic.mp3" },
  { title: "Ounce of Love", file: "ounce-of-love.mp3" }
];

// Videos. youtube = the ID from the share link: youtu.be/<ID>
window.VIDEOS = [
  { title: "Dolphin Drive Live @ Nivara Lounge", youtube: "iDS9a-jkKvw" }
];

// Photos: one entry per show, newest first. Every photo in the carousel is captioned with its show.
// Put the files in assets/img/gallery/<folder>/ and list them in photos.
window.PHOTO_SETS = [
  {
    show: "Before The Wrecking Ball Finale", where: "Nivara Lounge, Hamilton", date: "28 Nov 2026",
    credit: "Aaron Christiansen / MuzicNZ", folder: "2026-11-28",
    link: "https://www.muzic.nz/gallery/dolphin-drive-nivara-lounge-hamilton-28-11-2026/",
    photos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg"]
  },
  {
    show: "Before The Wrecking Ball Part 4", where: "Nivara Lounge, Hamilton", date: "4 Sep 2026",
    credit: "Halvz Photography / MuzicNZ", folder: "2026-09-04",
    link: "https://www.muzic.nz/gallery/dolphin-drive-before-the-wrecking-ball-part-4-nivara-lounge-hamilton-04-09-2026/",
    photos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg"]
  },
  {
    show: "Before The Wrecking Ball Part 3", where: "Nivara Lounge, Hamilton", date: "4 Jul 2025",
    credit: "Aaron Christiansen / MuzicNZ", folder: "2025-07-04",
    link: "https://www.muzic.nz/gallery/dolphin-drive-before-the-wrecking-ball-part-3-nivara-lounge-hamilton-04-07-2025/",
    photos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg"]
  },
  {
    show: "Before The Wrecking Ball Part 2", where: "Nivara Lounge, Hamilton", date: "23 May 2025",
    credit: "MuzicNZ", folder: "2025-05-23",
    link: "https://www.muzic.nz/gallery/dolphin-drive-before-the-wrecking-ball-part-2-nivara-lounge-hamilton-23-05-2025/",
    photos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg"]
  }
];
