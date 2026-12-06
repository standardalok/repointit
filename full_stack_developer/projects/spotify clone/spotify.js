// ---------- Song: one song's data ----------
class Song {
    constructor({ title, cover, song, singer }) {
        this.title = title;
        this.cover = cover;
        this.src = song;
        this.singer = singer;
    }
}

// ---------- Playlist: holds all songs ----------
class Playlist {
    constructor(songDataArray) {
        this.songs = songDataArray.map(data => new Song(data));
    }

    get(index) {
        return this.songs[index];
    }

    get length() {
        return this.songs.length;
    }
}

// ---------- PlayerUI: everything that touches the DOM ----------
class PlayerUI {
    constructor() {
        this.cardImages = document.querySelectorAll(".Daily_mix_content_image img");
        this.cardTitles = document.querySelectorAll(".Daily_mix_content_message");
        this.cardButtons = document.querySelectorAll(".Daily_mix_content_image button");
        this.currentImg = document.querySelector("#current_song_name_1 img");
        this.currentName = document.querySelector("#Current_song_name_real");
        this.currentSinger = document.querySelector("#Current_singer_name_real");
    }

    renderCards(songs) {
        songs.forEach((song, i) => {
            if (!this.cardImages[i]) return;       // safety: fewer cards than songs
            this.cardImages[i].src = song.cover;
            this.cardTitles[i].textContent = song.title;
        });
    }

    showCurrent(song) {
        this.currentImg.src = song.cover;
        this.currentName.textContent = song.title;
        this.currentSinger.textContent = song.singer;
    }

    setActiveButton(index) {
        this.cardButtons.forEach((btn, i) => {
            btn.classList.toggle("ganja_lover_2", i === index);
        });
    }
}

// ---------- MusicPlayer: controls audio + connects Playlist and UI ----------
class MusicPlayer {
    constructor(playlist, ui) {
        this.playlist = playlist;
        this.ui = ui;
        this.audio = new Audio();
        this.currentIndex = -1;
    }

    init() {
        this.ui.renderCards(this.playlist.songs);
    }

    // index is 0-based
    selectSong(index) {
        const song = this.playlist.get(index);
        if (!song) return;

        this.audio.pause();
        this.audio.src = song.src;
        this.audio.play();

        this.currentIndex = index;
        this.ui.showCurrent(song);
        this.ui.setActiveButton(index);
    }

    pause() {
        this.audio.pause();
    }

    next() {
        this.selectSong((this.currentIndex + 1) % this.playlist.length);
    }

    previous() {
        const prev = (this.currentIndex - 1 + this.playlist.length) % this.playlist.length;
        this.selectSong(prev);
    }
}

// ---------- Data ----------
const base = "/full_stack_developer/projects/spotify clone/";

const songData = [
    { title: "song1",  cover: base + "20_Pastel_Haze.jpg",       song: "songs/audio1.mp3",  singer: "singer_1" },
    { title: "song2",  cover: base + "09_Cyber_Dystopia.jpg",    song: "songs/audio2.mp3",  singer: "singer_2" },
    { title: "song3",  cover: base + "12_Wildflower.jpg",        song: "songs/audio3.mp3",  singer: "singer_3" },
    { title: "song4",  cover: base + "06_Summer_Breeze.jpg",     song: "songs/audio4.mp3",  singer: "singer_4" },
    { title: "song5",  cover: base + "16_Dream_State.jpg",       song: "songs/audio5.mp3",  singer: "singer_5" },
    { title: "song6",  cover: base + "12_Wildflower.jpg",        song: "songs/audio6.mp3",  singer: "singer_6" },
    { title: "song7",  cover: base + "02_Rainy_Window.jpg",      song: "songs/audio7.mp3",  singer: "singer_7" },
    { title: "song8",  cover: base + "06_Summer_Breeze.jpg",     song: "songs/audio8.mp3",  singer: "singer_8" },
    { title: "song9",  cover: base + "05_Starlight_Odyssey.jpg", song: "songs/audio9.mp3",  singer: "singer_9" },
    { title: "song10", cover: base + "04_Electric_Pulse.jpg",    song: "songs/audio10.mp3", singer: "singer_10" },
    { title: "song11", cover: base + "03_Neon_Hustle.jpg",       song: "songs/audio11.mp3", singer: "singer_11" },
    { title: "song12", cover: base + "01_Midnight_Drive.jpg",    song: "songs/audio12.mp3", singer: "singer_12" },
    { title: "song13", cover: base + "07_Velvet_Smoke.jpg",      song: "songs/audio13.mp3", singer: "singer_13" },
    { title: "song14", cover: base + "08_Acoustic_Echoes.jpg",   song: "songs/audio14.mp3", singer: "singer_14" },
    { title: "song15", cover: base + "09_Cyber_Dystopia.jpg",    song: "songs/audio15.mp3", singer: "singer_15" },
    { title: "song16", cover: base + "10_Neon_Candy.jpg",        song: "songs/audio16.mp3", singer: "singer_16" },
    { title: "song17", cover: base + "20_Pastel_Haze.jpg",       song: "songs/audio17.mp3", singer: "singer_17" },
];

// ---------- Start the app ----------
const player = new MusicPlayer(new Playlist(songData), new PlayerUI());
player.init();

// ---------- Optional: keeps your old HTML onclick="select_song(1)" working ----------
// Old function was 1-based (select_song(1) = first song), so we subtract 1.
function select_song(index) {
    player.selectSong(index - 1);
}