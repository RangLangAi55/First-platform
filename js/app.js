// ============================================================
// 藏文词典翻译平台 - 应用逻辑 (含生词本 & 阅读)
// ============================================================

const App = {
  currentView: 'alphabet',
  currentTab: 'learn',
  currentReadView: 'proverbs',
  currentStoryId: null,
  flashcardCategory: null,
  flashcardIndex: 0,
  flashcardWords: [],
  wordbook: [],       // 生词本列表
  showTranslation: {}, // 故事阅读翻译切换

  // ================================================================
  // 初始化
  // ================================================================
  init() {
    this.loadWordbook();
    this.updateWordbookUI();
    this.bindTabs();
    this.bindLearnMenu();
    this.bindReadMenu();
    this.bindSearch();
    this.bindModals();
    this.bindKeyboard();
    this.renderView('alphabet');
    this.createReadMenu();
  },

  // ================================================================
  // 生词本 (localStorage)
  // ================================================================
  loadWordbook() {
    try {
      this.wordbook = JSON.parse(localStorage.getItem('tibetan-wordbook') || '[]');
    } catch(e) {
      this.wordbook = [];
    }
  },

  saveWordbook() {
    localStorage.setItem('tibetan-wordbook', JSON.stringify(this.wordbook));
    this.updateWordbookUI();
  },

  isInWordbook(word) {
    // 用藏文+威利作为唯一标识
    return this.wordbook.some(w => w.tibetan === word.tibetan && w.wylie === word.wylie);
  },

  toggleWordbook(word) {
    if (this.isInWordbook(word)) {
      this.wordbook = this.wordbook.filter(w => !(w.tibetan === word.tibetan && w.wylie === word.wylie));
      this.toast('已从生词本移除');
    } else {
      this.wordbook.push({
        tibetan: word.tibetan,
        wylie: word.wylie,
        chinese: word.chinese,
        english: word.english,
        category: word.category || '',
        addedAt: new Date().toISOString()
      });
      this.toast('⭐ 已添加到生词本');
    }
    this.saveWordbook();
    // 刷新当前视图中的 ⭐ 状态
    this.refreshStarState();
  },

  showWordbook() {
    const list = document.getElementById('wordbook-list');
    if (this.wordbook.length === 0) {
      list.innerHTML = `
        <div class="wordbook-empty">
          <p>✨ 还没有收藏任何词汇</p>
          <p class="empty-hint">在学习或搜索页面点击词汇旁边的 ⭐ 即可收藏</p>
        </div>`;
    } else {
      list.innerHTML = this.wordbook.map((w, i) => `
        <div class="wordbook-item">
          <span class="wb-tibetan">${w.tibetan}</span>
          <span class="wb-info">${w.chinese} · ${w.english} ${w.wylie ? `<br><small style="color:var(--text-light);">${w.wylie}</small>` : ''}</span>
          ${w.category ? `<small style="color:var(--text-light);">${w.category.split('·')[0].trim()}</small>` : ''}
          <button class="wb-remove" onclick="App.removeWordbookItem(${i})" title="移除">✕</button>
        </div>
      `).join('');
    }

    document.getElementById('wordbook-stats').textContent = `收藏了 ${this.wordbook.length} 个词汇`;
    document.getElementById('wordbook-modal').style.display = 'flex';
  },

  removeWordbookItem(idx) {
    this.wordbook.splice(idx, 1);
    this.saveWordbook();
    this.showWordbook();  // refresh modal
    this.refreshStarState();
  },

  clearWordbook() {
    if (this.wordbook.length === 0) return;
    if (confirm(`确定要清空生词本中的 ${this.wordbook.length} 个词汇吗？此操作不可撤销。`)) {
      this.wordbook = [];
      this.saveWordbook();
      this.refreshStarState();
      document.getElementById('wordbook-modal').style.display = 'none';
      this.toast('🗑️ 生词本已清空');
    }
  },

  exportWordbook() {
    if (this.wordbook.length === 0) { this.toast('生词本为空，无内容可导出'); return; }
    let text = '藏文词典平台 - 我的生词本\n';
    text += '='.repeat(40) + '\n\n';
    this.wordbook.forEach((w, i) => {
      text += `${i + 1}. ${w.tibetan}\n`;
      text += `   威利: ${w.wylie}\n`;
      text += `   中文: ${w.chinese}\n`;
      text += `   English: ${w.english}\n`;
      if (w.category) text += `   分类: ${w.category.split('·')[0].trim()}\n`;
      text += '\n';
    });
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '藏文生词本.txt';
    a.click();
    URL.revokeObjectURL(url);
    this.toast('📥 生词本已导出');
  },

  updateWordbookUI() {
    const countEl = document.getElementById('wb-count');
    if (countEl) countEl.textContent = this.wordbook.length;
  },

  // 刷新当前页面中所有 ⭐ 状态
  refreshStarState() {
    document.querySelectorAll('.wb-star').forEach(el => {
      const tibetan = el.dataset.wbTibetan;
      const wylie = el.dataset.wbWylie;
      if (this.wordbook.some(w => w.tibetan === tibetan && w.wylie === wylie)) {
        el.classList.add('saved');
        el.textContent = '⭐';
      } else {
        el.classList.remove('saved');
        el.textContent = '☆';
      }
    });
  },

  // 创建带收藏按钮的词汇
  makeStarBtn(word) {
    const isSaved = this.isInWordbook(word);
    return `<span class="wb-star ${isSaved ? 'saved' : ''}"
      data-wb-tibetan="${this.esc(word.tibetan)}"
      data-wb-wylie="${this.esc(word.wylie)}"
      onclick="event.stopPropagation(); App.toggleWordbook({tibetan:'${this.esc(word.tibetan)}',wylie:'${this.esc(word.wylie)}',chinese:'${this.esc(word.chinese)}',english:'${this.esc(word.english)}',category:'${this.esc(word.category||'')}'})"
      title="${isSaved ? '取消收藏' : '添加到生词本'}">${isSaved ? '⭐' : '☆'}</span>`;
  },

  // ================================================================
  // Toast
  // ================================================================
  toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
  },

  esc(s) {
    return (s || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
  },

  // ================================================================
  // Tab 切换
  // ================================================================
  bindTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentTab = btn.dataset.tab;
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(`${this.currentTab}-page`).classList.add('active');

        if (this.currentTab === 'search') {
          document.getElementById('search-input').focus();
        }
        if (this.currentTab === 'read') {
          this.renderReadView('proverbs');
        }
      });
    });
  },

  // ================================================================
  // 学习-侧边栏菜单
  // ================================================================
  bindLearnMenu() {
    const menu = document.querySelector('#learn-page .learn-menu');
    if (!menu) return;
    menu.addEventListener('click', (e) => {
      const item = e.target.closest('.learn-menu-item');
      if (!item) return;
      menu.querySelectorAll('.learn-menu-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      this.renderView(item.dataset.view);
    });
  },

  // ================================================================
  // 渲染学习视图
  // ================================================================
  renderView(view) {
    this.currentView = view;
    const container = document.getElementById('learn-content');
    if (view === 'alphabet') {
      container.innerHTML = this.buildAlphabetHTML();
    } else if (view === 'flashcards') {
      container.innerHTML = this.buildFlashcardHTML();
      this.initFlashcards();
    } else if (CATEGORIES[view]) {
      container.innerHTML = this.buildCategoryHTML(view);
      this.bindWordClicks(container);
    }
  },

  // --- 字母表 ---
  buildAlphabetHTML() {
    return `
      <div class="view-header">
        <h2>ཀ 藏文字母表</h2>
        <p>藏文有30个辅音字母和4个元音符号。点击字母查看详情。</p>
      </div>
      <h3 style="margin:16px 0 8px;color:var(--text-light);">辅音字母 (30个)</h3>
      <div class="alphabet-grid">
        ${TIBETAN_ALPHABET.map((letter, idx) => `
          <div class="alphabet-card" onclick="App.showLetterDetail(${idx})">
            <div class="tibetan-letter">${letter.tibetan}</div>
            <div class="letter-pron">${letter.pron} (${letter.wylie})</div>
          </div>
        `).join('')}
      </div>
      <h3 style="margin:24px 0 8px;color:var(--text-light);">元音符号 (4个)</h3>
      <div class="vowel-grid">
        ${TIBETAN_VOWELS.map(v => `
          <div class="vowel-card">
            <div class="tibetan-letter">${v.tibetan}</div>
            <div style="font-weight:600;margin:4px 0;">${v.name}</div>
            <div style="color:var(--text-light);font-size:0.85rem;">${v.desc}</div>
            <div style="color:var(--text-light);font-size:0.85rem;">${v.example}</div>
          </div>
        `).join('')}
      </div>
    `;
  },

  // --- 分类词汇表 ---
  buildCategoryHTML(catKey) {
    const cat = CATEGORIES[catKey];
    return `
      <div class="view-header">
        <h2>${cat.icon} ${cat.name}</h2>
        <p>共 ${cat.words.length} 个词汇 · 点击行查看详情 · 点击 ⭐ 收藏到生词本</p>
      </div>
      <table class="word-table">
        <thead>
          <tr>
            <th>藏文</th>
            <th>威利转写</th>
            <th>中文</th>
            <th>English</th>
            <th class="col-bookmark">收藏</th>
          </tr>
        </thead>
        <tbody>
          ${cat.words.map((w, i) => {
            const wordWithCat = {...w, category: cat.name, catKey};
            return `
            <tr data-cat="${catKey}" data-idx="${i}" class="word-row">
              <td class="tibetan-col">${w.tibetan}</td>
              <td class="wylie-col">${w.wylie}</td>
              <td>${w.chinese}</td>
              <td>${w.english}</td>
              <td class="col-bookmark">${this.makeStarBtn(wordWithCat)}</td>
            </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;
  },

  // --- 词汇卡片 ---
  buildFlashcardHTML() {
    const cats = Object.keys(CATEGORIES);
    return `
      <div class="view-header">
        <h2>🂠 藏文词汇卡片</h2>
        <p>点击卡片翻转查看释义 · 选择一个分类开始练习</p>
      </div>
      <div class="flashcard-options" style="margin-bottom:20px;">
        <span class="cat-pill active" data-cat="all" onclick="App.setFlashcardCategory('all')">📚 全部词汇</span>
        ${cats.map(c => `
          <span class="cat-pill" data-cat="${c}" onclick="App.setFlashcardCategory('${c}')">${CATEGORIES[c].icon} ${CATEGORIES[c].name.split('·')[0].trim()}</span>
        `).join('')}
      </div>
      <div class="flashcard-container">
        <div class="flashcard" id="flashcard" onclick="App.flipCard()">
          <div class="flashcard-inner">
            <div class="flashcard-front">
              <span class="card-category" id="fc-category"></span>
              <span class="tibetan-word" id="fc-tibetan"></span>
              <span class="wylie-hint" id="fc-wylie-hint"></span>
            </div>
            <div class="flashcard-back">
              <span class="card-category" id="fc-cat-back"></span>
              <span class="card-meaning" id="fc-chinese"></span>
              <span class="card-meaning" style="font-size:1.1rem;font-weight:400;" id="fc-english"></span>
              <span class="wylie-hint" style="margin-top:6px;" id="fc-wylie"></span>
            </div>
          </div>
        </div>
        <p class="flashcard-hint">💡 点击卡片翻转 · 空格键翻转 · ← → 切换卡片</p>
        <div class="flashcard-controls">
          <div class="flashcard-nav">
            <button class="btn btn-outline btn-small" onclick="App.prevCard()">◀ 上一个</button>
            <button class="btn btn-outline btn-small" onclick="App.nextCard()">下一个 ▶</button>
            <button class="btn btn-outline btn-small" onclick="App.randomCard()">🔀 随机</button>
          </div>
          <span class="card-counter" id="fc-counter"></span>
          <button class="btn btn-small btn-outline" id="fc-bookmark-btn" onclick="App.bookmarkCard()">☆ 收藏</button>
        </div>
      </div>
    `;
  },

  initFlashcards() { this.setFlashcardCategory('all'); },

  setFlashcardCategory(catKey) {
    document.querySelectorAll('.flashcard-options .cat-pill').forEach(p => p.classList.remove('active'));
    const pill = document.querySelector(`.flashcard-options .cat-pill[data-cat="${catKey}"]`);
    if (pill) pill.classList.add('active');
    this.flashcardCategory = catKey;
    if (catKey === 'all') {
      this.flashcardWords = [...ALL_WORDS];
    } else {
      this.flashcardWords = [...CATEGORIES[catKey].words.map(w => ({...w, category: CATEGORIES[catKey].name, catKey}))];
    }
    // Shuffle
    for (let i = this.flashcardWords.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.flashcardWords[i], this.flashcardWords[j]] = [this.flashcardWords[j], this.flashcardWords[i]];
    }
    this.flashcardIndex = 0;
    this.updateCard();
  },

  updateCard() {
    if (this.flashcardWords.length === 0) return;
    const card = document.getElementById('flashcard');
    if (card) card.classList.remove('flipped');
    const w = this.flashcardWords[this.flashcardIndex];
    document.getElementById('fc-category').textContent = (w.category || '').split('·')[0].trim();
    document.getElementById('fc-tibetan').textContent = w.tibetan;
    document.getElementById('fc-wylie-hint').textContent = `/${w.wylie}/`;
    document.getElementById('fc-cat-back').textContent = (w.category || '').split('·')[0].trim();
    document.getElementById('fc-chinese').textContent = w.chinese;
    document.getElementById('fc-english').textContent = w.english;
    document.getElementById('fc-wylie').textContent = `威利转写: ${w.wylie}`;
    document.getElementById('fc-counter').textContent = `${this.flashcardIndex + 1} / ${this.flashcardWords.length}`;
    // 更新收藏按钮
    const bmBtn = document.getElementById('fc-bookmark-btn');
    if (bmBtn) {
      const saved = this.isInWordbook(w);
      bmBtn.textContent = saved ? '⭐ 已收藏' : '☆ 收藏';
      bmBtn.style.color = saved ? '#F59E0B' : '';
    }
  },

  flipCard() {
    const card = document.getElementById('flashcard');
    if (card) card.classList.toggle('flipped');
  },

  nextCard() {
    if (this.flashcardWords.length === 0) return;
    this.flashcardIndex = (this.flashcardIndex + 1) % this.flashcardWords.length;
    this.updateCard();
  },

  prevCard() {
    if (this.flashcardWords.length === 0) return;
    this.flashcardIndex = (this.flashcardIndex - 1 + this.flashcardWords.length) % this.flashcardWords.length;
    this.updateCard();
  },

  randomCard() {
    if (this.flashcardWords.length === 0) return;
    const newIdx = Math.floor(Math.random() * this.flashcardWords.length);
    if (newIdx === this.flashcardIndex && this.flashcardWords.length > 1) {
      this.flashcardIndex = (newIdx + 1) % this.flashcardWords.length;
    } else {
      this.flashcardIndex = newIdx;
    }
    this.updateCard();
  },

  bookmarkCard() {
    if (this.flashcardWords.length === 0) return;
    this.toggleWordbook(this.flashcardWords[this.flashcardIndex]);
    this.updateCard();
  },

  // --- 字母详情弹窗 ---
  showLetterDetail(idx) {
    const letter = TIBETAN_ALPHABET[idx];
    document.getElementById('modal-content').innerHTML = `
      <div class="modal-word-tibetan">${letter.tibetan}</div>
      <div class="modal-word-wylie">威利转写: ${letter.wylie}</div>
      <div class="modal-word-pron">发音近似: ${letter.pron}</div>
      <div class="modal-detail-row">
        <span class="modal-detail-label">中文发音说明</span>
        <span class="modal-detail-value">${letter.chinese}</span>
      </div>
      <div class="modal-detail-row">
        <span class="modal-detail-label">English</span>
        <span class="modal-detail-value">${letter.english}</span>
      </div>
    `;
    document.getElementById('word-modal').style.display = 'flex';
  },

  // --- 词汇行点击 ---
  bindWordClicks(container) {
    container.querySelectorAll('.word-row').forEach(row => {
      row.addEventListener('click', (e) => {
        // 如果点击的是 ⭐ 按钮，不要触发弹窗
        if (e.target.closest('.wb-star')) return;
        const catKey = row.dataset.cat;
        const idx = parseInt(row.dataset.idx);
        const word = CATEGORIES[catKey].words[idx];
        this.showWordDetail({...word, category: CATEGORIES[catKey].name});
      });
    });
  },

  // --- 词汇详情弹窗 ---
  showWordDetail(word) {
    const isSaved = this.isInWordbook(word);
    document.getElementById('modal-content').innerHTML = `
      <div class="modal-word-tibetan">${word.tibetan}</div>
      <div class="modal-word-wylie">威利转写: ${word.wylie}</div>
      <div class="modal-word-pron">${word.chinese}</div>
      <div class="modal-detail-row">
        <span class="modal-detail-label">English</span>
        <span class="modal-detail-value">${word.english}</span>
      </div>
      ${word.category ? `
      <div class="modal-detail-row">
        <span class="modal-detail-label">分类</span>
        <span class="modal-detail-value">${word.category}</span>
      </div>` : ''}
      <div style="text-align:center;margin-top:16px;">
        <button class="btn ${isSaved ? 'btn-outline' : 'btn-primary'} btn-small"
          onclick="App.toggleWordbook({tibetan:'${this.esc(word.tibetan)}',wylie:'${this.esc(word.wylie)}',chinese:'${this.esc(word.chinese)}',english:'${this.esc(word.english)}',category:'${this.esc(word.category||'')}'}); App.showWordDetailFromModal()">
          ${isSaved ? '⭐ 取消收藏' : '☆ 添加到生词本'}
        </button>
      </div>
    `;
    // store current word for refresh
    this._modalWord = word;
    document.getElementById('word-modal').style.display = 'flex';
  },

  showWordDetailFromModal() {
    const word = this._modalWord;
    if (!word) return;
    const isSaved = this.isInWordbook(word);
    const btn = document.querySelector('#modal-content .btn');
    if (btn) {
      btn.textContent = isSaved ? '⭐ 取消收藏' : '☆ 添加到生词本';
      btn.className = `btn ${isSaved ? 'btn-outline' : 'btn-primary'} btn-small`;
    }
  },

  // ================================================================
  // 阅读页面
  // ================================================================
  createReadMenu() {
    const menu = document.getElementById('read-menu');
    if (!menu) return;
    // 清理旧的故事条目
    const toRemove = [];
    menu.querySelectorAll('.learn-menu-item').forEach(item => {
      if (item.dataset.read && item.dataset.read.startsWith('story-')) toRemove.push(item);
    });
    toRemove.forEach(el => el.remove());
    // 添加故事条目
    STORIES.forEach(story => {
      const li = document.createElement('li');
      li.className = 'learn-menu-item';
      li.dataset.read = 'story-' + story.id;
      li.textContent = '📖 ' + story.titleZh;
      menu.appendChild(li);
    });
  },

  bindReadMenu() {
    const menu = document.getElementById('read-menu');
    if (!menu) return;
    menu.addEventListener('click', (e) => {
      const item = e.target.closest('.learn-menu-item');
      if (!item || !item.dataset.read) return;
      menu.querySelectorAll('.learn-menu-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      this.renderReadView(item.dataset.read);
    });
  },

  renderReadView(view) {
    this.currentReadView = view;
    const container = document.getElementById('read-content');
    if (view === 'proverbs') {
      container.innerHTML = this.buildProverbsHTML();
    } else if (view.startsWith('story-')) {
      const storyId = view.replace('story-', '');
      const story = STORIES.find(s => s.id === storyId);
      if (story) {
        container.innerHTML = this.buildStoryHTML(story);
      }
    }
  },

  // --- 谚语列表 ---
  buildProverbsHTML() {
    return `
      <div class="view-header">
        <h2>💬 藏文谚语</h2>
        <p>藏族文化中的智慧结晶，流传千年的民间谚语</p>
      </div>
      <div class="proverb-list">
        ${PROVERBS.map(p => `
          <div class="proverb-card">
            <div class="proverb-tibetan">${p.tibetan}</div>
            <div class="proverb-wylie">${p.wylie}</div>
            <div class="proverb-zh">📝 ${p.chinese}</div>
            <div class="proverb-en">🇬🇧 ${p.english}</div>
            <div class="proverb-explanation">💡 ${p.explanation}</div>
          </div>
        `).join('')}
      </div>
    `;
  },

  // --- 故事阅读 ---
  buildStoryHTML(story) {
    const difficultyClass = story.difficulty === '简单' ? 'diff-easy' :
                            story.difficulty === '中等' ? 'diff-medium' : 'diff-hard';
    return `
      <div class="story-reader">
        <div class="story-nav-bar">
          <button class="btn btn-outline btn-small" onclick="App.backToStoryList()">← 返回列表</button>
          <div class="story-controls">
            <span class="story-difficulty ${difficultyClass}">${story.difficulty}</span>
          </div>
        </div>
        <div class="story-title-block">
          <div class="story-tibetan-title">${story.title}</div>
          <div class="story-zh-title">${story.titleZh}</div>
          <div class="story-en-title">${story.titleEn}</div>
        </div>
        ${story.sentences.map((s, idx) => {
          const isLesson = s.tibetan.startsWith('སློབ་གསོ');
          const word = { tibetan: s.tibetan, wylie: s.wylie, chinese: s.chinese, english: s.english, category: '故事生词' };
          return `
          <div class="sentence-block ${isLesson ? 'sentence-lesson' : ''}">
            ${!isLesson ? `<button class="wordbook-btn ${this.isInWordbook(word) ? 'saved' : ''}"
              onclick="event.stopPropagation(); App.toggleWordbook({tibetan:'${this.esc(word.tibetan)}',wylie:'${this.esc(word.wylie)}',chinese:'${this.esc(word.chinese)}',english:'${this.esc(word.english)}',category:'故事生词'})"
              title="添加到生词本">${this.isInWordbook(word) ? '⭐' : '☆'}</button>` : ''}
            <div class="sentence-tibetan">${s.tibetan}</div>
            <div class="sentence-wylie">${s.wylie}</div>
            <div class="sentence-translation">
              <div class="sentence-zh">🇨🇳 ${s.chinese}</div>
              <div class="sentence-en">🇬🇧 ${s.english}</div>
            </div>
          </div>
          `;
        }).join('')}
      </div>
    `;
  },

  backToStoryList() {
    this.renderReadView('proverbs');
    // 更新阅读菜单高亮
    const menu = document.getElementById('read-menu');
    if (menu) {
      menu.querySelectorAll('.learn-menu-item').forEach(i => i.classList.remove('active'));
      const proverbItem = menu.querySelector('[data-read="proverbs"]');
      if (proverbItem) proverbItem.classList.add('active');
    }
  },

  // ================================================================
  // 搜索页面
  // ================================================================
  bindSearch() {
    const input = document.getElementById('search-input');
    const suggestions = document.getElementById('search-suggestions');

    let debounceTimer;
    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      const query = input.value.trim();
      if (query.length === 0) {
        suggestions.classList.remove('show');
        return;
      }
      debounceTimer = setTimeout(() => this.updateSuggestions(query), 150);
    });

    suggestions.addEventListener('click', (e) => {
      const item = e.target.closest('.suggestion-item');
      if (item) {
        input.value = item.dataset.tibetan;
        suggestions.classList.remove('show');
        this.doSearch();
      }
    });

    document.getElementById('search-btn').addEventListener('click', () => this.doSearch());

    input.addEventListener('blur', () => {
      setTimeout(() => suggestions.classList.remove('show'), 200);
    });
  },

  updateSuggestions(query) {
    const suggestions = document.getElementById('search-suggestions');
    const q = query.toLowerCase();
    const matches = ALL_WORDS.filter(w =>
      w.tibetan.includes(query) ||
      w.wylie.toLowerCase().includes(q) ||
      w.chinese.includes(query) ||
      w.english.toLowerCase().includes(q) ||
      w.wylie.replace(/\s/g, '').toLowerCase().includes(q.replace(/\s/g, ''))
    ).slice(0, 8);

    if (matches.length === 0) {
      suggestions.classList.remove('show');
      return;
    }

    suggestions.innerHTML = matches.map(w => `
      <div class="suggestion-item" data-tibetan="${w.tibetan}">
        <span class="sug-tibetan">${this.highlightText(w.tibetan, query)}</span>
        <span class="sug-meaning">${w.chinese} · ${w.english}</span>
      </div>
    `).join('');
    suggestions.classList.add('show');
  },

  doSearch() {
    const query = document.getElementById('search-input').value.trim();
    const results = document.getElementById('search-results');
    const empty = document.getElementById('search-empty');
    const count = document.getElementById('result-count');
    const suggestions = document.getElementById('search-suggestions');

    suggestions.classList.remove('show');
    if (!query) {
      results.innerHTML = '';
      count.textContent = '';
      empty.style.display = 'none';
      return;
    }

    const q = query.toLowerCase();
    const matches = ALL_WORDS.filter(w =>
      w.tibetan.includes(query) ||
      w.wylie.toLowerCase().includes(q) ||
      w.chinese.includes(query) ||
      w.english.toLowerCase().includes(q) ||
      w.wylie.replace(/\s/g, '').toLowerCase().includes(q.replace(/\s/g, ''))
    );

    count.textContent = `找到 ${matches.length} 个结果`;
    if (matches.length === 0) {
      results.innerHTML = '';
      empty.style.display = 'block';
      return;
    }

    empty.style.display = 'none';
    results.innerHTML = matches.map((w, i) => `
      <div class="result-card" data-word="${this.escapeAttr(w.tibetan)}" data-idx="${i}">
        <span class="res-tibetan">${this.highlightText(w.tibetan, query)}</span>
        <span class="res-wylie">${this.highlightText(w.wylie, query)}</span>
        <span class="res-zh">${this.highlightText(w.chinese, query)}</span>
        <span class="res-en">${this.highlightText(w.english, query)}</span>
        <span class="res-category">${w.category.split('·')[0].trim()}</span>
        <span style="cursor:pointer;" onclick="event.stopPropagation(); App.toggleWordbook({tibetan:'${this.esc(w.tibetan)}',wylie:'${this.esc(w.wylie)}',chinese:'${this.esc(w.chinese)}',english:'${this.esc(w.english)}',category:'${this.esc(w.category||'')}'})">${this.isInWordbook(w) ? '⭐' : '☆'}</span>
      </div>
    `).join('');

    results.querySelectorAll('.result-card').forEach((card, i) => {
      card.addEventListener('click', (e) => {
        // 如果点击了收藏按钮，不弹窗
        if (e.target.closest('span[onclick]')) return;
        this.showWordDetail(matches[i]);
      });
    });
  },

  // ================================================================
  // 弹窗管理
  // ================================================================
  bindModals() {
    // 词汇详情弹窗
    document.getElementById('modal-close').addEventListener('click', () => {
      document.getElementById('word-modal').style.display = 'none';
    });
    document.getElementById('word-modal').addEventListener('click', (e) => {
      if (e.target === document.getElementById('word-modal')) {
        document.getElementById('word-modal').style.display = 'none';
      }
    });
    // 生词本弹窗
    document.getElementById('wordbook-modal').addEventListener('click', (e) => {
      if (e.target === document.getElementById('wordbook-modal')) {
        document.getElementById('wordbook-modal').style.display = 'none';
      }
    });
  },

  // ================================================================
  // 键盘快捷键
  // ================================================================
  bindKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.getElementById('word-modal').style.display = 'none';
        document.getElementById('wordbook-modal').style.display = 'none';
      }
      if (this.currentTab === 'search' && e.key === 'Enter' && document.activeElement === document.getElementById('search-input')) {
        this.doSearch();
      }
      if (this.currentView === 'flashcards' && this.currentTab === 'learn') {
        if (e.key === 'ArrowRight') { e.preventDefault(); this.nextCard(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); this.prevCard(); }
        if (e.key === ' ') { e.preventDefault(); this.flipCard(); }
      }
    });
  },

  // ================================================================
  // 工具方法
  // ================================================================
  escapeAttr(text) {
    return text.replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  },

  highlightText(text, query) {
    if (!query) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
  }
};

// ========== 启动应用 ==========
document.addEventListener('DOMContentLoaded', () => App.init());
