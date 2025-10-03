document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');
    const toggleBtn = document.getElementById('toggleMode');
    const audio = document.getElementById('player');
    const lyricBox = document.getElementById('lyrics');

    // ---------- Dark mode
    function setDarkMode(isDark) {
        app.classList.toggle('dark-mode', isDark);
        toggleBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
        localStorage.setItem('dark', isDark ? '1' : '0');
    }
    const saved = localStorage.getItem('dark');
    setDarkMode(saved === '1');

    toggleBtn.addEventListener('click', () => {
        setDarkMode(!app.classList.contains('dark-mode'));
    });

    // ---------- Lyrics sync
    let currentIndex = -1;

    function clearLyrics() {
        lyricBox.innerHTML = '';
        currentIndex = -1;
    }

    function showLyric(index) {
        if (index < 0 || !lyrics[index]) { clearLyrics(); return; }
        lyricBox.innerHTML = '';
        const d = document.createElement('div');
        d.className = 'lyric';
        d.textContent = lyrics[index].text;
        lyricBox.appendChild(d);
        void d.offsetWidth; // reflow
        d.classList.add('show');
    }

    function syncLyricsToTime(t) {
        let newIndex = -1;
        for (let i = 0; i < lyrics.length; i++) {
            if (t >= lyrics[i].time) newIndex = i;
            else break;
        }
        if (newIndex !== currentIndex) {
            currentIndex = newIndex;
            if (currentIndex >= 0) showLyric(currentIndex);
            else clearLyrics();
        }
    }

    audio.addEventListener('timeupdate', () => {
        syncLyricsToTime(audio.currentTime);
    });

    audio.addEventListener('seeked', () => {
        syncLyricsToTime(audio.currentTime);
    });

    audio.addEventListener('ended', clearLyrics);
});
