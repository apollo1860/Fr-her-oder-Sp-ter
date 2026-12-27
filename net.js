// Verbindung zur Firebase Realtime Database.
//
// rooms/{code}
//   host, created
//   state             schreibt nur der Gastgeber
//   players/{uid}     { name, joined, online }, schreibt jeder für sich (Bots der Gastgeber)
//   answers/{uid}     { round, slot }, schreibt jeder für sich
const FirebaseNet = (() => {
  let db = null;
  let room = null;
  let uid = null;
  let stopWatching = () => {};

  async function connect() {
    if (db) return;
    const again = firebase.apps.length > 0; // zweiter Versuch nach einem Fehler
    if (!again) firebase.initializeApp(FIREBASE_CONFIG);
    const auth = firebase.auth();
    const database = firebase.database();
    if (FIREBASE_CONFIG.emulator && !again) { // nur für Tests am eigenen Rechner
      auth.useEmulator('http://127.0.0.1:9099', { disableWarnings: true });
      database.useEmulator('127.0.0.1', 9000);
    }
    try {
      uid = (await auth.signInAnonymously()).user.uid;
    } catch (error) {
      const off = /configuration-not-found|operation-not-allowed|admin-restricted/.test(error.code);
      throw off ? problem('auth') : error;
    }
    db = database;
  }

  // Was in Firebase noch fehlt: 'auth' (Anmeldung), 'rules' (Regeln), 'database' (keine Antwort).
  const problem = (missing) => Object.assign(new Error(`Firebase: ${missing}`), { missing });

  // Ohne Datenbank würde Firebase endlos weiter versuchen.
  const within = (promise) => Promise.race([
    promise,
    new Promise((_, reject) => { setTimeout(() => reject(problem('database')), 12000); }),
  ]);

  const denied = (error) => /permission.denied/i.test(`${error.code} ${error.message}`);

  // Belegte Codes lehnen die Datenbankregeln ab, dann wird ein anderer probiert.
  async function create(name, state) {
    for (let i = 0; i < 25; i++) {
      const code = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
      const time = firebase.database.ServerValue.TIMESTAMP;
      try {
        await within(db.ref(`rooms/${code}`).set({
          host: uid, created: time, state,
          players: { [uid]: { name, joined: Date.now(), online: true } },
        }));
        return code;
      } catch (error) {
        if (!denied(error)) throw error;
      }
    }
    throw problem('rules'); // so oft hintereinander belegt ist praktisch unmöglich
  }

  // Liefert false, wenn es das Spiel nicht (mehr) gibt.
  async function join(code, name) {
    const ref = db.ref(`rooms/${code}`);
    let snapshot;
    try {
      snapshot = await within(ref.once('value'));
    } catch (error) {
      throw denied(error) ? problem('rules') : error;
    }
    if (!snapshot.child('state').exists()) return false;
    const me = snapshot.child(`players/${uid}`).val();
    await ref.child(`players/${uid}`).set({ name, joined: me?.joined ?? Date.now(), online: true });
    return true;
  }

  function watch(code, callback) {
    stopWatching();
    room = db.ref(`rooms/${code}`);
    const current = room;
    const online = room.child(`players/${uid}/online`);
    const connected = db.ref('.info/connected');
    current.on('value', (snapshot) => callback(snapshot.val()));
    connected.on('value', async (snapshot) => {
      if (!snapshot.val()) return;
      // Nach einem Verbindungsabbruch (Handy gesperrt) wieder anmelden.
      await online.onDisconnect().set(false).catch(() => {});
      online.set(true).catch(() => {});
    });
    stopWatching = () => {
      current.off();
      connected.off();
      online.onDisconnect().cancel().catch(() => {});
      stopWatching = () => {};
    };
  }

  async function leave() {
    const left = room;
    stopWatching();
    if (left) await left.child(`players/${uid}`).remove().catch(() => {});
  }

  async function close() {
    const closed = room;
    stopWatching();
    if (closed) await closed.remove().catch(() => {});
  }

  return {
    connect, create, join, watch, leave, close,
    get uid() { return uid; },
    setState: (state) => room.child('state').set(state),
    rename: (name) => room.child(`players/${uid}/name`).set(name),
    setBot: (id, player) => room.child(`players/${id}`).set(player), // null entfernt ihn
    answer: (round, slot, id = uid) => room.child(`answers/${id}`).set({ round, slot }),
  };
})();

// Dasselbe ohne Server: ein Raum nur auf diesem Gerät, um allein mit Bots zu spielen.
const LocalNet = (() => {
  const uid = 'ich';
  let room = null;
  let callback = () => {};

  // Kopie wie aus der Datenbank, damit niemand versehentlich den Raum selbst ändert.
  const emit = () => callback(room && JSON.parse(JSON.stringify(room)));
  const put = async (key, id, value) => {
    if (!room) return;
    const { [id]: old, ...rest } = room[key];
    room[key] = value ? { ...rest, [id]: value } : rest;
    emit();
  };

  return {
    local: true,
    uid,
    connect: async () => {},
    create: async (name, state) => {
      room = { host: uid, state, players: { [uid]: { name, joined: 0, online: true } }, answers: {} };
      return 'solo';
    },
    watch: (code, fn) => { callback = fn; emit(); },
    close: async () => { callback = () => {}; room = null; },
    setState: async (state) => { if (room) { room.state = state; emit(); } },
    rename: (name) => put('players', uid, { ...room.players[uid], name }),
    setBot: (id, player) => put('players', id, player),
    answer: (round, slot, id = uid) => put('answers', id, { round, slot }),
  };
})();

let Net = FirebaseNet;
