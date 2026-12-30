class Component extends DCLogic {
  constructor(...args) {
    super(...args);
    const p = this.props || {};
    this.I = {
      dumbbell: 'M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11',
      activity: 'M22 12h-4l-3 9L9 3l-3 9H2',
      droplet: 'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z',
      wind: 'M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2',
      book: 'M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z',
      chat: 'M7.9 20A9 9 0 1 0 4 16.1L2 22z',
      mail: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM22 7l-10 6L2 7',
      file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
      list: 'M3 17l2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8',
      moon: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z',
      sun: 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4',
      today: 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20zM8.5 12l2.5 2.5 4.5-5',
      stats: 'M21.2 15.9A10 10 0 1 1 8 2.8M22 12A10 10 0 0 0 12 2v10z',
      cal: 'M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 10h18',
      briefcase: 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM2 12h20',
      heart: 'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z',
      timer: 'M10 2h4M12 14l3-3M12 22a8 8 0 1 0 0-16a8 8 0 1 0 0 16z',
      target: 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20zM12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12zM12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z',
      code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
      pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
      leaf: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.1-6',
      pin: 'M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12zM12 7a3 3 0 1 0 0 6a3 3 0 1 0 0-6z',
      ban: 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20zM4.9 4.9l14.2 14.2',
      trend: 'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',
      down: 'M22 17l-8.5-8.5-5 5L2 7M16 17h6v-6',
      flat: 'M5 12h14',
      trophy: 'M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8M18 2H6v7a6 6 0 0 0 12 0z',
      sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM5 3v4M3 5h4M19 17v4M17 19h4'
    };
    this.CAT_ICON = { sport: 'dumbbell', work: 'briefcase', study: 'book', health: 'heart' };
    this.photos = {};
    // Версія застосунку й список змін: нову версію дописуйте першою в цей список.
    this.CHANGELOG = [
      { v: '2.0', date: '30 грудня 2026', items: ['Нагадування зберегти резервну копію, якщо її давно не робили', 'Легка вібрація, коли ціль виконано, і довша, коли закрито весь день', 'Мрію можна позначити як здійснену'] },
      { v: '1.9', date: '29 грудня 2026', items: ['Новий розділ «Мрії» у вкладці «Цілі»: велике фото й текст без жодних цифр', 'Фото й текст можна додати одразу під час створення цілі, і вони зʼявляються на картці', 'Кількість і одиниця в цілі на термін тепер необовʼязкові: без них ціль збережеться як мрія'] },
      { v: '1.8', date: '29 грудня 2026', items: ['Фото й текст у цілі: додайте картинку мрії й нотатку під нею (олівець → «Фото й текст»)', 'Фото стискаються, щоб не забивати памʼять, і потрапляють у резервну копію'] },
      { v: '1.7', date: '29 грудня 2026', items: ['Кроки всередині цілі: розбийте ціль на підпункти, кожен зі своєю галочкою', 'Серія для кожної цілі: скільки днів поспіль її виконано', 'Порядок цілей: у режимі редагування перетягніть картку за ручку'] },
      { v: '1.6', date: '27 грудня 2026', items: ['Ціль можна прибрати свайпом вліво, а потім повернути кнопкою «Повернути»'] },
      { v: '1.5', date: '27 грудня 2026', items: ['Номер версії й список змін унизу вкладки «Історія»'] },
      { v: '1.4', date: '27 грудня 2026', items: ['Практичніші готові цілі для роботи й навчання'] },
      { v: '1.3', date: '27 грудня 2026', items: ['Резервна копія прогресу у файл і відновлення з файлу', 'Браузер не стирає дані застосунку', 'Застосунок відкривається, навіть коли сайт тимчасово недоступний'] },
      { v: '1.2', date: '27 грудня 2026', items: ['Готові вправи стали цілями з кількістю', 'Мету можна вписати ще до додавання цілі'] },
      { v: '1.1', date: '27 грудня 2026', items: ['Виправлено підрахунки й запис кількості', 'Можна записати більше, ніж мета, і змінити мету будь-коли', 'Оновлення приходять на телефон самі'] },
      { v: '1.0', date: '26 грудня 2026', items: ['Перша версія: щоденні цілі, цілі на термін, статистика, тиждень та історія', 'Темна й світла тема, робота без інтернету'] }
    ];
    this.VERSION = this.CHANGELOG[0].v;
    this.cid = 0;
    this.CATS = { sport: 'Спорт', work: 'Робота', study: 'Навчання', health: 'Здоровʼя' };
    this.ORDER = ['sport', 'work', 'study', 'health'];
    this.WD = ['Неділя', 'Понеділок', 'Вівторок', 'Середа', 'Четвер', 'Пʼятниця', 'Субота'];
    this.WS = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    this.MG = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
    this.MN = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];
    this.MS = ['січ.', 'лют.', 'бер.', 'квіт.', 'трав.', 'черв.', 'лип.', 'серп.', 'вер.', 'жовт.', 'лист.', 'груд.'];
    this.C_BIG = 697.43; this.C_CAT = 175.93; this.C_SUM = 207.35; this.C_CAL = 97.39;
    const n = new Date();
    this.today = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    this.BACK = 400;
    this.STORE = 'habit-tracker-v1';
    const saved = this.load();
    this.history = saved && saved.history ? saved.history : {};
    let savedTasks = saved && Array.isArray(saved.tasks) ? saved.tasks.map((t) => this.migrateTask(t)) : null;
    if (saved && savedTasks && saved.date !== this.key(this.today)) {
      try { localStorage.setItem(this.STORE + '-prev', localStorage.getItem(this.STORE)); } catch (e) {}
      const past = this.todayData(savedTasks);
      if (past.has && saved.date) this.history[saved.date] = past;
      savedTasks = savedTasks.map((t) => this.resetTask(t));
    }
    try {
      const refs = {};
      (savedTasks || []).concat(saved && Array.isArray(saved.longs) ? saved.longs : [], saved && Array.isArray(saved.dreams) ? saved.dreams : []).forEach((g) => { if (g && g.photo) refs[g.photo] = 1; });
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (!k || k.indexOf('habit-photo-') !== 0) continue;
        const id = k.slice(12);
        if (refs[id]) this.photos[id] = localStorage.getItem(k); else localStorage.removeItem(k);
      }
    } catch (e) {}
    this.pieces = this.buildConfetti();
    this.reduce = false; this.timers = []; this.raf = 0; this.toastT = 0;
    const startTab = p.startTab || 'today';
    this.state = {
      tab: startTab, theme: (saved && saved.theme) || 'dark', period: 'day',
      tasks: savedTasks || this.defaultTasks().map((t) => this.resetTask(t)),
      ringReady: startTab !== 'stats', shownPct: startTab === 'stats' ? 0 : null, confettiOn: false,
      editing: false, undo: null, logId: null, logKind: 'task', logMode: 'add', logVal: '', logTarget: null,
      longs: saved && Array.isArray(saved.longs) ? saved.longs : [], longSheet: false, lform: this.freshLong(),
      sheet: false, toast: false, sheetCat: 'sport', sheetMode: 'presets', form: this.freshForm(),
      lastBackup: (saved && saved.lastBackup) || null, bkMsg: '', bkErr: false, imp: null, verOpen: false, stepsId: null, stepDraft: '', vis: null, viewOf: null, goalsView: 'long', dreams: saved && Array.isArray(saved.dreams) ? saved.dreams : [], bkSnooze: (saved && saved.bkSnooze) || null,
      viewY: this.today.getFullYear(), viewM: this.today.getMonth(), selT: this.today.getTime()
    };
  }

  resetTask(t) { return this.dayReset(t); }
  load() {
    let raw = null;
    try { raw = localStorage.getItem(this.STORE); } catch (e) { return null; }
    if (!raw) return null;
    try { const o = JSON.parse(raw); if (o && typeof o === 'object') return o; } catch (e) {}
    try { if (!localStorage.getItem(this.STORE + '-broken')) localStorage.setItem(this.STORE + '-broken', raw); } catch (e) {}
    return null;
  }
  save() {
    try {
      const s = this.state;
      localStorage.setItem(this.STORE, JSON.stringify({ v: 1, date: this.key(this.today), tasks: s.tasks, longs: s.longs, theme: s.theme, history: this.history, lastBackup: s.lastBackup, dreams: s.dreams, bkSnooze: s.bkSnooze }));
    } catch (e) {}
    const bg = this.state.theme === 'light' ? '#F4F4FA' : '#0C0D1A';
    document.documentElement.style.background = bg;
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', bg);
  }
  componentDidMount() {
    this.save();
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then((ok) => { if (!ok) navigator.storage.persist(); }); } catch (e) {}
    this.onVis = () => { if (document.visibilityState === 'visible') { const n = new Date(); if (this.key(n) !== this.key(this.today)) location.reload(); } };
    document.addEventListener('visibilitychange', this.onVis);
    this.dayTimer = setInterval(() => { const n = new Date(); if (this.key(n) !== this.key(this.today)) location.reload(); }, 60000);
    try {
      this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reduce = this.mq.matches;
      this.onMq = (e) => { this.reduce = e.matches; if (e.matches) this.stopMotion(); };
      if (this.mq.addEventListener) this.mq.addEventListener('change', this.onMq); else this.mq.addListener(this.onMq);
    } catch (e) { this.reduce = false; }
    if (this.state.tab === 'stats') {
      if (this.reduce) this.setState({ ringReady: true, shownPct: null });
      else this.later(() => this.fillRings(0), 120);
    }
  }

  componentWillUnmount() {
    this.clearTimers(); clearTimeout(this.toastT); clearTimeout(this.undoT);
    if (typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(this.raf);
    try { if (this.mq) { if (this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq); else this.mq.removeListener(this.onMq); } } catch (e) {}
  }

  componentDidUpdate(prev) {
    this.save();
    if (!prev || typeof prev !== 'object') return;
    const p = this.props || {};
    if (!!prev.emptyDemo !== !!p.emptyDemo) {
      this.history = this.buildHistory(!!p.emptyDemo);
      this.setState({ longs: p.emptyDemo ? [] : this.defaultLongs(), tasks: p.emptyDemo ? [] : this.defaultTasks(), toast: false, sheet: false, viewY: this.today.getFullYear(), viewM: this.today.getMonth(), selT: this.today.getTime() });
    }
    if ((prev.theme || 'dark') !== (p.theme || 'dark')) this.setState({ theme: p.theme || 'dark' });
    if ((prev.startTab || 'today') !== (p.startTab || 'today')) this.setTab(p.startTab || 'today');
  }

  defaultTasks() {
    return [
      { id: 'squat', title: 'Присідання', cat: 'sport', icon: 'dumbbell', kind: 'count', target: 30, step: 5, unit: 'разів', value: 15 },
      { id: 'run', title: 'Ранкова пробіжка', cat: 'sport', icon: 'activity', kind: 'count', target: 3, step: 1, unit: 'км', value: 3 },
      { id: 'mail', title: 'Розібрати пошту', cat: 'work', icon: 'mail', kind: 'check', done: true, note: '15 хв' },
      { id: 'report', title: 'Звіт по проєкту', cat: 'work', icon: 'file', kind: 'check', done: false, note: 'До 18:00', steps: [{ id: 'r1', text: 'Зібрати дані', done: true }, { id: 'r2', text: 'Написати висновки', done: false }, { id: 'r3', text: 'Надіслати керівнику', done: false }] },
      { id: 'lecture', title: 'Лекція з алгоритмів', cat: 'study', icon: 'book', kind: 'check', done: true, note: '9:00' },
      { id: 'english', title: 'Англійська', cat: 'study', icon: 'chat', kind: 'check', done: false, note: '30 хв' },
      { id: 'water', title: 'Вода', cat: 'health', icon: 'droplet', kind: 'count', target: 8, step: 1, unit: 'склянок', value: 8 },
      { id: 'meditate', title: 'Медитація', cat: 'health', icon: 'wind', kind: 'check', done: true, note: '10 хв' }
    ];
  }

  defaultLongs() {
    const t = this.today.getTime(), D = 86400000;
    return [
      { id: 'L1', title: 'Пробігти 500 км за рік', icon: 'activity', total: 500, value: 186, unit: 'км', start: t - 120 * D, end: t + 245 * D },
      { id: 'L2', title: 'Прочитати 24 книги', icon: 'book', total: 24, value: 7, unit: 'книг', start: t - 150 * D, end: t + 215 * D },
      { id: 'L3', title: 'Вивчити 1000 англійських слів', icon: 'chat', total: 1000, value: 340, unit: 'слів', start: t - 60 * D, end: t + 122 * D }
    ];
  }
  freshLong(kind) { return { kind: kind === 'dream' ? 'dream' : 'count', title: '', total: '', unit: '', period: kind === 'dream' ? 'none' : 'year', date: '', photo: null, caption: '', busy: false, err: '' }; }
  setLong(patch) { this.setState({ lform: Object.assign({}, this.state.lform, patch) }); }
  iso(d) { const z = (n) => (n < 10 ? '0' : '') + n; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
  fmtNum(n) { return n >= 10 ? String(Math.round(n)) : String(Math.round(n * 10) / 10).replace('.', ','); }
  longEnd(f) {
    if (f.period === 'custom' && /^\d{4}-\d{2}-\d{2}$/.test(f.date)) { const a = f.date.split('-').map(Number); const d = new Date(a[0], a[1] - 1, a[2]); if (d.getTime() > this.today.getTime()) return d; }
    const months = { m1: 1, m3: 3, m6: 6, year: 12 }[f.period] || 12;
    return new Date(this.today.getFullYear(), this.today.getMonth() + months, this.today.getDate());
  }
  dateText(d) { return d.getDate() + ' ' + this.MG[d.getMonth()] + ' ' + d.getFullYear(); }
  saveLong(e) {
    if (e && e.preventDefault) e.preventDefault();
    const f = this.state.lform, title = (f.title || '').trim().slice(0, 40), total = parseInt(f.total, 10);
    if (!title || this.longFormVM(false).invalid) return;
    const asDream = f.kind === 'dream' || !(total > 0);
    let photo = null;
    if (f.photo) {
      const nid = 'p' + (++this.cid) + '-' + Date.now();
      if (!this.persistPhoto(nid, f.photo)) { this.setLong({ err: 'На телефоні не вистачає місця для цього фото. Спробуйте менше фото або приберіть фото з іншої цілі.' }); return; }
      this.photos[nid] = f.photo; photo = nid;
    }
    const caption = (f.caption || '').trim() ? f.caption.slice(0, 300) : null;
    const extra = (o) => { if (photo) o.photo = photo; if (caption) o.caption = caption; return o; };
    if (asDream) {
      const d = extra({ id: 'D' + (++this.cid) + '-' + Date.now(), title, start: this.today.getTime(), end: f.kind === 'dream' && f.period === 'none' ? null : this.longEnd(f).getTime() });
      this.setState({ dreams: this.state.dreams.concat([d]), longSheet: false, lform: this.freshLong(), goalsView: 'dream', editing: false });
      return;
    }
    const g = extra({ id: 'L' + (++this.cid) + '-' + Date.now(), title, icon: 'target', total, value: 0, unit: (f.unit || '').trim() || 'разів', start: this.today.getTime(), end: this.longEnd(f).getTime() });
    this.setState({ longs: this.state.longs.concat([g]), longSheet: false, lform: this.freshLong(), goalsView: 'long', editing: false });
  }
  buzz(p) { try { if (!this.reduce && typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  toggleDream(id) {
    let nowDone = false;
    const dreams = this.state.dreams.map((d) => { if (d.id !== id) return d; const c = Object.assign({}, d); if (c.done) { delete c.done; delete c.doneAt; } else { c.done = true; c.doneAt = this.today.getTime(); nowDone = true; } return c; });
    if (nowDone) this.buzz([20, 40, 30]);
    this.setState({ dreams });
  }
  backupNudge() {
    const s = this.state, t = this.today.getTime(), D = 86400000;
    const hasData = s.tasks.length + s.longs.length + s.dreams.length > 0;
    const daysUsed = Object.keys(this.history).length;
    const snoozed = s.bkSnooze && this.fromKey(s.bkSnooze).getTime() > t;
    let title = '', show = false;
    if (s.lastBackup) {
      const ago = Math.round((t - this.fromKey(s.lastBackup).getTime()) / D);
      if (ago >= 7) { show = true; title = 'Остання копія прогресу була ' + ago + ' ' + this.pl(ago, 'день', 'дні', 'днів') + ' тому'; }
    } else if (daysUsed >= 3) { show = true; title = 'Ви ще не зберігали копію прогресу'; }
    return { show: show && hasData && !snoozed && !s.editing, title, later: () => this.setState({ bkSnooze: this.key(this.shift(this.today, 3)) }) };
  }
  removeDream(id) {
    const idx = this.state.dreams.findIndex((g) => g.id === id);
    if (idx < 0) return;
    const item = this.state.dreams[idx], dreams = this.state.dreams.filter((g) => g.id !== id);
    clearTimeout(this.undoT);
    this.undoT = setTimeout(() => this.setState({ undo: null }), 5000);
    this.setState({ dreams, undo: { kind: 'dream', item, idx }, editing: dreams.length ? this.state.editing : false });
  }
  dreamVM(d) {
    const D = 86400000, todayT = this.today.getTime();
    let endText = 'Без терміну';
    if (d.end) { const left = Math.round((d.end - todayT) / D); endText = left > 0 ? 'До ' + this.dateText(new Date(d.end)) + ' · ще ' + left + ' ' + this.pl(left, 'день', 'дні', 'днів') : 'Термін був ' + this.dateText(new Date(d.end)); }
    const v = this.visionVM('dream', d);
    return Object.assign(v, {
      title: d.title, endText: d.done ? 'Здійснено' + (d.doneAt ? ' ' + new Date(d.doneAt).getDate() + ' ' + this.MG[new Date(d.doneAt).getMonth()] : '') : endText, noPhoto: !v.hasPhoto, editing: this.state.editing, notEditing: !this.state.editing,
      toggleDone: () => this.toggleDream(d.id), donePressed: d.done ? 'true' : 'false', doneLabel: (d.done ? 'Зняти позначку «Здійснено»: ' : 'Позначити мрію здійсненою: ') + d.title, doneText: d.done ? 'Здійснено' : 'Здійснити', doneBg: d.done ? 'var(--upBg)' : 'var(--surface2)', doneFg: d.done ? 'var(--up)' : 'var(--text2)',
      addPhotoLabel: 'Додати фото до мрії: ' + d.title,
      removeLabel: 'Прибрати мрію: ' + d.title, remove: () => this.removeDream(d.id), swipe: (e) => this.swipeStart(e, 'dream', d.id),
      handleId: 'dream-' + d.id, dragLabel: 'Змінити порядок: ' + d.title + '. Перетягніть або натискайте стрілки вгору і вниз', drag: (e) => this.dragStart(e, 'dream', d.id), dragKey: (e) => this.dragKey(e, 'dream', d.id)
    });
  }
  removeLong(id) {
    const idx = this.state.longs.findIndex((g) => g.id === id);
    if (idx < 0) return;
    const item = this.state.longs[idx], longs = this.state.longs.filter((g) => g.id !== id);
    clearTimeout(this.undoT);
    this.undoT = setTimeout(() => this.setState({ undo: null }), 5000);
    this.setState({ longs, undo: { kind: 'long', item, idx }, editing: longs.length ? this.state.editing : false });
  }
  longVM(g) {
    const D = 86400000, todayT = this.today.getTime();
    const f = Math.min(1, g.value / g.total), period = Math.max(1, Math.round((g.end - g.start) / D));
    const left = Math.max(0, Math.round((g.end - todayT) / D)), elapsed = Math.min(period, period - left);
    const expected = g.total * elapsed / period, rem = Math.max(0, g.total - g.value);
    let pace;
    if (f >= 1) pace = 'Можна поставити нову, більшу ціль';
    else if (left === 0) pace = 'Термін завершився';
    else { const pw = rem / (left / 7); pace = pw >= 1 || left < 31 ? 'Щоб встигнути: ≈' + this.fmtNum(pw) + ' ' + g.unit + ' на тиждень' : 'Щоб встигнути: ≈' + this.fmtNum(rem / (left / 30.4)) + ' ' + g.unit + ' на місяць'; }
    const ahead = g.value >= expected;
    const status = f >= 1 ? 'Досягнуто' : left === 0 ? 'Не встигли' : ahead ? 'За графіком' : 'Трохи відстаєте';
    const good = f >= 1 || (left > 0 && ahead);
    return Object.assign(this.visionVM('long', g), {
      title: g.title, icon: this.I[g.icon] || this.I.target, pct: Math.round(f * 100), expPct: Math.min(100, Math.round((expected / g.total) * 100)),
      progress: g.value + ' з ' + g.total + ' ' + g.unit + (g.value > g.total ? ' · +' + (g.value - g.total) : ''),
      endText: 'До ' + this.dateText(new Date(g.end)) + ' · ще ' + left + ' ' + this.pl(left, 'день', 'дні', 'днів'),
      pace, status, stBg: good ? 'var(--upBg)' : 'var(--dangerSoft)', stFg: good ? 'var(--up)' : 'var(--danger)',
      aria: g.title + ': ' + g.value + ' з ' + g.total + ' ' + g.unit + ', ' + Math.round(f * 100) + '%. ' + status,
      editing: this.state.editing, canLog: !this.state.editing,
      openLog: () => this.setState({ logId: g.id, logKind: 'long', logMode: 'add', logVal: '', logTarget: null, toast: false }),
      logLabel: 'Записати прогрес: ' + g.title, removeLabel: 'Прибрати ціль: ' + g.title, remove: () => this.removeLong(g.id), swipe: (e) => this.swipeStart(e, 'long', g.id),
      handleId: 'long-' + g.id, dragLabel: 'Змінити порядок: ' + g.title + '. Перетягніть або натискайте стрілки вгору і вниз', drag: (e) => this.dragStart(e, 'long', g.id), dragKey: (e) => this.dragKey(e, 'long', g.id)
    });
  }
  presetList() {
    const c = (id, title, cat, icon, target, step, unit) => ({ id, title, cat, icon, kind: 'count', target, step, unit, value: 0, meta: 'Кількість · мета ' + target + ' на день' });
    const k = (id, title, cat, icon, note) => ({ id, title, cat, icon, kind: 'check', done: false, note, meta: 'Разово · ' + note });
    return [
      c('pullups', 'Підтягування', 'sport', 'dumbbell', 50, 5, 'разів'),
      c('pushups', 'Віджимання', 'sport', 'dumbbell', 20, 5, 'разів'),
      c('squat', 'Присідання', 'sport', 'dumbbell', 30, 5, 'разів'),
      c('abs', 'Прес', 'sport', 'dumbbell', 30, 5, 'разів'),
      c('plank', 'Планка', 'sport', 'timer', 3, 1, 'хвилин'),
      c('run', 'Біг', 'sport', 'activity', 3, 1, 'км'),
      c('steps', 'Кроки', 'sport', 'activity', 8000, 1000, 'кроків'),
      c('stretch', 'Розтяжка', 'sport', 'leaf', 10, 1, 'хвилин'),
      c('deepwork', 'Робота без телефона, сесії по 45 хв', 'work', 'timer', 2, 1, 'сесій'),
      k('tomorrow', 'План на завтра', 'work', 'list', 'Ввечері, 10 хв'),
      c('portfolio', 'Портфоліо в Figma', 'work', 'pen', 30, 5, 'хвилин'),
      k('commit', 'Коміт у свій проєкт на GitHub', 'work', 'code', 'Хоча б один'),
      k('inbox', 'Розібрати пошту й повідомлення', 'work', 'mail', '15 хв'),
      k('jobs', 'Переглянути вакансії й стажування', 'work', 'briefcase', '2–3 вакансії'),
      c('algo', 'Задачі на алгоритми', 'study', 'code', 2, 1, 'задач'),
      c('pystudy', 'Практика Python', 'study', 'code', 45, 5, 'хвилин'),
      c('enwords', 'Англійські слова', 'study', 'chat', 20, 5, 'слів'),
      k('uxlesson', 'Урок з Figma або UI/UX', 'study', 'pen', '1 урок'),
      k('review', 'Повторити сьогоднішню лекцію', 'study', 'book', '15 хв'),
      c('techread', 'Читання з IT', 'study', 'book', 20, 5, 'сторінок'),
      k('sleep', 'Сон до 23:00', 'health', 'moon', 'Ввечері'),
      c('fruit', 'Фрукти й овочі', 'health', 'leaf', 3, 1, 'порцій'),
      k('nosugar', 'День без солодкого', 'health', 'ban', 'Весь день'),
      c('walk', 'Прогулянка', 'health', 'pin', 30, 5, 'хвилин')
    ];
  }
  freshForm() { return { title: '', kind: 'check', target: 10, unit: '', icon: null, presetId: null, note: '' }; }
  migrateTask(t) {
    const toCount = { run: [3, 1, 'км'], stretch: [10, 1, 'хвилин'], walk: [30, 5, 'хвилин'] }[t.id];
    if (!toCount || t.kind !== 'check') return t;
    return Object.assign({}, t, { kind: 'count', target: toCount[0], step: toCount[1], unit: toCount[2], value: t.done ? toCount[0] : 0, done: undefined, note: undefined });
  }
  choosePreset(id) {
    const pr = this.presetList().find((x) => x.id === id);
    if (!pr || this.state.tasks.some((t) => t.id === id)) return;
    this.setState({ sheetMode: 'custom', form: { title: pr.title, kind: pr.kind, target: pr.kind === 'count' ? pr.target : 10, unit: pr.kind === 'count' ? pr.unit : '', icon: pr.icon, presetId: pr.id, note: pr.note || '' } });
  }
  setForm(patch) { this.setState({ form: Object.assign({}, this.state.form, patch) }); }
  tStep(t) { return t < 10 ? 1 : t < 50 ? 5 : t < 200 ? 10 : t < 1000 ? 50 : 500; }
  bumpTarget(dir) {
    const t = parseInt(this.state.form.target, 10) || 0;
    const n = dir > 0 ? t + this.tStep(t) : t - this.tStep(t - 1);
    this.setForm({ target: Math.max(1, Math.min(99999, n)) });
  }
  logResult(t, mode, n) { return Math.max(0, Math.min(99999, mode === 'set' ? n : t.value + n)); }
  digits(ev, max) { const el = ev && ev.target; const c = String(el ? el.value : '').replace(/[^0-9]/g, '').slice(0, max); if (el && el.value !== c) el.value = c; return c; }
  goalStep(target) { return target <= 20 ? 1 : target <= 100 ? 5 : Math.max(5, Math.round(target / 20)); }
  bumpLogTarget(dir) {
    const s = this.state, isL = s.logKind === 'long', t = (isL ? s.longs : s.tasks).find((x) => x.id === s.logId);
    if (!t) return;
    const cur = s.logTarget != null ? s.logTarget : (isL ? t.total : t.target);
    const n = dir > 0 ? cur + this.tStep(cur) : cur - this.tStep(cur - 1);
    this.setState({ logTarget: Math.max(1, Math.min(isL ? 999999 : 99999, n)) });
  }
  saveLog(e) {
    if (e && e.preventDefault) e.preventDefault();
    const s = this.state, isL = s.logKind === 'long', t = (isL ? s.longs : s.tasks).find((x) => x.id === s.logId), n = parseInt(s.logVal, 10);
    if (!t) return;
    const tgtChanged = s.logTarget != null && s.logTarget !== (isL ? t.total : t.target);
    if (isNaN(n) && !tgtChanged) return;
    if (!isNaN(n) && s.logMode === 'add' && n <= 0 && !tgtChanged) return;
    const v = isNaN(n) || (s.logMode === 'add' && n <= 0) ? t.value : this.logResult(t, s.logMode, n);
    const tgt = s.logTarget != null ? s.logTarget : (isL ? t.total : t.target);
    if (isL) { this.setState({ logId: null, logVal: '', logTarget: null, longs: s.longs.map((g) => (g.id === t.id ? Object.assign({}, g, { value: v, total: tgt }) : g)) }); return; }
    this.setState({ logId: null, logVal: '', logTarget: null });
    this.updateTask(t.id, (x) => { x.value = v; if (x.target !== tgt) { x.target = tgt; x.step = this.goalStep(tgt); } return x; });
  }
  logVM() {
    const s = this.state, isL = s.logKind === 'long';
    let t = (isL ? s.longs : s.tasks).find((x) => x.id === s.logId);
    if (!t) return null;
    const add = s.logMode === 'add', n = parseInt(s.logVal, 10), has = !isNaN(n);
    const res = has ? this.logResult(t, s.logMode, n) : t.value;
    const st = isL ? Math.max(1, Math.round(t.total / 100)) : (t.step || 1);
    const origTarget = isL ? t.total : t.target;
    const tgt = s.logTarget != null ? s.logTarget : origTarget;
    t = Object.assign({}, t, { target: tgt });
    const tgtChanged = tgt !== origTarget;
    const q = add ? [st, st * 2, st * 4] : [Math.round(t.target / 4), Math.round(t.target / 2), t.target];
    return {
      title: t.title, icon: this.I[t.icon] || this.I.target, tint: isL ? 'var(--accentSoft)' : 'var(--' + t.cat + 'Bg)', color: isL ? 'var(--accentText)' : 'var(--' + t.cat + ')', unit: t.unit,
      dialogLabel: 'Записати кількість: ' + t.title,
      now: 'Зараз ' + t.value + ' з ' + t.target + ' ' + t.unit,
      modeX: add ? '0%' : '100%',
      modes: [['add', 'Додати зроблене'], ['set', 'Вказати всього']].map((m) => ({ label: m[1], cls: s.logMode === m[0] ? 'on' : '', pressed: s.logMode === m[0] ? 'true' : 'false', pick: () => this.setState({ logMode: m[0], logVal: '' }) })),
      fieldLabel: add ? 'Скільки ви зробили зараз' : (isL ? 'Скільки всього зроблено за весь час' : 'Скільки всього зроблено сьогодні'),
      val: s.logVal, setVal: (ev) => this.setState({ logVal: this.digits(ev, 5) }),
      quick: q.filter((x, i, a) => x > 0 && a.indexOf(x) === i).map((x) => ({ label: (add ? '+' : '') + x, pick: () => this.setState({ logVal: String(x) }) })),
      preview: 'Буде ' + res + ' з ' + tgt + ' ' + t.unit, previewPct: Math.min(100, Math.round((res / tgt) * 100)), over: res > tgt,
      overText: 'Це на ' + (res - tgt) + ' більше за мету. Ціль виконана, а все зроблене збережеться.',
      target: tgt, targetLabel: isL ? 'Загальна мета, ' + t.unit : 'Мета на день, ' + t.unit,
      tInc: () => this.bumpLogTarget(1), tDec: () => this.bumpLogTarget(-1), tDecDis: tgt <= 1,
      invalid: (!has || (add && n <= 0)) && !tgtChanged
    };
  }
  longKpis() {
    const L = this.state.longs, D = 86400000, t = this.today.getTime();
    if (!L.length) return [];
    const avg = Math.round(L.reduce((a, g) => a + Math.min(1, g.value / g.total), 0) / L.length * 100);
    const onTrack = L.filter((g) => { const period = Math.max(1, (g.end - g.start) / D), left = Math.max(0, (g.end - t) / D); return g.value >= g.total || (left > 0 && g.value >= g.total * (period - left) / period); }).length;
    const next = L.filter((g) => g.value < g.total).map((g) => Math.max(0, Math.round((g.end - t) / D))).sort((a, b) => a - b)[0];
    return [
      { value: avg + '%', label: 'середній прогрес' },
      { value: onTrack + ' з ' + L.length, label: 'за графіком' },
      { value: next == null ? '—' : String(next), label: next == null ? 'усе досягнуто' : this.pl(next, 'день', 'дні', 'днів') + ' до найближчої' }
    ];
  }
  longFormVM(dark) {
    const f = this.state.lform, total = parseInt(f.total, 10), dream = f.kind === 'dream', none = dream && f.period === 'none';
    const end = this.longEnd(f);
    const badDate = f.period === 'custom' && !(/^\d{4}-\d{2}-\d{2}$/.test(f.date) && (() => { const a = f.date.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]).getTime() > this.today.getTime(); })());
    const days = Math.max(1, Math.round((end.getTime() - this.today.getTime()) / 86400000)), unit = (f.unit || '').trim() || 'разів';
    const asDream = dream || !(total > 0);
    const per = dream ? 'Фото й текст будуть на картці мрії' : total > 0 ? (days >= 28 ? '≈' + this.fmtNum(total / (days / 7)) + ' ' + unit + ' на тиждень, щоб встигнути' : '≈' + this.fmtNum(total / days) + ' ' + unit + ' на день, щоб встигнути') : 'Без кількості ціль збережеться в «Мріях»';
    const clean = (v) => String(v && v.target ? v.target.value : '');
    const chip = (on) => ({ bg: on ? 'var(--accentSoft)' : 'var(--surface2)', fg: on ? 'var(--accentText)' : 'var(--text)', ring: on ? 'var(--accent)' : 'transparent' });
    const nc = chip(none);
    return {
      isDream: dream, isCount: !dream, kindX: dream ? '100%' : '0%',
      kinds: [['count', 'З кількістю'], ['dream', 'Мрія з фото']].map((k) => ({ label: k[1], pressed: f.kind === k[0] ? 'true' : 'false', fg: f.kind === k[0] ? 'var(--text)' : 'var(--text2)', pick: () => this.setLong({ kind: k[0], period: k[0] === 'dream' ? (f.period === 'year' && !f.date ? 'none' : f.period) : (f.period === 'none' ? 'year' : f.period), err: '' }) })),
      dialog: dream ? 'Нова мрія' : 'Ціль на термін', head: dream ? 'Нова мрія' : 'Ціль на термін',
      sub: dream ? 'Фото того, до чого прагнете, і кілька слів під ним.' : 'Загальна кількість, яку ви набиратимете потроху. Кількість можна не вказувати.',
      title: f.title, total: f.total, unit: f.unit, date: f.period === 'custom' ? f.date : none ? '' : this.iso(end), minDate: this.iso(this.shift(this.today, 1)), scheme: dark ? 'dark' : 'light',
      setTitle: (e) => this.setLong({ title: clean(e) }), setUnit: (e) => this.setLong({ unit: clean(e) }),
      setTotal: (e) => this.setLong({ total: this.digits(e, 6) }),
      setDate: (e) => this.setLong({ date: clean(e), period: 'custom' }),
      pickNone: () => this.setLong({ period: 'none', date: '' }), nonePressed: none ? 'true' : 'false', noneBg: nc.bg, noneFg: nc.fg, noneRing: nc.ring,
      periods: [['m1', '1 міс.'], ['m3', '3 міс.'], ['m6', '6 міс.'], ['year', '1 рік']].map((x) => { const on = f.period === x[0]; const c = chip(on); return { label: x[1], pressed: on ? 'true' : 'false', bg: c.bg, fg: c.fg, ring: c.ring, pick: () => this.setLong({ period: x[0], date: '' }) }; }),
      preview: none ? 'Без терміну' : badDate ? 'Оберіть дату, пізнішу за сьогодні' : 'До ' + this.dateText(end) + ' · ' + days + ' ' + this.pl(days, 'день', 'дні', 'днів'), previewPace: badDate ? 'Або оберіть готовий термін вище' : per,
      photoHead: dream ? 'Фото' : 'Фото й текст, необовʼязково', hasPhoto: !!f.photo, noPhoto: !f.photo, photo: f.photo || '', pickText: f.busy ? 'Обробляю фото…' : 'Додати фото', caption: f.caption,
      capPh: dream ? 'Наприклад: яким я хочу бути до літа' : 'Наприклад: навіщо мені ця ціль',
      pickPhoto: (e) => this.pickPhoto(e, 'form'), clearPhoto: () => this.setLong({ photo: null, err: '' }), setCaption: (e) => this.setLong({ caption: e && e.target ? String(e.target.value).slice(0, 300) : '' }),
      hasErr: !!f.err, err: f.err,
      submit: dream ? 'Створити мрію' : asDream && (f.title || '').trim() ? 'Створити без кількості' : 'Створити ціль',
      invalid: !(f.title || '').trim() || badDate || !!f.busy
    };
  }
  removeTask(id) {
    const idx = this.state.tasks.findIndex((t) => t.id === id);
    if (idx < 0) return;
    const task = this.state.tasks[idx];
    const tasks = this.state.tasks.filter((t) => t.id !== id);
    clearTimeout(this.undoT);
    this.undoT = setTimeout(() => this.setState({ undo: null }), 5000);
    this.setState({ tasks, undo: { kind: 'task', item: task, idx }, toast: false, stepsId: this.state.stepsId === id ? null : this.state.stepsId, editing: tasks.length ? this.state.editing : false });
  }
  undoRemove() {
    const u = this.state.undo;
    if (!u) return;
    clearTimeout(this.undoT);
    const key = this.listKey(u.kind), arr = this.state[key].slice();
    arr.splice(Math.min(u.idx, arr.length), 0, u.item);
    this.setState({ [key]: arr, undo: null });
  }
  openSheet(cat) { this.setState({ sheet: true, toast: false, sheetCat: cat || this.state.sheetCat, sheetMode: 'presets', form: this.freshForm() }); }
  addCustom(e) {
    if (e && e.preventDefault) e.preventDefault();
    const f = this.state.form, title = (f.title || '').trim(), target = parseInt(f.target, 10);
    if (!title || (f.kind === 'count' && !(target > 0))) return;
    const cat = this.state.sheetCat, free = f.presetId && !this.state.tasks.some((x) => x.id === f.presetId);
    const id = free ? f.presetId : 'c' + (++this.cid) + '-' + Date.now(), icon = f.icon || this.CAT_ICON[cat];
    const t = f.kind === 'count'
      ? { id, title, cat, icon, kind: 'count', target, step: this.goalStep(target), unit: (f.unit || '').trim() || 'разів', value: 0 }
      : { id, title, cat, icon, kind: 'check', done: false, note: f.note || 'Своя ціль' };
    this.setState({ tasks: this.state.tasks.concat([t]), sheet: false, toast: false, form: this.freshForm() });
  }

  rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  shift(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  key(d) { return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
  pint(f) { if (f >= 1) return 100; if (f <= 0) return 0; return Math.min(99, Math.round(f * 100)); }
  pl(n, one, few, many) { const a = n % 10, b = n % 100; if (a === 1 && b !== 11) return one; if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few; return many; }
  ofTasks(n) { return (n % 10 === 1 && n % 100 !== 11) ? 'задачі' : 'задач'; }
  prog(t) {
    if (t.kind === 'count') return Math.min(1, t.value / t.target);
    if (Array.isArray(t.steps) && t.steps.length) return t.steps.filter((x) => x.done).length / t.steps.length;
    return t.done ? 1 : 0;
  }
  dayReset(t) { const c = Object.assign({}, t); if (c.kind === 'count') c.value = 0; else { c.done = false; if (Array.isArray(c.steps)) c.steps = c.steps.map((x) => Object.assign({}, x, { done: false })); } return c; }

  buildHistory(empty) {
    const h = {};
    if (empty) return h;
    const r = this.rng(2612);
    for (let i = 1; i <= this.BACK; i++) {
      let v;
      if (i <= 3 || (i >= 9 && i <= 20)) v = [1, 1, 1, 1, 1, 1, 1, 1];
      else {
        v = [];
        for (let k = 0; k < 8; k++) { const x = r(); v.push(x < 0.62 ? 1 : x < 0.82 ? 0.5 : 0); }
        if (v.every((z) => z === 1)) v[3] = 0.5;
      }
      const cats = { sport: (v[0] + v[1]) / 2, work: (v[2] + v[3]) / 2, study: (v[4] + v[5]) / 2, health: (v[6] + v[7]) / 2 };
      const ids = ['squat', 'run', 'mail', 'report', 'lecture', 'english', 'water', 'meditate'].filter((x, k) => v[k] === 1);
      h[this.key(this.shift(this.today, -i))] = { has: true, frac: v.reduce((a, b) => a + b, 0) / 8, done: v.filter((z) => z === 1).length, total: 8, cats, ids };
    }
    return h;
  }

  buildConfetti() {
    const cols = ['var(--ringA)', 'var(--sport)', 'var(--work)', 'var(--study)', 'var(--health)', 'var(--ringB)'];
    const r = this.rng(77), out = [];
    for (let i = 0; i < 30; i++) {
      const a = (i / 30) * Math.PI * 2 + r() * 0.3, dist = 120 + r() * 60;
      const dx = Math.round(Math.cos(a) * dist), dy = Math.round(Math.sin(a) * dist - 16);
      const w = i % 3 === 0 ? 8 : 6, ht = i % 3 === 0 ? 8 : 11;
      out.push({ dx, dy, r: Math.round(r() * 540 - 270), d: Math.round(r() * 160), w, h: ht, c: cols[i % 6], br: i % 3 === 0 ? '50%' : '2px' });
    }
    return out;
  }

  todayData(tasks) {
    const total = tasks.length;
    if (!total) return { has: false, frac: 0, done: 0, total: 0, cats: {} };
    let sum = 0, done = 0; const cs = {};
    tasks.forEach((t) => { const pr = this.prog(t); sum += pr; if (pr >= 1) done++; (cs[t.cat] = cs[t.cat] || []).push(pr); });
    const cats = {};
    Object.keys(cs).forEach((k) => { cats[k] = cs[k].reduce((a, b) => a + b, 0) / cs[k].length; });
    return { has: true, frac: sum / total, done, total, cats, ids: tasks.filter((t) => this.prog(t) >= 1).map((t) => t.id) };
  }
  dayInfo(i, tasks) { return i === 0 ? this.todayData(tasks) : (this.history[this.key(this.shift(this.today, -i))] || null); }

  periodData(period, tasks) {
    const n = period === 'day' ? 1 : period === 'week' ? 7 : 30;
    const fr = []; let done = 0, total = 0; const cs = {};
    for (let i = n - 1; i >= 0; i--) {
      const d = this.dayInfo(i, tasks);
      if (!d || !d.has) continue;
      fr.push(d.frac); done += d.done; total += d.total;
      Object.keys(d.cats).forEach((k) => { (cs[k] = cs[k] || []).push(d.cats[k]); });
    }
    const has = fr.length > 0;
    const frac = has ? fr.reduce((a, b) => a + b, 0) / fr.length : 0;
    const cats = {};
    Object.keys(cs).forEach((k) => { cats[k] = cs[k].reduce((a, b) => a + b, 0) / cs[k].length; });
    return { has, frac, pctInt: this.pint(frac), done, total, cats };
  }

  streaks(tasks) {
    let cur = 0;
    for (let i = 1; i <= this.BACK; i++) { const d = this.dayInfo(i, tasks); if (d && d.frac >= 1) cur++; else break; }
    const td = this.todayData(tasks);
    if (td.has && td.frac >= 1) cur++;
    let best = 0, run = 0;
    for (let i = this.BACK; i >= 0; i--) { const d = this.dayInfo(i, tasks); if (d && d.has && d.frac >= 1) { run++; if (run > best) best = run; } else run = 0; }
    return { cur, best };
  }

  later(fn, ms) { const id = setTimeout(fn, ms); this.timers.push(id); return id; }
  clearTimers() { this.timers.forEach((id) => clearTimeout(id)); this.timers = []; }
  stopMotion() {
    this.clearTimers();
    if (typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(this.raf);
    this.setState({ ringReady: true, shownPct: null, confettiOn: false });
  }

  setTab(t) {
    if (t === this.state.tab) return;
    if (this.state.editing) this.setState({ editing: false });
    this.clearTimers();
    if (typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(this.raf);
    if (t === 'stats' && !this.reduce) {
      this.setState({ tab: t, sheet: false, confettiOn: false, ringReady: false, shownPct: 0 });
      this.later(() => this.fillRings(0), 80);
    } else {
      this.setState({ tab: t, sheet: false, confettiOn: false, ringReady: true, shownPct: null });
    }
  }
  fillRings(from) {
    this.setState({ ringReady: true });
    this.countTo(from, this.periodData(this.state.period, this.state.tasks).pctInt);
    this.later(() => this.checkCelebrate(), 1150);
  }
  setPeriod(p) {
    if (p === this.state.period) return;
    const cur = this.state.shownPct == null ? this.periodData(this.state.period, this.state.tasks).pctInt : this.state.shownPct;
    this.clearTimers();
    this.setState({ period: p, confettiOn: false, ringReady: true });
    this.countTo(cur, this.periodData(p, this.state.tasks).pctInt);
    this.later(() => this.checkCelebrate(), 1150);
  }
  countTo(from, to) {
    if (typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(this.raf);
    if (this.reduce || from === to || typeof requestAnimationFrame === 'undefined') { this.setState({ shownPct: null }); return; }
    const t0 = Date.now(), dur = 1050;
    const step = () => {
      const k = Math.min(1, (Date.now() - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      if (k < 1) { this.setState({ shownPct: Math.round(from + (to - from) * e) }); this.raf = requestAnimationFrame(step); }
      else this.setState({ shownPct: null });
    };
    this.raf = requestAnimationFrame(step);
  }
  checkCelebrate() {
    const d = this.periodData(this.state.period, this.state.tasks);
    if (this.state.tab !== 'stats' || !d.has || d.frac < 1 || this.reduce) return;
    this.setState({ confettiOn: true });
    this.later(() => this.setState({ confettiOn: false }), 1900);
  }

  updateTask(id, fn) {
    const before = this.todayData(this.state.tasks).frac;
    const tasks = this.state.tasks.map((t) => (t.id === id ? fn(Object.assign({}, t)) : t));
    const after = this.todayData(tasks).frac;
    const patch = { tasks };
    const was = (this.state.tasks.find((t) => t.id === id) || {}), now = tasks.find((t) => t.id === id) || {};
    if (this.prog(now) >= 1 && this.prog(was) < 1) this.buzz(18);
    if (before < 1 && after >= 1) {
      this.buzz([30, 60, 30, 60, 60]);
      patch.toast = true;
      clearTimeout(this.toastT);
      this.toastT = setTimeout(() => this.setState({ toast: false }), 3600);
    } else if (after < 1) patch.toast = false;
    this.setState(patch);
  }
  toggle(id) {
    this.updateTask(id, (t) => {
      const nd = !(this.prog(t) >= 1);
      t.done = nd;
      if (Array.isArray(t.steps) && t.steps.length) t.steps = t.steps.map((x) => Object.assign({}, x, { done: nd }));
      return t;
    });
  }
  toggleStep(id, sid) {
    this.updateTask(id, (t) => {
      t.steps = (t.steps || []).map((x) => (x.id === sid ? Object.assign({}, x, { done: !x.done }) : x));
      t.done = t.steps.length > 0 && t.steps.every((x) => x.done);
      return t;
    });
  }
  addStep(e) {
    if (e && e.preventDefault) e.preventDefault();
    const id = this.state.stepsId, text = (this.state.stepDraft || '').trim().slice(0, 60);
    if (!id || !text) return;
    const cur = this.state.tasks.find((t) => t.id === id);
    if (!cur || (cur.steps || []).length >= 12) return;
    this.updateTask(id, (t) => {
      t.steps = (t.steps || []).concat([{ id: 's' + (++this.cid) + '-' + Date.now(), text, done: false }]);
      t.done = false;
      return t;
    });
    this.setState({ stepDraft: '' });
    setTimeout(() => { try { const f = document.getElementById('stepName'); if (f) f.focus(); } catch (x) {} }, 30);
  }
  removeStep(id, sid) {
    this.updateTask(id, (t) => {
      const steps = (t.steps || []).filter((x) => x.id !== sid);
      if (steps.length) { t.steps = steps; t.done = steps.every((x) => x.done); } else delete t.steps;
      return t;
    });
  }
  stepsVM() {
    const t = this.state.tasks.find((x) => x.id === this.state.stepsId);
    if (!t) return { dialog: 'Кроки', title: '', has: false, empty: true, steps: [], canAdd: false, addDisabled: true, addOp: '.5' };
    const steps = (t.steps || []).map((x, i) => ({ n: (i + 1) + '.', text: x.text, removeLabel: 'Прибрати крок: ' + x.text, remove: () => this.removeStep(t.id, x.id) }));
    const blank = !(this.state.stepDraft || '').trim();
    return { dialog: 'Кроки цілі ' + t.title, title: t.title, has: steps.length > 0, empty: steps.length === 0, steps, canAdd: steps.length < 12, addDisabled: blank, addOp: blank ? '.5' : '1' };
  }
  goalStreak(t) {
    let cur = 0;
    for (let i = 1; i <= this.BACK; i++) {
      const d = this.history[this.key(this.shift(this.today, -i))];
      if (d && Array.isArray(d.ids) && d.ids.indexOf(t.id) >= 0) cur++; else break;
    }
    if (this.prog(t) >= 1) cur++;
    return cur;
  }
  moveItem(kind, id, to) {
    if (kind === 'long' || kind === 'dream') {
      const key = this.listKey(kind), arr = this.state[key].slice(), from = arr.findIndex((g) => g.id === id);
      if (from < 0 || to < 0 || to >= arr.length || to === from) return;
      const it = arr.splice(from, 1)[0]; arr.splice(to, 0, it);
      this.setState({ [key]: arr });
      return;
    }
    const tasks = this.state.tasks, t = tasks.find((x) => x.id === id);
    if (!t) return;
    const list = tasks.filter((x) => x.cat === t.cat), from = list.indexOf(t);
    if (from < 0 || to < 0 || to >= list.length || to === from) return;
    list.splice(from, 1); list.splice(to, 0, t);
    const out = [];
    this.ORDER.forEach((c) => { (c === t.cat ? list : tasks.filter((x) => x.cat === c)).forEach((x) => out.push(x)); });
    tasks.forEach((x) => { if (out.indexOf(x) < 0) out.push(x); });
    this.setState({ tasks: out });
  }
  dragKey(e, kind, id) {
    if (!e || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
    e.preventDefault();
    const dir = e.key === 'ArrowUp' ? -1 : 1;
    let idx;
    if (kind === 'long' || kind === 'dream') idx = this.state[this.listKey(kind)].findIndex((g) => g.id === id);
    else { const t = this.state.tasks.find((x) => x.id === id); idx = t ? this.state.tasks.filter((x) => x.cat === t.cat).indexOf(t) : -1; }
    if (idx < 0) return;
    this.moveItem(kind, id, idx + dir);
    setTimeout(() => { try { const h = document.querySelector('[data-handle="' + kind + '-' + id + '"]'); if (h) h.focus(); } catch (x) {} }, 40);
  }
  dragStart(e, kind, id) {
    if (!e || (e.button != null && e.button > 0)) return;
    const handle = e.currentTarget;
    let wrap = handle;
    while (wrap && !(wrap.getAttribute && wrap.getAttribute('data-drag'))) wrap = wrap.parentElement;
    if (!wrap || !wrap.parentElement) return;
    if (e.cancelable) e.preventDefault();
    const sibs = Array.prototype.filter.call(wrap.parentElement.children, (n) => n.getAttribute && n.getAttribute('data-drag') === kind);
    const from = sibs.indexOf(wrap);
    if (from < 0 || sibs.length < 2) return;
    const rects = sibs.map((n) => n.getBoundingClientRect());
    const gap = Math.max(0, rects[1].top - rects[0].bottom);
    const h = rects[from].height + gap;
    const minDy = rects[0].top - rects[from].top, maxDy = rects[sibs.length - 1].bottom - rects[from].bottom;
    const sy = e.clientY, pid = e.pointerId;
    try { handle.setPointerCapture(pid); } catch (x) {}
    wrap.style.zIndex = '5'; wrap.style.transition = 'none';
    sibs.forEach((n) => { if (n !== wrap) n.style.transition = 'transform .18s cubic-bezier(.2,.8,.2,1)'; });
    let to = from, moved = false;
    const mv = (ev) => {
      if (ev.pointerId !== pid) return;
      if (ev.cancelable) ev.preventDefault();
      const dy = Math.max(minDy, Math.min(maxDy, ev.clientY - sy));
      if (Math.abs(dy) > 3) moved = true;
      wrap.style.transform = 'translateY(' + dy + 'px) scale(1.02)';
      const c = rects[from].top + rects[from].height / 2 + dy;
      to = from;
      for (let j = 0; j < sibs.length; j++) {
        const mid = rects[j].top + rects[j].height / 2;
        if (j < from && c <= mid + 1) { to = j; break; }
      }
      for (let j = sibs.length - 1; j > from; j--) {
        const mid = rects[j].top + rects[j].height / 2;
        if (c >= mid - 1) { to = j; break; }
      }
      sibs.forEach((n, j) => {
        if (n === wrap) return;
        n.style.transform = (from < j && j <= to) ? 'translateY(' + (-h) + 'px)' : (to <= j && j < from) ? 'translateY(' + h + 'px)' : '';
      });
    };
    const fin = (ev) => {
      if (ev.pointerId !== pid) return;
      window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', fin); window.removeEventListener('pointercancel', fin);
      sibs.forEach((n) => { n.style.transition = 'none'; n.style.transform = ''; n.style.zIndex = ''; });
      if (moved && to !== from && ev.type === 'pointerup') this.moveItem(kind, id, to);
    };
    window.addEventListener('pointermove', mv);
    window.addEventListener('pointerup', fin);
    window.addEventListener('pointercancel', fin);
  }
  step(id, dir) { this.updateTask(id, (t) => { t.value = Math.max(0, Math.min(99999, t.value + dir * (t.step || 1))); return t; }); }
  addPreset(id) {
    if (this.state.tasks.some((t) => t.id === id)) return;
    const pr = this.presetList().find((x) => x.id === id);
    if (!pr) return;
    this.setState({ tasks: this.state.tasks.concat([Object.assign({}, pr)]), sheet: false, toast: false });
  }
  moveMonth(dir) {
    let y = this.state.viewY, m = this.state.viewM + dir;
    if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; }
    this.setState({ viewY: y, viewM: m });
  }
  range(a, b) {
    if (a.getMonth() === b.getMonth()) return a.getDate() + ' – ' + b.getDate() + ' ' + this.MG[b.getMonth()];
    return a.getDate() + ' ' + this.MG[a.getMonth()] + ' – ' + b.getDate() + ' ' + this.MG[b.getMonth()];
  }

  weekAnalysis(tasks) {
    const WDG = ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'пʼятниця', 'субота'];
    const days = [], prev = [];
    for (let i = 6; i >= 0; i--) days.push({ i, d: this.shift(this.today, -i), info: this.dayInfo(i, tasks) });
    for (let i = 13; i >= 7; i--) prev.push({ i, info: this.dayInfo(i, tasks) });
    const ok = (x) => x.info && x.info.has;
    const cur = days.filter(ok), pw = prev.filter(ok);
    const caption = this.range(this.shift(this.today, -6), this.today);
    if (cur.length < 2) return { has: false, none: true, caption };
    const avgF = (arr) => arr.reduce((a, x) => a + x.info.frac, 0) / arr.length;
    const a = avgF(cur), avg = this.pint(a);
    const hasDelta = pw.length > 0, pa = hasDelta ? avgF(pw) : 0, dlt = Math.round((a - pa) * 100);
    const full = cur.filter((x) => x.info.frac >= 1).length;
    const done = cur.reduce((s, x) => s + x.info.done, 0), total = cur.reduce((s, x) => s + x.info.total, 0);
    const best = cur.reduce((b, x) => (x.info.frac > b.info.frac ? x : b), cur[0]);
    const worst = cur.reduce((b, x) => (x.info.frac < b.info.frac ? x : b), cur[0]);
    const catAvg = (arr, c) => { const v = arr.filter((x) => x.info.cats[c] != null).map((x) => x.info.cats[c]); return v.length ? v.reduce((p, q) => p + q, 0) / v.length : null; };
    const trends = this.ORDER.map((c) => {
      const n = catAvg(cur, c), p = catAvg(pw, c);
      const d = n != null && p != null ? Math.round((n - p) * 100) : null;
      return {
        c, n, name: this.CATS[c], icon: this.I[this.CAT_ICON[c]], tint: 'var(--' + c + 'Bg)', color: 'var(--' + c + ')',
        now: n == null ? '—' : this.pint(n) + '%', sub: p == null ? 'Минулого тижня даних немає' : 'Минулого тижня ' + this.pint(p) + '%',
        delta: d == null ? '' : d > 0 ? '+' + d + '%' : d < 0 ? '−' + Math.abs(d) + '%' : '0%',
        deltaColor: d == null || d === 0 ? 'var(--text2)' : d > 0 ? 'var(--up)' : 'var(--danger)'
      };
    });
    const ranked = trends.filter((t) => t.n != null).sort((x, y) => y.n - x.n);
    const strong = ranked[0], weak = ranked[ranked.length - 1];
    const dayName = (x) => x.i === 0 ? 'сьогодні' : WDG[x.d.getDay()];
    const insights = [
      { icon: this.I.trophy, tint: 'var(--accentSoft)', color: 'var(--accentText)', title: 'Найкращий день: ' + dayName(best), text: 'Виконано ' + this.pint(best.info.frac) + '%, ' + best.info.done + ' з ' + best.info.total + ' ' + this.ofTasks(best.info.total) + '.' }
    ];
    if (strong) insights.push({ icon: this.I.sparkle, tint: 'var(--' + strong.c + 'Bg)', color: 'var(--' + strong.c + ')', title: 'Найсильніше: ' + strong.name, text: 'У середньому ' + strong.now + ' за тиждень. Так тримати.' });
    if (weak && weak !== strong && weak.n < 1) insights.push({ icon: this.I.target, tint: 'var(--' + weak.c + 'Bg)', color: 'var(--' + weak.c + ')', title: 'Варто підтягнути: ' + weak.name, text: (weak.n >= 0.85 ? 'Теж непогано, ' + weak.now + ', але пропусків тут найбільше.' : 'Лише ' + weak.now + '.') + ' Спробуйте почати день з однієї цілі з цієї категорії.' });
    else if (worst !== best) insights.push({ icon: this.I.target, tint: 'var(--surface2)', color: 'var(--text2)', title: 'Найслабший день: ' + dayName(worst), text: 'Виконано ' + this.pint(worst.info.frac) + '%. Плануйте на цей день менше цілей.' });
    const cmp = days.map((x, k) => {
      const p = prev[k], pv = ok(p) ? p.info.frac : 0, v = ok(x) ? x.info.frac : 0, isT = x.i === 0;
      return { label: this.WS[x.d.getDay()], h: Math.max(4, Math.round(v * 100)), ph: Math.max(4, Math.round(pv * 100)), bg: isT ? 'linear-gradient(180deg, var(--ringA), var(--ringB))' : 'var(--barMuted)', color: isT ? 'var(--accentText)' : 'var(--text3)', weight: isT ? 700 : 500, v, pv };
    });
    const heat = this.ORDER.map((c) => ({
      name: this.CATS[c], color: 'var(--' + c + ')',
      aria: this.CATS[c] + ': ' + days.map((x) => this.WS[x.d.getDay()] + ' ' + (ok(x) && x.info.cats[c] != null ? this.pint(x.info.cats[c]) + '%' : 'немає')).join(', '),
      cells: days.map((x) => { const v = ok(x) ? x.info.cats[c] : null; return { op: v == null ? 0 : v <= 0 ? 0 : (0.25 + 0.75 * v).toFixed(2) }; })
    }));
    return {
      has: true, none: false, caption, avg, off: (282.74 * (1 - a)).toFixed(2),
      headline: avg >= 90 ? 'Сильний тиждень, майже без пропусків' : avg >= 70 ? 'Добрий тиждень, є що підтягнути' : 'Тиждень із пропусками, але ще не все втрачено',
      hasDelta, deltaText: (dlt > 0 ? '+' + dlt : dlt < 0 ? '−' + Math.abs(dlt) : '0') + '% до минулого', deltaIcon: dlt > 0 ? this.I.trend : dlt < 0 ? this.I.down : this.I.flat,
      deltaBg: dlt >= 0 ? 'var(--upBg)' : 'var(--dangerSoft)', deltaFg: dlt >= 0 ? 'var(--up)' : 'var(--danger)',
      kpis: [
        { value: full + ' з ' + cur.length, label: 'днів закрито повністю' },
        { value: done + ' з ' + total, label: this.ofTasks(total) + ' виконано' },
        { value: String(this.streaks(tasks).cur), label: this.pl(this.streaks(tasks).cur, 'день', 'дні', 'днів') + ' у серії' }
      ],
      cmp, cmpAria: 'Порівняння по днях: ' + cmp.map((b) => b.label + ' ' + this.pint(b.v) + '% проти ' + this.pint(b.pv) + '%').join(', '),
      dayLabels: days.map((x) => ({ label: this.WS[x.d.getDay()], color: x.i === 0 ? 'var(--accentText)' : 'var(--text3)' })),
      heat, trends, insights
    };
  }

  taskVM(t) {
    const pr = this.prog(t), done = pr >= 1, pct = Math.round(pr * 100), isCount = t.kind === 'count', ed = this.state.editing;
    const stepsArr = !isCount && Array.isArray(t.steps) ? t.steps : [], hasSteps = stepsArr.length > 0, sDone = stepsArr.filter((x) => x.done).length;
    const streak = this.goalStreak(t);
    return Object.assign(this.visionVM('task', t), {
      hasSteps, showBar: isCount || hasSteps, canSteps: !isCount && !ed,
      stepsLink: hasSteps ? 'Змінити кроки' : 'Додати кроки', stepsLabel: (hasSteps ? 'Змінити кроки: ' : 'Додати кроки: ') + t.title,
      openSteps: () => this.setState({ stepsId: t.id, stepDraft: '', toast: false }),
      steps: stepsArr.map((x) => ({ text: x.text, done: !!x.done, pressed: x.done ? 'true' : 'false', label: (x.done ? 'Зняти позначку з кроку: ' : 'Позначити крок виконаним: ') + x.text, toggle: () => this.toggleStep(t.id, x.id), bg: x.done ? 'var(--accent)' : 'transparent', border: x.done ? 'var(--accent)' : 'var(--ctrl)', color: x.done ? 'var(--text2)' : 'var(--text)', deco: x.done ? 'line-through' : 'none' })),
      hasStreak: streak >= 2, streakText: 'Серія ' + streak + ' ' + this.pl(streak, 'день', 'дні', 'днів') + ' поспіль',
      handleId: 'task-' + t.id, dragLabel: 'Змінити порядок: ' + t.title + '. Перетягніть або натискайте стрілки вгору і вниз', drag: (e) => this.dragStart(e, 'task', t.id), dragKey: (e) => this.dragKey(e, 'task', t.id),
      editing: ed, showCheck: !isCount && !ed, showCount: isCount && !ed, canLog: isCount && !ed, noLog: !(isCount && !ed),
      openLog: () => this.setState({ logId: t.id, logKind: 'task', logMode: 'add', logVal: '', logTarget: null, toast: false }), logLabel: 'Записати кількість: ' + t.title + ', зараз ' + (t.value || 0) + ' з ' + t.target,
      removeLabel: 'Прибрати ціль: ' + t.title, remove: () => this.removeTask(t.id), swipe: (e) => this.swipeStart(e, 'task', t.id),
      title: t.title, icon: this.I[t.icon], tint: 'var(--' + t.cat + 'Bg)', color: 'var(--' + t.cat + ')',
      isCount, isCheck: !isCount, done, notDone: !done, pct,
      meta: isCount ? (t.value + ' з ' + t.target + ' ' + t.unit + ' · ' + (t.value > t.target ? '+' + (t.value - t.target) + ' понад мету' : pct + '%')) : hasSteps ? (sDone + ' з ' + stepsArr.length + ' ' + (stepsArr.length % 10 === 1 && stepsArr.length % 100 !== 11 ? 'кроку' : 'кроків') + (t.note ? ' · ' + t.note : '')) : t.note,
      titleColor: (!isCount && done) ? 'var(--text2)' : 'var(--text)',
      deco: (!isCount && done) ? 'line-through' : 'none',
      pressed: done ? 'true' : 'false',
      checkLabel: (done ? 'Зняти позначку: ' : 'Позначити виконаним: ') + t.title,
      decDisabled: isCount ? t.value <= 0 : true, incDisabled: false,
      decLabel: 'Відняти ' + (t.step || 1) + ': ' + t.title, incLabel: 'Додати ' + (t.step || 1) + ': ' + t.title,
      incBg: done ? 'var(--accent)' : 'var(--accentSoft)', incColor: done ? 'var(--onAccent)' : 'var(--accentText)',
      toggle: () => this.toggle(t.id), inc: () => this.step(t.id, 1), dec: () => this.step(t.id, -1)
    });
  }

  fromKey(k) { const a = String(k).split('-').map(Number); return new Date(a[0], a[1], a[2]); }
  persistPhoto(id, url) { try { localStorage.setItem('habit-photo-' + id, url); return true; } catch (e) { try { localStorage.removeItem('habit-photo-' + id); } catch (x) {} return false; } }
  dropPhoto(id) { try { localStorage.removeItem('habit-photo-' + id); } catch (e) {} }
  findGoal(kind, id) { return (kind === 'long' ? this.state.longs : kind === 'dream' ? this.state.dreams : this.state.tasks).find((g) => g.id === id); }
  listKey(kind) { return kind === 'long' ? 'longs' : kind === 'dream' ? 'dreams' : 'tasks'; }
  visionVM(kind, g) {
    const url = g.photo ? this.photos[g.photo] : null, cap = typeof g.caption === 'string' ? g.caption : '';
    const has = !!url || !!cap.trim();
    return {
      hasVision: has, hasPhoto: !!url, photo: url || '', hasCaption: !!cap.trim(), caption: cap,
      capLine: kind === 'task' ? 'var(--' + g.cat + ')' : 'var(--accent)',
      viewLabel: 'Відкрити фото цілі: ' + g.title, openView: () => this.setState({ viewOf: { kind, id: g.id }, toast: false }),
      visionBtn: has ? 'Змінити фото й текст' : 'Фото й текст', visionLabel: (has ? 'Змінити фото й текст: ' : 'Додати фото й текст: ') + g.title,
      openVision: () => this.openVision(kind, g.id)
    };
  }
  openVision(kind, id) {
    const g = this.findGoal(kind, id);
    if (!g) return;
    this.setState({ vis: { kind, id, photo: g.photo ? this.photos[g.photo] || null : null, changed: false, caption: typeof g.caption === 'string' ? g.caption : '', err: '', busy: false }, viewOf: null, toast: false });
  }
  setVis(patch) { if (this.state.vis) this.setState({ vis: Object.assign({}, this.state.vis, patch) }); }
  pickPhoto(e, target) {
    const put = target === 'form' ? (p) => this.setLong(p) : (p) => put(p);
    const inp = e && e.target, f = inp && inp.files && inp.files[0];
    if (!f) return;
    try { inp.value = ''; } catch (x) {}
    if (f.type && !/^image\//.test(f.type)) { put({ err: 'Це не схоже на фото. Виберіть картинку.' }); return; }
    if (f.size > 30000000) { put({ err: 'Фото завелике. Виберіть менше.' }); return; }
    put({ busy: true, err: '' });
    const url = URL.createObjectURL(f), img = new Image();
    img.onload = () => {
      try {
        let w = img.naturalWidth, h = img.naturalHeight;
        const k = Math.min(1, 1000 / Math.max(w, h));
        w = Math.max(1, Math.round(w * k)); h = Math.max(1, Math.round(h * k));
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const ctx = c.getContext('2d'); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
        let data = c.toDataURL('image/jpeg', 0.78);
        if (data.length > 420000) data = c.toDataURL('image/jpeg', 0.62);
        put({ photo: data, changed: true, busy: false, err: '' });
      } catch (x) { put({ busy: false, err: 'Не вдалося обробити це фото. Спробуйте інше.' }); }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => { URL.revokeObjectURL(url); put({ busy: false, err: 'Не вдалося відкрити це фото. Спробуйте інше.' }); };
    img.src = url;
  }
  saveVision() {
    const v = this.state.vis;
    if (!v || v.busy) return;
    const g = this.findGoal(v.kind, v.id);
    if (!g) { this.setState({ vis: null }); return; }
    const caption = (v.caption || '').slice(0, 300);
    let photo = g.photo || null;
    if (v.changed) {
      if (v.photo) {
        const nid = 'p' + (++this.cid) + '-' + Date.now();
        if (!this.persistPhoto(nid, v.photo)) { this.setVis({ err: 'На телефоні не вистачає місця для цього фото. Спробуйте прибрати фото з іншої цілі.' }); return; }
        this.photos[nid] = v.photo;
        if (photo) { this.dropPhoto(photo); delete this.photos[photo]; }
        photo = nid;
      } else if (photo) { this.dropPhoto(photo); delete this.photos[photo]; photo = null; }
    }
    const upd = (x) => { const c = Object.assign({}, x); if (photo) c.photo = photo; else delete c.photo; if (caption.trim()) c.caption = caption; else delete c.caption; return c; };
    const key = this.listKey(v.kind);
    this.setState({ [key]: this.state[key].map((x) => (x.id === v.id ? upd(x) : x)), vis: null });
  }
  visSheetVM() {
    const v = this.state.vis;
    if (!v) return { dialog: 'Фото й текст', title: '', hasPhoto: false, noPhoto: true, photo: '', pickText: 'Додати фото', draft: '', hasErr: false, err: '', busy: false, saveOp: '1' };
    const g = this.findGoal(v.kind, v.id);
    return { dialog: 'Фото й текст для цілі ' + (g ? g.title : ''), title: g ? g.title : '', hasPhoto: !!v.photo, noPhoto: !v.photo, photo: v.photo || '', pickText: v.busy ? 'Обробляю фото…' : 'Додати фото', draft: v.caption, hasErr: !!v.err, err: v.err, busy: !!v.busy, saveOp: v.busy ? '.5' : '1' };
  }
  viewVM() {
    const o = this.state.viewOf, g = o ? this.findGoal(o.kind, o.id) : null;
    if (!g || !g.photo || !this.photos[g.photo]) return { dialog: '', title: '', photo: '', alt: '', hasCaption: false, caption: '', edit: () => {} };
    return { dialog: 'Фото цілі ' + g.title, title: g.title, photo: this.photos[g.photo], alt: 'Фото до цілі ' + g.title, hasCaption: !!(g.caption || '').trim(), caption: g.caption || '', edit: () => this.openVision(o.kind, o.id) };
  }
  backupData() {
    const s = this.state;
    const photos = {};
    s.tasks.concat(s.longs, s.dreams).forEach((g) => { if (g.photo && this.photos[g.photo]) photos[g.photo] = this.photos[g.photo]; });
    return { app: 'habit-tracker', v: 1, exported: new Date().toISOString(), date: this.key(this.today), tasks: s.tasks, longs: s.longs, dreams: s.dreams, theme: s.theme, history: this.history, photos };
  }
  exportBackup() {
    const json = JSON.stringify(this.backupData());
    const name = 'habit-backup-' + this.iso(this.today) + '.json';
    const done = () => this.setState({ lastBackup: this.key(this.today), bkMsg: 'Копію збережено у файл ' + name + '. Тримайте його в Файлах, на Google Диску чи в Telegram.', bkErr: false });
    const fail = () => this.setState({ bkMsg: 'Не вдалося зберегти файл. Спробуйте ще раз.', bkErr: true });
    try {
      const blob = new Blob([json], { type: 'application/json' });
      const nav = typeof navigator !== 'undefined' ? navigator : {};
      const ios = /iPad|iPhone|iPod/.test(nav.userAgent || '') || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1);
      if (ios && typeof File !== 'undefined' && nav.canShare && nav.share) {
        const file = new File([blob], name, { type: 'application/json' });
        if (nav.canShare({ files: [file] })) {
          nav.share({ files: [file], title: 'Резервна копія трекера' }).then(done).catch((e) => { if (!e || e.name !== 'AbortError') fail(); });
          return;
        }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = name; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      done();
    } catch (e) { fail(); }
  }
  importFile(e) {
    const inp = e && e.target, f = inp && inp.files && inp.files[0];
    if (!f) return;
    const reset = () => { try { inp.value = ''; } catch (x) {} };
    if (f.size > 5000000) { reset(); this.setState({ bkMsg: 'Файл завеликий для резервної копії трекера.', bkErr: true }); return; }
    const rd = new FileReader();
    rd.onload = () => {
      reset();
      const r = this.parseBackup(String(rd.result || ''));
      if (!r) { this.setState({ bkMsg: 'Цей файл не схожий на резервну копію трекера. Дані не змінено.', bkErr: true }); return; }
      this.setState({ imp: r, bkMsg: '', bkErr: false, toast: false });
    };
    rd.onerror = () => { reset(); this.setState({ bkMsg: 'Не вдалося прочитати файл. Дані не змінено.', bkErr: true }); };
    rd.readAsText(f);
  }
  parseBackup(text) {
    let o;
    try { o = JSON.parse(text); } catch (e) { return null; }
    if (!o || typeof o !== 'object' || !Array.isArray(o.tasks)) return null;
    const fin = (v) => typeof v === 'number' && isFinite(v);
    const str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
    const okKey = (k) => /^\d{4}-\d{1,2}-\d{1,2}$/.test(k);
    const tasks = [];
    o.tasks.slice(0, 300).forEach((t, i) => {
      if (!t || typeof t !== 'object') return;
      const title = str(t.title, 80).trim();
      if (!title) return;
      const cat = this.ORDER.indexOf(t.cat) >= 0 ? t.cat : 'health';
      const icon = typeof t.icon === 'string' && this.I[t.icon] ? t.icon : this.CAT_ICON[cat];
      const id = str(t.id, 60) || 'r' + i + '-' + Date.now();
      if (t.kind === 'count') {
        const target = fin(t.target) && t.target > 0 ? Math.min(99999, Math.round(t.target)) : 1;
        const step = fin(t.step) && t.step > 0 ? Math.round(t.step) : this.goalStep(target);
        const value = fin(t.value) && t.value > 0 ? Math.min(99999, Math.round(t.value)) : 0;
        tasks.push({ id, title, cat, icon, kind: 'count', target, step, unit: str(t.unit, 20) || 'разів', value });
      } else {
        const ct = { id, title, cat, icon, kind: 'check', done: t.done === true, note: str(t.note, 40) };
        if (Array.isArray(t.steps)) { const st = t.steps.slice(0, 12).filter((x) => x && typeof x === 'object' && str(x.text, 60).trim()).map((x, j) => ({ id: str(x.id, 40) || 's' + j + '-' + i, text: str(x.text, 60).trim(), done: x.done === true })); if (st.length) ct.steps = st; }
        tasks.push(ct);
      }
    });
    const longs = [];
    (Array.isArray(o.longs) ? o.longs : []).slice(0, 100).forEach((g, i) => {
      if (!g || typeof g !== 'object') return;
      const title = str(g.title, 80).trim();
      if (!title || !fin(g.total) || g.total <= 0) return;
      longs.push({ id: str(g.id, 60) || 'R' + i + '-' + Date.now(), title, icon: typeof g.icon === 'string' && this.I[g.icon] ? g.icon : 'target', total: Math.round(g.total), value: fin(g.value) && g.value > 0 ? Math.round(g.value) : 0, unit: str(g.unit, 20) || 'разів', start: fin(g.start) ? g.start : this.today.getTime(), end: fin(g.end) ? g.end : this.today.getTime() });
    });
    const history = {};
    const h = o.history && typeof o.history === 'object' ? o.history : {};
    Object.keys(h).slice(0, 5000).forEach((k) => {
      const d = h[k];
      if (!okKey(k) || !d || typeof d !== 'object' || !fin(d.frac)) return;
      const cats = {};
      if (d.cats && typeof d.cats === 'object') this.ORDER.forEach((c) => { if (fin(d.cats[c])) cats[c] = Math.max(0, Math.min(1, d.cats[c])); });
      history[k] = { has: d.has !== false, frac: Math.max(0, Math.min(1, d.frac)), done: fin(d.done) ? Math.max(0, Math.round(d.done)) : 0, total: fin(d.total) ? Math.max(0, Math.round(d.total)) : 0, cats };
      if (Array.isArray(d.ids)) history[k].ids = d.ids.filter((x) => typeof x === 'string').slice(0, 300).map((x) => x.slice(0, 60));
    });
    const vis = (src, dst) => { if (typeof src.caption === 'string' && src.caption.trim()) dst.caption = src.caption.slice(0, 300); if (typeof src.photo === 'string' && /^[A-Za-z0-9_-]{1,60}$/.test(src.photo)) dst.photo = src.photo; };
    const srcT = {}, srcL = {};
    o.tasks.forEach((t) => { if (t && typeof t.id === 'string') srcT[t.id] = t; });
    (Array.isArray(o.longs) ? o.longs : []).forEach((g) => { if (g && typeof g.id === 'string') srcL[g.id] = g; });
    tasks.forEach((t) => { if (srcT[t.id]) vis(srcT[t.id], t); });
    longs.forEach((g) => { if (srcL[g.id]) vis(srcL[g.id], g); });
    const dreams = [];
    (Array.isArray(o.dreams) ? o.dreams : []).slice(0, 100).forEach((d, i) => {
      if (!d || typeof d !== 'object') return;
      const title = str(d.title, 80).trim();
      if (!title) return;
      const x = { id: str(d.id, 60) || 'Dr' + i + '-' + Date.now(), title, start: fin(d.start) ? d.start : this.today.getTime(), end: fin(d.end) ? d.end : null };
      if (d.done === true) { x.done = true; if (fin(d.doneAt)) x.doneAt = d.doneAt; }
      vis(d, x); dreams.push(x);
    });
    const photos = {}, ph = o.photos && typeof o.photos === 'object' ? o.photos : {};
    tasks.concat(longs, dreams).forEach((g) => {
      if (!g.photo) return;
      const u = ph[g.photo];
      if (typeof u === 'string' && u.length < 3000000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(u)) photos[g.photo] = u; else delete g.photo;
    });
    if (!tasks.length && !longs.length && !dreams.length && !Object.keys(history).length) return null;
    const date = typeof o.date === 'string' && okKey(o.date) ? o.date : null;
    return { tasks, longs, dreams, history, date, photos, theme: o.theme === 'light' ? 'light' : o.theme === 'dark' ? 'dark' : null };
  }
  confirmImport() {
    const r = this.state.imp;
    if (!r) return;
    try { if (this.STORE && typeof localStorage !== 'undefined') localStorage.setItem(this.STORE + '-before-import', localStorage.getItem(this.STORE) || ''); } catch (e) {}
    let tasks = r.tasks.map((t) => this.migrateTask(t));
    const history = Object.assign({}, this.history, r.history);
    if (r.date && r.date !== this.key(this.today)) {
      const past = this.todayData(tasks);
      if (past.has && !history[r.date]) history[r.date] = past;
      tasks = tasks.map((t) => this.dayReset(t));
    }
    this.history = history;
    let lost = 0;
    const fix = (g) => {
      if (!g.photo) return g;
      const u = (r.photos || {})[g.photo];
      if (u && this.persistPhoto(g.photo, u)) { this.photos[g.photo] = u; return g; }
      lost++; const c = Object.assign({}, g); delete c.photo; return c;
    };
    tasks = tasks.map(fix);
    const longs = r.longs.map(fix), dreams = (r.dreams || []).map(fix);
    const patch = { tasks, longs, dreams, imp: null, bkMsg: 'Прогрес відновлено з копії.' + (lost ? ' Частину фото не вдалося зберегти: на телефоні не вистачає місця.' : ''), bkErr: false, editing: false, undo: null };
    if (r.theme) patch.theme = r.theme;
    this.setState(patch);
  }
  backupVM() {
    const s = this.state, k = s.lastBackup;
    let last = 'Копію ще не зберігали', lastColor = 'var(--text3)';
    if (k) {
      const d = this.fromKey(k), days = Math.round((this.today.getTime() - d.getTime()) / 86400000);
      last = 'Остання копія: ' + (days <= 0 ? 'сьогодні' : days === 1 ? 'вчора' : d.getDate() + ' ' + this.MG[d.getMonth()]);
      lastColor = days > 7 ? 'var(--accentText)' : 'var(--up)';
    }
    return { last, lastColor, hasMsg: !!s.bkMsg, msg: s.bkMsg, msgColor: s.bkErr ? 'var(--danger)' : 'var(--text2)' };
  }
  impVM() {
    const r = this.state.imp;
    if (!r) return { tasks: 0, longs: 0, days: 0, text: '' };
    const when = r.date ? ' від ' + this.fromKey(r.date).getDate() + ' ' + this.MG[this.fromKey(r.date).getMonth()] : '';
    return { tasks: r.tasks.length, longs: r.longs.length + (r.dreams || []).length, days: Object.keys(r.history).length, text: 'Щоденні цілі й цілі на термін з копії' + when + ' замінять поточні. Історію днів буде обʼєднано, тож жоден день не загубиться.' };
  }
  swipeStart(e, kind, id) {
    if (!e || (e.button != null && e.button > 0) || this.state.editing || this.swipeBusy) return;
    const el = e.currentTarget, bg = el && el.previousElementSibling;
    if (!el) return;
    const sx = e.clientX, sy = e.clientY, pid = e.pointerId;
    const w = el.offsetWidth || 340, limit = Math.min(120, w * 0.35);
    let mode = 0, off = 0;
    const set = (x, anim) => {
      el.style.transition = anim ? 'transform .22s cubic-bezier(.2,.8,.2,1)' : 'none';
      el.style.transform = x ? 'translateX(' + x + 'px)' : '';
      if (bg) {
        bg.style.transition = anim ? 'width .22s cubic-bezier(.2,.8,.2,1), opacity .22s' : 'none';
        bg.style.width = (x ? Math.min(w, -x + 26) : 0) + 'px';
        bg.style.opacity = x ? (-x >= limit ? '1' : '.75') : '0';
      }
    };
    const stopClick = (c) => { c.stopPropagation(); c.preventDefault(); window.removeEventListener('click', stopClick, true); };
    const off3 = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); };
    const mv = (ev) => {
      if (ev.pointerId !== pid) return;
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (mode === 0) {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { mode = -1; off3(); return; }
        if (dx < -10 && Math.abs(dx) > Math.abs(dy) * 1.3) { mode = 1; try { el.setPointerCapture(pid); } catch (x) {} } else return;
      }
      if (ev.cancelable) ev.preventDefault();
      off = Math.min(0, dx);
      set(off, false);
    };
    const up = (ev) => {
      if (ev.pointerId !== pid) return;
      off3();
      if (mode !== 1) return;
      window.addEventListener('click', stopClick, true);
      setTimeout(() => window.removeEventListener('click', stopClick, true), 400);
      if (-off >= limit) {
        this.swipeBusy = true;
        set(-w - 30, true);
        setTimeout(() => {
          el.style.transition = 'none'; el.style.transform = '';
          if (bg) { bg.style.transition = 'none'; bg.style.width = '0px'; bg.style.opacity = '0'; }
          this.swipeBusy = false;
          if (kind === 'long') this.removeLong(id); else if (kind === 'dream') this.removeDream(id); else this.removeTask(id);
        }, 200);
      } else set(0, true);
    };
    const cancel = (ev) => { if (ev.pointerId !== pid) return; off3(); if (mode === 1) set(0, true); };
    window.addEventListener('pointermove', mv);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', cancel);
  }
  renderVals() {
    const s = this.state, I = this.I, tasks = s.tasks, td = this.todayData(tasks);
    const todayT = this.today.getTime();
    const dark = s.theme !== 'light';

    const tabs = [['today', 'Сьогодні', I.today], ['goals', 'Цілі', I.target], ['stats', 'Статистика', I.stats], ['week', 'Тиждень', I.trend], ['history', 'Історія', I.cal]].map((x) => ({
      label: x[1], icon: x[2], cls: s.tab === x[0] ? 'on' : '', current: s.tab === x[0] ? 'page' : 'false', go: () => this.setTab(x[0])
    }));

    const groups = this.ORDER.map((c) => {
      const ts = tasks.filter((t) => t.cat === c);
      return {
        name: this.CATS[c], summary: ts.length ? ts.filter((t) => this.prog(t) >= 1).length + ' з ' + ts.length : 'Ще немає цілей',
        tasks: ts.map((t) => this.taskVM(t)), add: () => this.openSheet(c), addLabel: 'Додати ціль у категорію ' + this.CATS[c]
      };
    });
    const rem = td.total - td.done;
    const started = tasks.filter((t) => t.kind === 'count' && t.value > 0 && t.value < t.target).length;
    const sumPct = this.pint(td.frac);
    const sum = {
      pct: sumPct, off: (this.C_SUM * (1 - td.frac)).toFixed(2), op: td.frac > 0 ? 1 : 0,
      title: td.done + ' з ' + td.total + ' ' + this.ofTasks(td.total),
      line: td.frac >= 1 ? 'День закрито. Так тримати!' : 'Ще ' + rem + ' ' + this.pl(rem, 'задача', 'задачі', 'задач') + ' до повного дня' + (started ? ', ' + started + ' вже ' + this.pl(started, 'почата', 'почато', 'почато') : ''),
      aria: 'Виконано ' + sumPct + '%, ' + td.done + ' з ' + td.total + ' ' + this.ofTasks(td.total) + '. Відкрити статистику'
    };

    const pd = this.periodData(s.period, tasks);
    const ready = s.ringReady;
    const shown = s.shownPct == null ? pd.pctInt : s.shownPct;
    const big = {
      off: ready ? (this.C_BIG * (1 - pd.frac)).toFixed(2) : this.C_BIG, op: ready && pd.frac > 0 ? 1 : 0,
      pct: shown, sub: pd.done + ' з ' + pd.total + ' ' + this.ofTasks(pd.total), glow: pd.frac >= 1 && ready ? 'glow' : '',
      aria: 'Виконано ' + pd.pctInt + '%, ' + pd.done + ' з ' + pd.total + ' ' + this.ofTasks(pd.total)
    };
    const segList = [['day', 'День'], ['week', 'Тиждень'], ['month', 'Місяць']];
    const segIdx = segList.findIndex((x) => x[0] === s.period);
    const segs = segList.map((x) => ({ label: x[1], cls: s.period === x[0] ? 'on' : '', pressed: s.period === x[0] ? 'true' : 'false', pick: () => this.setPeriod(x[0]) }));
    const cats = this.ORDER.map((c) => {
      const v = pd.cats[c], has = v != null;
      return {
        name: this.CATS[c], pct: has ? this.pint(v) + '%' : '—', grad: 'url(#g-' + c + ')',
        track: 'var(--' + c + 'Bg)',
        off: ready && has ? (this.C_CAT * (1 - v)).toFixed(2) : this.C_CAT, op: ready && has && v > 0 ? 1 : 0,
        aria: this.CATS[c] + ': ' + (has ? this.pint(v) + '%' : 'немає задач')
      };
    });
    const perfect = pd.has && pd.frac >= 1;
    const perfectText = s.period === 'day' ? 'Усі задачі виконано' : s.period === 'week' ? 'Ідеальний тиждень' : 'Ідеальний місяць';
    let noteText = '';
    if (!perfect) {
      if (s.period === 'day') {
        const part = tasks.find((t) => t.kind === 'count' && t.value > 0 && t.value < t.target);
        noteText = part ? 'Частковий прогрес теж рахується: ' + part.title.toLowerCase() + ' ' + part.value + ' з ' + part.target + ' дає ' + Math.round(this.prog(part) * 100) + '%.' : 'Задачі з кількістю рахуються частково, наприклад 15 з 30 = 50%.';
      } else noteText = 'Середній відсоток виконання за кожен день періоду.';
    }
    const periodCaption = s.period === 'day' ? 'Сьогодні, ' + this.today.getDate() + ' ' + this.MG[this.today.getMonth()]
      : this.range(this.shift(this.today, s.period === 'week' ? -6 : -29), this.today);
    const stk = this.streaks(tasks);
    const st = { cur: stk.cur, curUnit: this.pl(stk.cur, 'день', 'дні', 'днів'), best: stk.best, bestUnit: this.pl(stk.best, 'день', 'дні', 'днів') };

    const y = s.viewY, m = s.viewM;
    const lead = (new Date(y, m, 1).getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push({ blank: true, real: false });
    for (let d = 1; d <= dim; d++) {
      const date = new Date(y, m, d), t = date.getTime();
      const isT = t === todayT, fut = t > todayT;
      const info = isT ? (td.has ? td : null) : (fut ? null : (this.history[this.key(date)] || null));
      const f = info ? info.frac : 0, full = !!info && f >= 1;
      cells.push({
        blank: false, real: true, day: d,
        cls: [full ? 'full' : '', isT ? 'today' : '', fut ? 'future' : '', t === s.selT ? 'sel' : ''].join(' ').trim(),
        off: (this.C_CAL * (1 - f)).toFixed(2), ringOp: info && f > 0 ? 1 : 0, trackOp: info ? 1 : 0, discOp: full ? 1 : 0,
        aria: d + ' ' + this.MG[m] + (isT ? ', сьогодні' : '') + (info ? ', виконано ' + this.pint(f) + '%' : ''),
        pick: () => this.setState({ selT: t })
      });
    }
    const viewIdx = y * 12 + m, curIdx = this.today.getFullYear() * 12 + this.today.getMonth();
    const minD = this.shift(this.today, -this.BACK);
    const hasHistory = Object.keys(this.history).length > 0;
    const minIdx = hasHistory ? minD.getFullYear() * 12 + minD.getMonth() : curIdx;
    const cal = { title: this.MN[m] + ' ' + y, cells, prevDis: viewIdx <= minIdx, nextDis: viewIdx >= curIdx, prev: () => this.moveMonth(-1), next: () => this.moveMonth(1) };

    const sd = new Date(s.selT), sIsT = s.selT === todayT, sFut = s.selT > todayT;
    const sInfo = sIsT ? (td.has ? td : null) : (sFut ? null : (this.history[this.key(sd)] || null));
    const sel = {
      title: (sIsT ? 'Сьогодні' : this.WD[sd.getDay()]) + ', ' + sd.getDate() + ' ' + this.MG[sd.getMonth()],
      has: !!sInfo, none: !sInfo, pct: sInfo ? this.pint(sInfo.frac) : 0,
      sub: sInfo ? sInfo.done + ' з ' + sInfo.total + ' ' + this.ofTasks(sInfo.total) : (sFut ? 'Ще не настав' : 'Без записів'),
      emptyTitle: sFut ? 'Цей день ще попереду' : 'У цей день немає записів',
      emptyText: sFut ? 'Позначки зʼявляться, коли ви виконаєте задачі цього дня.' : 'Записи зʼявляються, коли ви відмічаєте задачі на вкладці «Сьогодні».',
      cats: this.ORDER.map((c) => { const v = sInfo ? sInfo.cats[c] : null, has = v != null; return { name: this.CATS[c], w: has ? Math.round(v * 100) : 0, val: has ? this.pint(v) + '%' : '—', color: 'var(--' + c + ')' }; })
    };

    const wk = []; const wkVals = [];
    for (let i = 6; i >= 0; i--) {
      const d = this.shift(this.today, -i), info = this.dayInfo(i, tasks), has = !!info && info.has, p = has ? this.pint(info.frac) : 0;
      if (has) wkVals.push(info.frac);
      wk.push({
        label: this.WS[d.getDay()], val: has ? p + '%' : '—', h: has ? Math.max(6, Math.round(p * 0.96)) : 6,
        bg: !has ? 'var(--calTrack)' : i === 0 ? 'linear-gradient(180deg, var(--ringA), var(--ringB))' : 'var(--barMuted)',
        color: i === 0 ? 'var(--accentText)' : 'var(--text3)', weight: i === 0 ? 700 : 500
      });
    }
    const wkAvg = wkVals.length ? this.pint(wkVals.reduce((a, b) => a + b, 0) / wkVals.length) : 0;
    const wkAria = 'Останні 7 днів: ' + wk.map((b) => b.label + ' ' + b.val).join(', ');

    const pts = []; const moVals = [];
    for (let i = 29; i >= 0; i--) {
      const info = this.dayInfo(i, tasks);
      if (!info || !info.has) continue;
      moVals.push(info.frac);
      pts.push({ x: 4 + (29 - i) * (266 / 29), y: 10 + (1 - info.frac) * 100 });
    }
    let line = '', area = '', lx = 0, ly = 0;
    const cl = (v) => Math.max(10, Math.min(110, v));
    if (pts.length) {
      line = 'M' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1);
      for (let k = 0; k < pts.length - 1; k++) {
        const p0 = pts[k - 1] || pts[k], p1 = pts[k], p2 = pts[k + 1], p3 = pts[k + 2] || p2;
        line += ' C' + (p1.x + (p2.x - p0.x) / 6).toFixed(1) + ',' + cl(p1.y + (p2.y - p0.y) / 6).toFixed(1) + ' ' + (p2.x - (p3.x - p1.x) / 6).toFixed(1) + ',' + cl(p2.y - (p3.y - p1.y) / 6).toFixed(1) + ' ' + p2.x.toFixed(1) + ',' + p2.y.toFixed(1);
      }
      const last = pts[pts.length - 1];
      area = line + ' L' + last.x.toFixed(1) + ',110 L' + pts[0].x.toFixed(1) + ',110 Z';
      lx = last.x.toFixed(1); ly = last.y.toFixed(1);
    }
    const d0 = this.shift(this.today, -29), d1 = this.shift(this.today, -15);
    const moAvg = moVals.length ? this.pint(moVals.reduce((a, b) => a + b, 0) / moVals.length) : 0;
    const mo = { line, area, lx, ly, avg: moAvg, l0: d0.getDate() + ' ' + this.MS[d0.getMonth()], l1: d1.getDate() + ' ' + this.MS[d1.getMonth()], aria: 'Останні 30 днів, середнє ' + moAvg + '%' };

    const presets = this.presetList().filter((pr) => pr.cat === s.sheetCat).map((pr) => {
      const added = tasks.some((t) => t.id === pr.id);
      return { title: pr.title, meta: pr.meta, icon: I[pr.icon], tint: 'var(--' + pr.cat + 'Bg)', color: 'var(--' + pr.cat + ')', added, stateText: added ? 'Додано' : 'Обрати', stateColor: added ? 'var(--text3)' : 'var(--accentText)', add: () => this.choosePreset(pr.id) };
    });

    return {
      themeClass: dark ? 'dark' : 'light',
      themeIcon: dark ? I.sun : I.moon, themeLabel: dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему',
      toggleTheme: () => this.setState({ theme: dark ? 'light' : 'dark' }),
      isToday: s.tab === 'today', isStats: s.tab === 'stats', isHistory: s.tab === 'history', isWeek: s.tab === 'week', isGoals: s.tab === 'goals', editingLongs: s.editing && (s.goalsView === 'dream' ? s.dreams.length > 0 : s.longs.length > 0), longKpis: this.longKpis(), wa: this.weekAnalysis(tasks),
      tabs, goStats: () => this.setTab('stats'), goToday: () => this.setTab('today'),
      dateLong: this.WD[this.today.getDay()] + ', ' + this.today.getDate() + ' ' + this.MG[this.today.getMonth()],
      hasTasks: tasks.length > 0, noTasks: tasks.length === 0, groups, sum,
      editing: s.editing && tasks.length > 0, notEditing: !s.editing, canEdit: tasks.length > 0,
      longs: s.longs.map((g) => this.longVM(g)), hasLongs: s.longs.length > 0, noLongs: s.longs.length === 0,
      viewLongs: s.goalsView !== 'dream', viewDreams: s.goalsView === 'dream', dreams: s.dreams.map((d) => this.dreamVM(d)), hasDreams: s.dreams.length > 0, noDreams: s.dreams.length === 0,
      canEditGoals: s.goalsView === 'dream' ? s.dreams.length > 0 : s.longs.length > 0,
      goalsSegX: s.goalsView === 'dream' ? '100%' : '0%',
      goalsSeg: [['long', 'На термін', s.longs.length], ['dream', 'Мрії', s.dreams.length]].map((x) => { const on = (s.goalsView === 'dream') === (x[0] === 'dream'); return { label: x[1] + (x[2] ? ' · ' + x[2] : ''), pressed: on ? 'true' : 'false', fg: on ? 'var(--text)' : 'var(--text2)', pick: () => this.setState({ goalsView: x[0], editing: false }) }; }),
      openDream: () => this.setState({ longSheet: true, lform: this.freshLong('dream'), toast: false }),
      longSummary: s.longs.length ? s.longs.length + ' ' + this.pl(s.longs.length, 'ціль', 'цілі', 'цілей') : 'Ще немає',
      openLong: () => this.setState({ longSheet: true, lform: this.freshLong(), toast: false }), closeLong: () => this.setState({ longSheet: false }),
      longSheet: s.longSheet, saveLong: (e) => this.saveLong(e), lf: this.longFormVM(dark),
      toggleEdit: () => this.setState({ editing: !s.editing, sheet: false }),
      editLabel: s.editing ? 'Готово' : 'Редагувати цілі: прибрати або змінити порядок', editPressed: s.editing ? 'true' : 'false',
      editIcon: s.editing ? 'M20 6L9 17l-5-5' : 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
      editBg: s.editing ? 'var(--accent)' : 'var(--surface)', editFg: s.editing ? 'var(--onAccent)' : 'var(--text)',
      logOpen: !!this.logVM(), log: this.logVM() || {}, closeLog: () => this.setState({ logId: null, logVal: '', logTarget: null }), saveLog: (e) => this.saveLog(e),
      verLine: 'Версія ' + this.VERSION + ' · ' + this.CHANGELOG[0].date, verAria: 'Версія ' + this.VERSION + ', показати список змін', verOpen: !!s.verOpen, openVer: () => this.setState({ verOpen: true, toast: false }), closeVer: () => this.setState({ verOpen: false }),
      bkNudge: this.backupNudge(),
      visOpen: !!s.vis, vs: this.visSheetVM(), viewOpen: !!s.viewOf && !!this.viewVM().photo, vw: this.viewVM(), closeView: () => this.setState({ viewOf: null }), closeVision: () => this.setState({ vis: null }), pickPhoto: (e) => this.pickPhoto(e), clearPhoto: () => this.setVis({ photo: null, changed: true, err: '' }), setCaption: (e) => this.setVis({ caption: e && e.target ? String(e.target.value).slice(0, 300) : '' }), saveVision: () => this.saveVision(),
      stepsOpen: !!s.stepsId, sp: this.stepsVM(), stepDraft: s.stepDraft, closeSteps: () => this.setState({ stepsId: null, stepDraft: '' }), addStep: (e) => this.addStep(e), setStepDraft: (e) => this.setState({ stepDraft: e && e.target ? String(e.target.value).slice(0, 60) : '' }),
      changelog: this.CHANGELOG.map((c, i) => ({ v: c.v, date: c.date, items: c.items, color: i === 0 ? 'var(--accentText)' : 'var(--text)' })),
      bk: this.backupVM(), imp: this.impVM(), impOpen: !!s.imp, exportBackup: () => this.exportBackup(), importFile: (e) => this.importFile(e), confirmImport: () => this.confirmImport(), cancelImport: () => this.setState({ imp: null }),
      undoOn: !!s.undo, undoText: s.undo ? '«' + s.undo.item.title + '» прибрано' : '', undoRemove: () => this.undoRemove(),
      openSheet: () => this.openSheet(), closeSheet: () => this.setState({ sheet: false }), sheet: s.sheet, presets,
      chips: this.ORDER.map((c) => { const on = s.sheetCat === c; return { name: this.CATS[c], pressed: on ? 'true' : 'false', bg: on ? 'var(--' + c + 'Bg)' : 'var(--surface2)', fg: on ? 'var(--text)' : 'var(--text2)', ring: on ? 'var(--' + c + ')' : 'transparent', pick: () => this.setState({ sheetCat: c }) }; }),
      modes: [['presets', 'Готові цілі'], ['custom', 'Своя ціль']].map((x) => ({ label: x[1], cls: s.sheetMode === x[0] ? 'on' : '', pressed: s.sheetMode === x[0] ? 'true' : 'false', pick: () => this.setState(x[0] === 'custom' ? { sheetMode: 'custom', form: this.freshForm() } : { sheetMode: 'presets' }) })),
      modeX: s.sheetMode === 'custom' ? '100%' : '0%', modePresets: s.sheetMode === 'presets', modeCustom: s.sheetMode === 'custom',
      kinds: [['check', 'Разово', 'Одна галочка'], ['count', 'Кількість', 'Наприклад, 20 разів']].map((x) => { const on = s.form.kind === x[0]; return { label: x[1], hint: x[2], pressed: on ? 'true' : 'false', bg: on ? 'var(--accentSoft)' : 'var(--surface2)', ring: on ? 'var(--accent)' : 'transparent', fg: on ? 'var(--accentText)' : 'var(--text)', pick: () => this.setForm({ kind: x[0] }) }; }),
      form: {
        title: s.form.title, unit: s.form.unit, target: s.form.target, targetText: String(s.form.target), isCount: s.form.kind === 'count',
        invalid: !(s.form.title || '').trim() || (s.form.kind === 'count' && !(parseInt(s.form.target, 10) > 0)), decDis: !(parseInt(s.form.target, 10) > 1),
        submitLabel: 'Додати в «' + this.CATS[s.sheetCat] + '»',
        inc: () => this.bumpTarget(1), dec: () => this.bumpTarget(-1)
      },
      setTitle: (e) => this.setForm({ title: e && e.target ? e.target.value : '' }),
      setUnit: (e) => this.setForm({ unit: e && e.target ? e.target.value : '' }),
      setTarget: (e) => { const c = this.digits(e, 5); this.setForm({ target: c === '' ? '' : parseInt(c, 10) }); },
      submitCustom: (e) => this.addCustom(e),
      selectAll: (e) => { const el = e && e.target; if (el && el.select) setTimeout(() => { try { el.select(); } catch (x) {} }, 0); },
      toast: s.toast, toastText: td.done + ' з ' + td.total + ' ' + this.ofTasks(td.total) + ' виконано',
      periodCaption, segs, segX: 'calc(' + segIdx + ' * 100%)', statsHas: pd.has, statsEmpty: !pd.has,
      big, cats, perfect, perfectText, showNote: !perfect && noteText !== '', noteText, st,
      confettiOn: s.confettiOn, pieces: this.pieces,
      weekNames: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'], cal, sel,
      chartsHas: hasHistory, chartsEmpty: !hasHistory, wk, wkAvg, wkAria, mo
    };
  }
}

preact.render(preact.h(Component, {}), document.getElementById('app'));
