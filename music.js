// Findet zu einem Lied einen 30-Sekunden-Ausschnitt.
// Normalerweise live bei Deezer, Ersatz ist iTunes. Was Deezer nicht hat, steht in previews.js.
// (Auf iPhones leitet Apple die iTunes-Suche in die Musik-App um, dort hilft nur Deezer.)
// Beide Dienste erlauben Browser-Zugriff ohne Schlüssel nur zuverlässig per JSONP.
function jsonp(url, param = 'callback', timeout = 8000) {
  return new Promise((resolve, reject) => {
    const name = `jsonp_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement('script');
    const finish = (fn, value) => {
      clearTimeout(timer);
      script.remove();
      // Eine verspätete Antwort soll keinen Fehler werfen.
      window[name] = () => {};
      fn(value);
    };
    const timer = setTimeout(() => finish(reject, new Error('timeout')), timeout);
    window[name] = (data) => finish(resolve, data);
    script.onerror = () => finish(reject, new Error('network'));
    script.src = `${url}&${param}=${name}`;
    document.head.append(script);
  });
}

const createMusic = (request) => {
  const plain = (text) => text.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/\$/g, 's').replace(/&/g, ' and ')
    .replace(/['’´`.]/g, '').replace(/[^a-z0-9()[\]]+/g, ' ').trim();
  const withoutBrackets = (text) => plain(plain(text).replace(/[([].*?[)\]]/g, ' '));

  // Cover-Versionen, Livemitschnitte und Neuaufnahmen würden das Jahr verfälschen.
  const WRONG_VERSION = /karaoke|tribute|made famous|originally performed|in the style of|im original von|cover ?version|\blive\b|remix|\brmx\b|\bmix\b|club edit|instrumental|acoustic|akustik|unplugged|re ?record|neuaufnahme|neueinspielung|neue version|new version|taylors version|kinderversion|sped up|speed version|slowed|8 bit|\bdemo\b|medley|orchestral|philharmon|symphon|woodstock|a cappella|rework|megamix|inferno version|refreshed|klassik|prolog|\((19|20)\d\d\)|\b(19|20)\d\d version/;

  function pick(song, results) {
    const title = withoutBrackets(song.title);
    const artist = plain(song.artist).replace(/^the /, '');
    const matches = results.filter((r) => {
      const extra = `${plain(r.title)} ${plain(r.album)} ${plain(r.artist)}`
        .replaceAll(plain(song.title), ' ').replaceAll(artist, ' ').replaceAll(song.year, ' ').replace(/(radio|original|single|7) mix/g, ' ');
      const found = withoutBrackets(r.title);
      return r.preview && !WRONG_VERSION.test(extra) && ` ${plain(r.artist).replace(/[()[\]]/g, ' ')} `.includes(` ${artist} `)
        && (found === title || found.startsWith(`${title} `));
    });
    // Am liebsten die Fassung ohne jeden Zusatz im Titel.
    return matches.find((r) => plain(r.title) === plain(song.title)) || matches[0];
  }

  const query = (song) => encodeURIComponent(
    `${song.artist} ${song.title}`.replace(/[()]/g, ' ').replace(/\s+/g, ' '));

  async function itunes(song) {
    const data = await request(`https://itunes.apple.com/search?country=DE&media=music&entity=song&limit=25&term=${query(song)}`);
    return pick(song, data.results.map((r) => ({
      title: r.trackName || '', artist: r.artistName || '', album: r.collectionName || '',
      preview: r.previewUrl, cover: (r.artworkUrl100 || '').replace('100x100', '400x400'),
      year: Number((r.releaseDate || '').slice(0, 4)),
    })));
  }

  async function deezer(song) {
    const data = await request(`https://api.deezer.com/search?output=jsonp&limit=25&q=${query(song)}`);
    return pick(song, (data.data || []).map((r) => ({
      title: r.title, artist: r.artist.name, album: r.album.title,
      preview: r.preview, cover: r.album.cover_big,
    })));
  }

  // Liefert {preview, cover}, null (Lied nicht gefunden) oder wirft (kein Netz).
  async function search(song) {
    let failures = 0;
    for (const source of [deezer, itunes]) {
      try {
        const hit = await source(song);
        if (hit) return { preview: hit.preview, cover: hit.cover };
      } catch { failures++; }
    }
    if (failures === 2) throw new Error('offline');
    return null;
  }

  const find = async (song) => {
    const known = typeof PREVIEWS !== 'undefined' && PREVIEWS[song.id];
    return known ? { preview: known[0], cover: known[1] } : search(song);
  };

  return { find, search, itunes, deezer };
};

const Music = createMusic(jsonp);
