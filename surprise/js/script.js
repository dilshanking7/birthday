class SceneManager {
    constructor() {
        this.scenes = Array.from(document.querySelectorAll('.scene'));
        this.currentSceneIndex = 0;
        this.currentShayriIndex = 0;
        this.currentMemoryIndex = 0;
        this.typewriterStarted = false;
        this.audioContext = null;
        this.musicStarted = false;
        this.birthdayChimePlayed = false;
        this.galleryHeartOpened = false;
        this.ambientNodes = [];
        this.balloonTimer = null;
        this.softNoteTimer = null;

        this.bgMusic = document.getElementById('bg-music');
        this.heartBalloonLayer = document.getElementById('heart-balloon-layer');
        this.balloonPopup = document.getElementById('balloon-shayri-popup');
        this.balloonShayriText = document.getElementById('balloon-shayri-text');
        this.galleryOverlay = document.getElementById('gallery-overlay');
        this.photoWall = document.getElementById('photo-wall');
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImg = document.getElementById('lightbox-img');
        this.lightboxCaption = document.getElementById('lightbox-caption');
        this.shayriDisplay = document.getElementById('shayri-display');
        this.shayriCount = document.getElementById('shayri-count');

        this.memories = [
            {
                src: 'assets/photos/582056155_3071596896356019_4700353125129638476_n.jpg',
                date: '30 Jun 2026',
                emoji: '💫',
                caption: 'Woh nazar jo yaad reh gayi',
                memory: 'Is frame ko dekhkar lagta hai kuch pal sirf photo nahi hote. Aapki yaad baad me bhi dil me ruk jaati hai.'
            },
            {
                src: 'assets/photos/582087998_1802984500352705_285264049990589279_n.jpg',
                date: '24 May 2026',
                emoji: '🌙',
                caption: 'Soft smile, heavy heart',
                memory: 'Aapki smile simple thi, par usme ajeeb sa sukoon tha. Shayad isi liye Afsha, aaj bhi yaad reh gayi.'
            },
            {
                src: 'assets/photos/582227931_1327896745293952_7401044986695387077_n.jpg',
                date: '24 May 2026',
                emoji: '🕊️',
                caption: 'Achi dosti ka waqt',
                memory: 'Woh waqt jab baatein easy thi aur dil halka lagta tha. Kaash main aapki dosti ki value pehle samajh paata.'
            },
            {
                src: 'assets/photos/582243559_796296573409216_8312244763506530789_n.jpg',
                date: '24 May 2026',
                emoji: '🌹',
                caption: 'Respect wali memory',
                memory: 'Aapke liye respect tab bhi thi, aaj bhi hai. Farq bas itna hai ki ab us respect me regret bhi mila hua hai.'
            },
            {
                src: 'assets/photos/582290566_2504194430039996_1982050348173051646_n.jpg',
                date: '24 May 2026',
                emoji: '✨',
                caption: 'Jahan se sab halka lagta tha',
                memory: 'Kuch pal isliye khaas hote hain kyunki unme koi apna hota hai. Mere liye Afsha, is frame me woh apnapan tha.'
            },
            {
                src: 'assets/photos/584394523_1106996204656382_1173681420639335084_n.jpg',
                date: '04 Jul 2026',
                emoji: '🥀',
                caption: 'After the silence',
                memory: 'Breakup ke baad silence sabse zyada bolti hai. Ye memory us khamoshi ka ek chhota sa tukda hai.'
            },
            {
                src: 'assets/photos/586052859_868021018914369_7496220114158341775_n.jpg',
                date: '13 Jul 2026',
                emoji: '🎂',
                caption: 'Birthday wali dua',
                memory: 'Aaj meri wish simple hai: aapka din aapki smile jaisa bright ho, aur dil bilkul halka rahe.'
            },
            {
                src: 'assets/photos/photo1.jpg',
                date: '30 Jun 2026',
                emoji: '❤️',
                caption: 'Ek frame, bohot saari baatein',
                memory: 'Is photo me image se zyada feeling hai. Care bhi hai, pachtawa bhi hai, aur ek chup si dua bhi.'
            },
            {
                src: 'assets/photos/Screenshot 2026-06-10 121228.jpg',
                date: '10 Jun 2026',
                emoji: '📸',
                caption: 'Saved because it mattered',
                memory: 'Jo log dil ke kareeb hote hain, unki chhoti chhoti cheezein bhi save ho jaati hain. Afsha, shayad isi ko attachment kehte hain.'
            },
            {
                src: 'assets/photos/Screenshot 2026-06-30 095900.jpg',
                date: '30 Jun 2026',
                emoji: '🫶',
                caption: 'Dil ka screenshot',
                memory: 'Kabhi screenshot phone me save hota hai, kabhi woh moment dimag me. Ye dono jagah reh gaya.'
            },
            {
                src: 'assets/photos/Screenshot 2026-06-30 103746.jpg',
                date: '30 Jun 2026',
                emoji: '🌌',
                caption: 'Raat aur regret',
                memory: 'Us raat samajh aaya ki kisi ko hurt karne ke baad sorry bolna asaan hai, par khud ko maaf karna mushkil.'
            },
            {
                src: 'assets/photos/Screenshot 2026-06-30 104011.jpg',
                date: '30 Jun 2026',
                emoji: '💌',
                caption: 'Unsent feelings',
                memory: 'Jo baat message me bhej nahi paaya, woh yahan rakh di. Shayad yehi mera sabse honest draft hai.'
            },
            {
                src: 'assets/photos/Screenshot 2026-07-04 173428.jpg',
                date: '04 Jul 2026',
                emoji: '🕯️',
                caption: 'Last soft corner',
                memory: 'Aakhri hope kabhi kabhi candle jaisi hoti hai. Chhoti hoti hai, par andhere me dikh jaati hai.'
            }
        ];

        this.shayari = [
            [
                'Pehle dosti thi, phir aadat si ho gayi,',
                'Aapki baat meri har rahat si ho gayi,',
                'Maine samjha nahi us pyaar ka wazan,',
                'Aur meri khata hi meri shikayat si ho gayi.'
            ],
            [
                'Phir ek din lafzon ne zakhm bana diya,',
                'Maine apne hi rishte ko kam bana diya,',
                'Aap chup hui to sach samajh me aaya,',
                'Maine aapko nahi, khud ko bhi gham bana diya.'
            ],
            [
                'Ab raat me aksar Afsha naam aata hai,',
                'Dil chup rehta hai, par kaam aata hai,',
                'Muskurata hoon sabke saamne main,',
                'Par andar se har pal ilzaam aata hai.'
            ],
            [
                'Door hoon, isliye haath me gulaab nahi,',
                'Dil me dua hai, par koi jawaab nahi,',
                'Ye chhota sa gift meri taraf se rakh lijiyega,',
                'Isse bada dene ko mere paas khwaab nahi.'
            ],
            [
                'Aakhir me bas itni si arzi reh jaaye,',
                'Aapki khushi meri aakhri marzi reh jaaye,',
                'Gift pasand aaye to ek message kar dijiyega,',
                'Warna meri dua me bas goodbye reh jaaye.'
            ]
        ];

        this.balloonShayari = [
            'Afsha, aapki khushi ke liye meri har dua narm ho jaati hai.',
            'Aap naraz rahen ya door, meri izzat aapke liye kam nahi hogi.',
            'Jo galti hui, uska dard hai; jo dua hai, woh sirf aapke liye hai.',
            'Happy Birthday Afsha, aapki smile hamesha mehfooz rahe.',
            'Aap bas khush rahiye, meri taraf se yahi sabse sachcha gift hai.'
        ];
    }

    init() {
        document.getElementById('start-btn').addEventListener('click', () => this.startExperience());
        document.getElementById('gift-box').addEventListener('click', () => this.openGift());
        document.getElementById('gift-box').addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') this.openGift();
        });

        document.querySelectorAll('.next-chapter-btn').forEach((button) => {
            button.addEventListener('click', () => this.nextScene());
        });

        document.getElementById('open-gallery-btn').addEventListener('click', () => this.showGallery());
        document.getElementById('close-gallery-btn').addEventListener('click', () => this.hideGallery());
        document.querySelector('.lightbox-close').addEventListener('click', () => this.closeLightbox());
        document.getElementById('letter-next-btn').addEventListener('click', () => this.nextScene());
        document.getElementById('prev-shayri-btn').addEventListener('click', () => this.changeShayri(-1));
        document.getElementById('next-shayri-btn').addEventListener('click', () => this.changeShayri(1));
        document.getElementById('final-btn').addEventListener('click', () => this.nextScene());
        document.getElementById('restart-btn').addEventListener('click', () => location.reload());
        document.getElementById('close-balloon-shayri').addEventListener('click', () => this.closeBalloonShayri());
        this.balloonPopup.addEventListener('click', (event) => {
            if (event.target === this.balloonPopup) this.closeBalloonShayri();
        });

        document.addEventListener('keydown', (event) => this.handleKeys(event));
        this.bindClickSounds();
        this.bindPointerEffects();
        this.bindTiltCards();
        this.setMood();
        this.startHeartBalloons();
    }

    startExperience() {
        const startHeart = document.getElementById('start-btn');
        const rect = startHeart.getBoundingClientRect();
        this.playTapSound('heart');
        this.createHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);
        startHeart.classList.add('heart-popped');
        this.playMusic();
        setTimeout(() => this.nextScene(), 520);
    }

    playMusic() {
        if (!this.bgMusic) return;

        this.ensureAudioContext();
        this.bgMusic.src = this.bgMusic.currentSrc || 'assets/music/zaroorat.mp4';
        this.bgMusic.volume = 0.38;
        this.bgMusic.play()
            .then(() => {
                this.musicStarted = true;
                this.playBirthdayChime('soft');
            })
            .catch(() => this.startAmbientTone());
    }

    ensureAudioContext() {
        if (this.audioContext) return;

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        this.audioContext = new AudioContext();
    }

    startAmbientTone() {
        this.ensureAudioContext();
        if (!this.audioContext || this.ambientNodes.length) return;

        const master = this.audioContext.createGain();
        master.gain.value = 0.024;
        master.connect(this.audioContext.destination);

        [174.61, 220, 261.63, 329.63].forEach((frequency, index) => {
            const oscillator = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();
            oscillator.type = index < 2 ? 'sine' : 'triangle';
            oscillator.frequency.value = frequency;
            gain.gain.value = 0.16 / (index + 1);
            oscillator.connect(gain);
            gain.connect(master);
            oscillator.start();
            this.ambientNodes.push(oscillator, gain);
        });

        this.scheduleSoftNotes(master);
    }

    scheduleSoftNotes(master) {
        const notes = [329.63, 392, 440, 392, 349.23, 329.63, 261.63];
        let step = 0;

        if (this.softNoteTimer) return;

        this.softNoteTimer = setInterval(() => {
            if (!this.audioContext) return;

            const now = this.audioContext.currentTime;
            const note = notes[step % notes.length];
            const piano = this.audioContext.createOscillator();
            const violin = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();

            piano.type = 'triangle';
            violin.type = 'sine';
            piano.frequency.value = note;
            violin.frequency.value = note * 2.01;

            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

            piano.connect(gain);
            violin.connect(gain);
            gain.connect(master);
            piano.start(now);
            violin.start(now + 0.03);
            piano.stop(now + 1.9);
            violin.stop(now + 1.7);
            step += 1;
        }, 2600);
    }

    playBirthdayChime(mode = 'bright') {
        this.ensureAudioContext();
        if (!this.audioContext) return;

        const now = this.audioContext.currentTime;
        const master = this.audioContext.createGain();
        master.gain.value = mode === 'soft' ? 0.045 : 0.075;
        master.connect(this.audioContext.destination);

        [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();
            osc.type = index % 2 ? 'triangle' : 'sine';
            osc.frequency.value = frequency;
            gain.gain.setValueAtTime(0.0001, now + index * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.22, now + index * 0.12 + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.12 + 0.55);
            osc.connect(gain);
            gain.connect(master);
            osc.start(now + index * 0.12);
            osc.stop(now + index * 0.12 + 0.6);
        });
    }

    playTapSound(type = 'tap') {
        this.ensureAudioContext();
        if (!this.audioContext) return;

        const now = this.audioContext.currentTime;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();

        osc.type = type === 'heart' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(type === 'heart' ? 620 : 780, now);
        osc.frequency.exponentialRampToValueAtTime(type === 'heart' ? 260 : 420, now + 0.12);
        filter.type = 'lowpass';
        filter.frequency.value = type === 'heart' ? 1400 : 1800;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(type === 'heart' ? 0.09 : 0.045, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.audioContext.destination);
        osc.start(now);
        osc.stop(now + 0.18);
    }

    nextScene() {
        if (this.currentSceneIndex >= this.scenes.length - 1) return;

        this.scenes[this.currentSceneIndex].classList.remove('active');
        this.currentSceneIndex += 1;
        this.scenes[this.currentSceneIndex].classList.add('active');
        this.setMood();

        const activeId = this.scenes[this.currentSceneIndex].id;
        if (activeId === 'scene-letter' && !this.typewriterStarted) {
            this.typewriterStarted = true;
            this.startTypewriter();
        }
        if (activeId === 'scene-shayri') {
            this.renderShayri();
        }
        if ((activeId === 'scene-cake' || activeId === 'scene-fireworks') && !this.birthdayChimePlayed) {
            this.birthdayChimePlayed = true;
            this.playBirthdayChime('bright');
        }
    }

    openGift() {
        this.playTapSound('heart');
        const giftBox = document.getElementById('gift-box');
        giftBox.style.animation = 'none';
        giftBox.style.transition = 'transform 850ms cubic-bezier(0.19, 1, 0.22, 1), opacity 850ms ease';
        giftBox.style.transform = 'scale(2.1) rotate(360deg)';
        giftBox.style.opacity = '0';
        setTimeout(() => this.nextScene(), 760);
    }

    setMood() {
        const mood = this.scenes[this.currentSceneIndex].dataset.mood || 'welcome';
        document.body.dataset.mood = mood;
    }

    showGallery() {
        this.photoWall.innerHTML = '';
        this.currentMemoryIndex = 0;
        this.galleryHeartOpened = false;
        this.renderGalleryHeartGate();

        this.galleryOverlay.style.display = 'flex';
        this.galleryOverlay.setAttribute('aria-hidden', 'false');
    }

    hideGallery() {
        this.galleryOverlay.style.display = 'none';
        this.galleryOverlay.setAttribute('aria-hidden', 'true');
    }

    openLightbox(memory) {
        this.playTapSound();
        this.lightboxImg.src = memory.src;
        this.lightboxImg.alt = memory.caption;
        this.lightboxCaption.textContent = `${memory.date} • ${memory.emoji} ${memory.caption} - ${memory.memory}`;
        this.lightbox.style.display = 'flex';
        this.lightbox.setAttribute('aria-hidden', 'false');
    }

    renderGalleryHeartGate() {
        this.photoWall.innerHTML = `
            <div class="gallery-heart-gate">
                <p class="eyebrow">Afsha, photo memories kholne ke liye</p>
                <button class="gallery-heart-btn" id="gallery-heart-btn" aria-label="Open Afsha photo memories"><span>Afsha</span></button>
                <div class="tap-guide"><span></span><p>Afsha, pehle is dil par tap kijiye</p></div>
                <p class="stack-hint">Afsha, dil phootne ke baad ek-ek photo cream aur pink frame me khulegi.</p>
            </div>
        `;

        document.getElementById('gallery-heart-btn').addEventListener('click', (event) => {
            this.galleryHeartOpened = true;
            this.playTapSound('heart');
            this.createHeartBurst(event.clientX, event.clientY, 26);
            setTimeout(() => this.renderPhotoViewer(), 420);
        });
    }

    renderPhotoViewer() {
        const memory = this.memories[this.currentMemoryIndex];
        this.photoWall.innerHTML = `
            <div class="gallery-frame-shell">
                <div class="gallery-photo-stage" id="gallery-photo-stage">
                    <article class="gallery-photo-card">
                        <img src="${memory.src}" alt="${memory.caption}">
                        <div class="gallery-photo-text">
                            <div class="photo-date">Afsha - ${memory.date}</div>
                            <div class="photo-caption">${memory.emoji} Afsha, ${memory.caption}</div>
                            <div class="photo-memory">Afsha, ${memory.memory}</div>
                        </div>
                    </article>
                </div>
                <div class="stack-controls">
                    <button class="icon-btn" id="memory-prev-btn" aria-label="Previous memory">‹</button>
                    <span id="memory-count">${this.currentMemoryIndex + 1} / ${this.memories.length}</span>
                    <button class="icon-btn" id="memory-next-btn" aria-label="Next memory">›</button>
                </div>
                <div class="tap-guide"><span></span><p>Afsha, arrow se next photo dekhiye</p></div>
                <p class="stack-hint">Afsha, photo par tap karne se bada frame khulega. Afsha, arrows se ek-ek memory aage badhegi.</p>
            </div>
        `;

        document.getElementById('memory-prev-btn').addEventListener('click', () => this.slideMemory(-1));
        document.getElementById('memory-next-btn').addEventListener('click', () => this.slideMemory(1));
        document.getElementById('gallery-photo-stage').addEventListener('click', () => this.openLightbox(memory));
        this.bindMemorySwipe(document.getElementById('gallery-photo-stage'));
    }

    slideMemory(direction) {
        if (!this.galleryHeartOpened) return;
        this.currentMemoryIndex = (this.currentMemoryIndex + direction + this.memories.length) % this.memories.length;
        this.renderPhotoViewer();
        this.playBirthdayChime('soft');
    }

    updateMemoryStack() {
        if (!this.memoryStack) return;

        const cards = Array.from(this.memoryStack.querySelectorAll('.photo-item'));
        cards.forEach((card) => {
            const rawIndex = Number(card.dataset.index);
            const offset = (rawIndex - this.currentMemoryIndex + this.memories.length) % this.memories.length;
            const hidden = offset > 4;

            card.classList.toggle('active-card', offset === 0);
            card.style.zIndex = `${100 - offset}`;
            card.style.setProperty('--stack-y', `${Math.min(offset, 4) * 13}px`);
            card.style.setProperty('--stack-x', `${Math.min(offset, 4) * 5}px`);
            card.style.setProperty('--stack-scale', `${1 - Math.min(offset, 4) * 0.045}`);
            card.style.setProperty('--stack-opacity', hidden ? '0' : `${1 - Math.min(offset, 4) * 0.13}`);
            card.style.setProperty('--stack-events', offset === 0 ? 'auto' : 'none');
        });

        if (this.memoryCount) {
            this.memoryCount.textContent = `${this.currentMemoryIndex + 1} / ${this.memories.length}`;
        }
    }

    bindMemorySwipe(stack) {
        let startX = 0;
        let startY = 0;

        stack.addEventListener('pointerdown', (event) => {
            startX = event.clientX;
            startY = event.clientY;
        });

        stack.addEventListener('pointerup', (event) => {
            const diffX = event.clientX - startX;
            const diffY = event.clientY - startY;
            if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
                this.slideMemory(diffX < 0 ? 1 : -1);
            }
        });
    }

    closeLightbox() {
        this.lightbox.style.display = 'none';
        this.lightbox.setAttribute('aria-hidden', 'true');
    }

    startTypewriter() {
        const text = `Afsha,

Happy Birthday.

Sach bolun to ye letter likhte waqt bhi haath ruk raha hai. Dar lag raha hai ki kahin aapko phir se bura na lage. Par dil me jo itne din se daba hua tha, aaj usse chup rakhna bhi galat lag raha hai.

Main aapko door se kuch de nahi sakta. Na phool, na cake, na koi bada gift. Isliye ye chhota sa gift banaya hai. Shayad perfect na ho, par isme meri neend, meri yaad, meri sharam, meri maafi sab lagi hai.

Breakup ke baad samajh aaya ki kisi apne ka chale jaana sirf doori nahi hoti. Subah normal banna padta hai, raat ko khud se ladna padta hai. Kisi ko dikhate nahi, par andar se aadmi toot chuka hota hai.

Mujhe pata hai galti meri thi. Jahan mujhe aapko samajhna chahiye tha, wahan main apni hi baaton me ulajh gaya. Jahan mujhe aapki izzat aur feelings ko pehle rakhna tha, wahan main bewakoof ban gaya. Is baat ka regret sach me dil me chubhta hai.

Aapki hansi yaad aati hai. Aapka gussa bhi yaad aata hai. Woh chhoti chhoti baatein bhi yaad aati hain jinko us waqt maine normal samjha tha. Ab lagta hai wahi sab sabse khaas tha.

Main aapse kuch zabardasti nahi chahta. Na maafi, na reply, na wapas aana. Bas itna chahta hoon ki agar kabhi meri yaad aaye, to mujhe sirf galti ke naam se mat yaad kijiye. Ek insaan samajh kar yaad kijiye jo apni bewakoofi par sach me pachtaya.

Aaj aapka birthday hai. Dil se dua hai aap hamesha khush rahein. Aapko woh pyaar mile jo aapko samjhe, woh sukoon mile jo aap deserve karti hain, aur woh smile kabhi kam na ho jo kabhi meri duniya halka kar deti thi.

Agar ye gift thoda sa bhi accha laga ho, to Instagram par bas ek baar message kar dijiyega. Sirf itna bhi chalega ki "dekh liya". Mujhe samajh aa jayega.

Aur agar aap message na bhi karein, tab bhi koi shikayat nahi.

Goodbye, Afsha.
Khush rahiye.

- Dilshan`;

        const container = document.getElementById('typewriter-letter');
        const nextButton = document.getElementById('letter-next-btn');
        const cursor = document.createElement('span');
        let index = 0;

        container.innerHTML = '';
        cursor.className = 'cursor';
        container.appendChild(cursor);

        const tick = () => {
            if (index < text.length) {
                cursor.before(text.charAt(index));
                this.playTypeTick(index);
                index += 1;
                setTimeout(tick, text.charAt(index - 1) === '\n' ? 220 : 34);
                return;
            }

            cursor.remove();
            nextButton.style.display = 'flex';
        };

        tick();
    }

    playTypeTick(index) {
        if (!this.audioContext || index % 5 !== 0) return;

        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.value = 560 + Math.random() * 90;
        gain.gain.value = 0.018;
        osc.connect(gain);
        gain.connect(this.audioContext.destination);
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.045);
        osc.stop(this.audioContext.currentTime + 0.05);
    }

    renderShayri() {
        const lines = this.shayari[this.currentShayriIndex];
        this.shayriDisplay.innerHTML = '';
        this.shayriCount.textContent = `${this.currentShayriIndex + 1} / ${this.shayari.length}`;

        lines.forEach((line, index) => {
            const paragraph = document.createElement('p');
            paragraph.className = 'shayri-line';
            paragraph.textContent = line;
            paragraph.style.animationDelay = `${index * 420}ms`;
            this.shayriDisplay.appendChild(paragraph);
            requestAnimationFrame(() => paragraph.classList.add('animate'));
        });
    }

    changeShayri(direction) {
        this.playTapSound();
        this.currentShayriIndex = (this.currentShayriIndex + direction + this.shayari.length) % this.shayari.length;
        this.renderShayri();
    }

    handleKeys(event) {
        if (event.key === 'Escape') {
            this.closeLightbox();
            this.hideGallery();
        }
        if (this.scenes[this.currentSceneIndex].id === 'scene-shayri' && event.key === 'ArrowRight') {
            this.changeShayri(1);
        }
        if (this.scenes[this.currentSceneIndex].id === 'scene-shayri' && event.key === 'ArrowLeft') {
            this.changeShayri(-1);
        }
        if (this.galleryOverlay.getAttribute('aria-hidden') === 'false' && event.key === 'ArrowRight') {
            this.slideMemory(1);
        }
        if (this.galleryOverlay.getAttribute('aria-hidden') === 'false' && event.key === 'ArrowLeft') {
            this.slideMemory(-1);
        }
    }

    bindPointerEffects() {
        const cursor = document.getElementById('glow-cursor');
        const aurora = document.querySelector('.aurora-layer');
        let cursorX = window.innerWidth / 2;
        let cursorY = window.innerHeight / 2;

        window.addEventListener('pointermove', (event) => {
            cursorX += (event.clientX - cursorX) * 0.32;
            cursorY += (event.clientY - cursorY) * 0.32;
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
            aurora.style.setProperty('--mx', `${(event.clientX / window.innerWidth) * 100}%`);
            aurora.style.setProperty('--my', `${(event.clientY / window.innerHeight) * 100}%`);
            window.dispatchEvent(new CustomEvent('surprise:pointer', {
                detail: { x: event.clientX, y: event.clientY }
            }));
        });
    }

    bindTiltCards() {
        document.querySelectorAll('.tilt-card:not(.photo-item):not([data-tilt-ready])').forEach((card) => {
            card.dataset.tiltReady = 'true';
            card.addEventListener('pointermove', (event) => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `rotateX(${y * -7}deg) rotateY(${x * 9}deg) translateZ(0)`;
            });
            card.addEventListener('pointerleave', () => {
                card.style.transform = '';
            });
        });
    }

    bindClickSounds() {
        document.addEventListener('click', (event) => {
            if (event.target.closest('button, .gift-box, [role="button"]')) {
                this.playTapSound();
            }
        });
    }

    startHeartBalloons() {
        if (!this.heartBalloonLayer || this.balloonTimer) return;

        this.balloonTimer = setInterval(() => this.createHeartBalloon(), 3600);
        setTimeout(() => this.createHeartBalloon(), 1400);
    }

    createHeartBalloon() {
        const balloon = document.createElement('button');
        balloon.className = 'balloon-heart';
        balloon.type = 'button';
        balloon.setAttribute('aria-label', 'Open a shayari for Afsha');
        balloon.style.left = `${8 + Math.random() * 84}%`;
        balloon.style.setProperty('--drift', `${Math.random() * 90 - 45}px`);
        balloon.style.setProperty('--float-time', `${9 + Math.random() * 5}s`);

        balloon.addEventListener('click', (event) => {
            event.stopPropagation();
            this.openBalloonShayri(event.clientX, event.clientY);
            balloon.remove();
        });

        this.heartBalloonLayer.appendChild(balloon);
        setTimeout(() => balloon.remove(), 15000);
    }

    openBalloonShayri(x, y) {
        const text = this.balloonShayari[Math.floor(Math.random() * this.balloonShayari.length)];
        this.balloonShayriText.textContent = text;
        this.balloonPopup.classList.add('show');
        this.balloonPopup.setAttribute('aria-hidden', 'false');
        this.playBirthdayChime('soft');
        this.createHeartBurst(x, y);
    }

    closeBalloonShayri() {
        this.balloonPopup.classList.remove('show');
        this.balloonPopup.setAttribute('aria-hidden', 'true');
        this.createHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
    }

    createHeartBurst(x, y, count = 14) {
        for (let i = 0; i < count; i++) {
            const heart = document.createElement('span');
            heart.className = 'heart-burst';
            heart.textContent = '♥';
            heart.style.left = `${x}px`;
            heart.style.top = `${y}px`;
            heart.style.fontSize = `${16 + Math.random() * 18}px`;
            heart.style.setProperty('--burst-x', `${Math.random() * 220 - 110}px`);
            heart.style.setProperty('--burst-y', `${Math.random() * -180 - 30}px`);
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 900);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const sceneManager = new SceneManager();
    sceneManager.init();
});
