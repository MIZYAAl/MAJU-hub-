// High-performance app state management
class MAJUBHub {
    constructor() {
        this.currentUser = null;
        this.posts = [];
        this.hustlers = [];
        this.isRecording = false;
        this.mediaRecorder = null;
        this.audioChunks = [];
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadDemoData();
        this.setupMicrosoftSSO();
        this.animateElements();
    }

    bindEvents() {
        // Login events
        document.getElementById('microsoftLogin')?.addEventListener('click', () => this.loginWithMicrosoft());
        document.getElementById('enterUnderworldBtn')?.addEventListener('click', () => this.enterUnderworld());
        document.getElementById('userNameInput')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.enterUnderworld();
        });
        document.getElementById('userSemester')?.addEventListener('change', () => this.updateSemesterStyle());
        this.updateSemesterStyle();
        
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchSection(e.target.dataset.section));
        });
        
        // Header
        document.getElementById('logoUpload')?.addEventListener('change', (e) => this.uploadLogo(e));
        document.getElementById('logoutBtn')?.addEventListener('click', () => this.logout());
        
        // Posts
        document.getElementById('newPostBtn')?.addEventListener('click', () => this.openPostModal());
        document.getElementById('closePostModal')?.addEventListener('click', () => this.closePostModal());
        document.getElementById('postForm')?.addEventListener('submit', (e) => this.createPost(e));
        document.getElementById('recordVoice')?.addEventListener('click', () => this.toggleVoiceRecording());

        // Hustler signup
        document.getElementById('becomeHustlerBtn')?.addEventListener('click', () => this.openHustlerModal());
        document.getElementById('closeHustlerModal')?.addEventListener('click', () => this.closeHustlerModal());
        document.getElementById('hustlerForm')?.addEventListener('submit', (e) => this.createHustlerProfile(e));
        
        // Intersection Observer for performance
        this.setupIntersectionObserver();
    }

    setupMicrosoftSSO() {
        // Microsoft SSO Integration for @jinnah.edu
        if (window.MicrosoftAccount) {
            MicrosoftAccount.config({
                clientId: 'YOUR_MICROSOFT_APP_CLIENT_ID',
                redirectUri: window.location.origin + '/callback',
                scope: 'openid profile email'
            });
        }
    }

    async loginWithMicrosoft() {
        try {
            // Simulate Microsoft SSO for demo
            await this.simulateMicrosoftLogin();
        } catch (error) {
            console.error('Login failed:', error);
            this.demoLogin();
        }
    }

    async simulateMicrosoftLogin() {
        return new Promise((resolve) => {
            setTimeout(() => {
                this.currentUser = {
                    id: 'user_' + Date.now(),
                    name: 'MAJU Ghost Student',
                    email: 'student@jinnah.edu',
                    semester: 'Semester 4',
                    avatar: 'https://ui-avatars.com/api/?name=MAJU+Ghost&background=8B5CF6&color=fff&size=128&bold=true',
                    skills: ['Web Development', 'Python', 'Assignment Help']
                };
                this.showMainApp();
                resolve();
            }, 1500);
        });
    }

    demoLogin() {
        // This is now handled by enterUnderworld()
    }

    async enterUnderworld() {
        const nameInput = document.getElementById('userNameInput');
        const semesterSelect = document.getElementById('userSemester');
        
        const name = nameInput?.value.trim();
        const semester = semesterSelect?.value || 'Semester 1';
        
        if (!name) {
            if (nameInput) this.shakeInput(nameInput);
            return;
        }

        const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${this.getRandomColor()}&color=fff&size=128&bold=true`;
        
        this.currentUser = {
            id: 'underworld_' + Date.now(),
            name: name,
            email: name.toLowerCase().replace(/\s+/g, '.') + '@jinnah.edu',
            semester: semester,
            avatar: avatar,
            skills: this.generateRandomSkills(semester)
        };

        document.getElementById('loginOverlay')?.classList.remove('active');
        document.body.classList.add('welcome-animation');
        
        setTimeout(() => {
            document.getElementById('mainApp')?.classList.remove('hidden');
            document.body.classList.remove('welcome-animation');
            this.updateUserProfile();
            this.renderSocialFeed();
            this.renderHustleMarket();
        }, 600);
    }

    shakeInput(input) {
        input.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
    }

    getRandomColor() {
        const colors = ['8B5CF6', 'FF6B6B', '6A0DAD', 'FF8E8E', '10B981', 'F59E0B'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    generateRandomSkills(semester) {
        const skillSets = {
            'Semester 1': ['Handwritten Notes', 'Assignment Proofreading', 'Research Summary'],
            'Semester 2': ['MS Excel Assignment', 'Presentation Slides', 'Data Entry'],
            'Semester 3': ['PowerPoint Work', 'Report Formatting', 'Assignment Editing'],
            'Semester 4': ['Academic Writing', 'Chart & Graph Design', 'Spreadsheet Help'],
            'Semester 5': ['Assignment Submission Support', 'Document Cleanup', 'Presentation Templates'],
            'Semester 6': ['Proofreading', 'Data Organization', 'Reference List Creation'],
            'Semester 7': ['Project Documentation', 'Summary Notes', 'Presentation Polish'],
            'Final Year': ['FYP Help', 'Report Finalization', 'Presentation Decks']
        };
        
        const baseSkills = skillSets[semester] || ['Assignment Help', 'Study Support'];
        return [...baseSkills, 'Handwritten Work'];
    }

    updateSemesterStyle() {
        const semesterSelect = document.getElementById('userSemester');
        const semesterWrapper = document.querySelector('.semester-selector');
        if (!semesterSelect || !semesterWrapper) return;

        const classes = ['semester-1', 'semester-2', 'semester-3', 'semester-4', 'semester-5', 'semester-6', 'semester-7', 'semester-final'];
        semesterWrapper.classList.remove(...classes);

        let className = 'semester-1';
        switch (semesterSelect.value) {
            case 'Semester 2': className = 'semester-2'; break;
            case 'Semester 3': className = 'semester-3'; break;
            case 'Semester 4': className = 'semester-4'; break;
            case 'Semester 5': className = 'semester-5'; break;
            case 'Semester 6': className = 'semester-6'; break;
            case 'Semester 7': className = 'semester-7'; break;
            case 'Final Year': className = 'semester-final'; break;
        }

        semesterWrapper.classList.add(className);
    }

    showMainApp() {
        document.getElementById('loginOverlay')?.classList.remove('active');
        document.getElementById('mainApp')?.classList.remove('hidden');
        
        this.updateUserProfile();
        this.renderSocialFeed();
        this.renderHustleMarket();
    }

    updateUserProfile() {
        const avatar = document.getElementById('userAvatar');
        const name = document.getElementById('userName');
        
        if (avatar) avatar.src = this.currentUser.avatar;
        if (name) name.textContent = this.currentUser.name;
    }

    uploadLogo(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const logo = document.getElementById('customLogo');
                logo.innerHTML = `<img src="${e.target.result}" alt="Custom Logo" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;">`;
                logo.style.background = 'none';
                logo.style.border = 'none';
            };
            reader.readAsDataURL(file);
        }
    }

    switchSection(section) {
        // Update active nav button
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        
        // Switch sections
        document.querySelectorAll('.app-section').forEach(sec => sec.classList.remove('active'));
        document.getElementById(section + 'Section').classList.add('active');
    }

    loadDemoData() {
        this.posts = [
            {
                id: 1,
                user: { name: 'Ahmed Khan', semester: 'Semester 6', avatar: 'https://ui-avatars.com/api/?name=Ahmed&background=6A0DAD&color=fff' },
                content: 'Finished a 10-page report and can help with handwritten notes, MS Excel tables, or assignment formatting. DM for quick help! ✍️',
                image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
                timestamp: Date.now() - 3600000,
                voiceNote: null
            },
            {
                id: 2,
                user: { name: 'Sara Malik', semester: 'Semester 2', avatar: 'https://ui-avatars.com/api/?name=Sara&background=FF6B6B&color=fff' },
                content: 'Need MS Excel assignment support? I can do formulas, charts, and formatting for your class work. 📊✨',
                timestamp: Date.now() - 7200000,
                voiceNote: 'data:audio/wav;base64,...' // Placeholder
            },
            {
                id: 3,
                user: { name: 'Hassan Javed', semester: 'Semester 3', avatar: 'https://ui-avatars.com/api/?name=Hassan&background=10B981&color=fff' },
                content: 'PowerPoint slides ready in under an hour — professional layout, animations, and notes included. 🚀',
                timestamp: Date.now() - 5400000,
                voiceNote: null
            },
            {
                id: 4,
                user: { name: 'Ayesha Khan', semester: 'Semester 5', avatar: 'https://ui-avatars.com/api/?name=Ayesha&background=F59E0B&color=fff' },
                content: 'I make handwritten-style assignment submissions that look neat and well-organized. Ask for sample pages. 💡',
                image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
                timestamp: Date.now() - 1800000,
                voiceNote: null
            },
            {
                id: 5,
                user: { name: 'Zara Ali', semester: 'Final Year', avatar: 'https://ui-avatars.com/api/?name=Zara&background=818cf8&color=fff' },
                content: 'Offering assignment help for presentations, written reports, and Excel tasks. Fast delivery guaranteed. 🎯',
                timestamp: Date.now() - 900000,
                voiceNote: null
            }
        ];

        this.hustlers = [
            {
                id: 1,
                name: 'Ali Raza',
                semester: 'Final Year',
                avatar: 'https://ui-avatars.com/api/?name=Ali&background=8B5CF6&color=fff',
                skills: ['Handwritten Work', 'Assignment Formatting', 'Reference List Help'],
                whatsapp: '+923001234567'
            },
            {
                id: 2,
                name: 'Fatima Noor',
                semester: 'Semester 8',
                avatar: 'https://ui-avatars.com/api/?name=Fatima&background=FF6B6B&color=fff',
                skills: ['MS Excel Assignment', 'Chart Creation', 'Data Entry'],
                whatsapp: '+923001234568'
            },
            {
                id: 3,
                name: 'Omar Farooq',
                semester: 'Semester 4',
                avatar: 'https://ui-avatars.com/api/?name=Omar&background=6A0DAD&color=fff',
                skills: ['PowerPoint Work', 'Slide Design', 'Presentation Notes'],
                whatsapp: '+923001234569'
            },
            {
                id: 4,
                name: 'Mariam Shah',
                semester: 'Semester 3',
                avatar: 'https://ui-avatars.com/api/?name=Mariam&background=22D3EE&color=fff',
                skills: ['Handwritten Notes', 'Report Proofreading', 'Assignment Editing'],
                whatsapp: '+923001234570'
            },
            {
                id: 5,
                name: 'Bilal Tariq',
                semester: 'Semester 5',
                avatar: 'https://ui-avatars.com/api/?name=Bilal&background=FB923C&color=fff',
                skills: ['Excel Help', 'PowerPoint Templates', 'Project Document Support'],
                whatsapp: '+923001234571'
            }
        ];
    }

    renderSocialFeed() {
        const container = document.getElementById('socialFeed');
        container.innerHTML = this.posts.map(post => this.createPostHTML(post)).join('');
    }

    createPostHTML(post) {
        const timeAgo = this.timeAgo(post.timestamp);
        const voiceHTML = post.voiceNote ? `
            <div class="voice-note">
                <span>🎤 45s Voice Note</span>
                <span>▶️ Play</span>
            </div>
        ` : '';

        return `
            <article class="post-card">
                <div class="post-header">
                    <div class="post-avatar" style="background-image: url(${post.user.avatar})"></div>
                    <div class="post-meta">
                        <h4>${post.user.name}</h4>
                        <p>${post.user.semester} • ${timeAgo}</p>
                    </div>
                </div>
                <div class="post-content">${post.content}</div>
                ${post.image ? `<div class="post-media"><img src="${post.image}" alt="Post image"></div>` : ''}
                ${voiceHTML}
            </article>
        `;
    }

    renderHustleMarket() {
        const container = document.getElementById('hustleMarket');
        container.innerHTML = this.hustlers.map(hustler => this.createHustleCard(hustler)).join('');
        
        // Add click handlers for reach buttons
        container.querySelectorAll('.reach-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const hustlerId = e.target.closest('.hustle-card').dataset.id;
                this.openWhatsApp(hustlerId);
            });
        });

        // Remove self from hustle menu
        container.querySelectorAll('.remove-hustler-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const hustlerId = e.target.closest('.hustle-card').dataset.id;
                this.removeHustler(hustlerId);
            });
        });
    }

    createHustleCard(hustler) {
        const skills = hustler.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
        const isCurrentHustler = this.currentUser?.hustlerId === hustler.id;
        
        return `
            <div class="hustle-card" data-id="${hustler.id}">
                <div class="hustle-header">
                    <div class="hustle-avatar" style="background-image: url(${hustler.avatar})"></div>
                    <div>
                        <div class="hustle-name">${hustler.name}</div>
                        <div class="hustle-semester">${hustler.semester}</div>
                    </div>
                </div>
                <div class="skills-list">${skills}</div>
                <div class="hustle-actions">
                    <button class="reach-btn">🚀 One-Click Reach</button>
                    ${isCurrentHustler ? `<button class="remove-hustler-btn">Remove</button>` : ''}
                </div>
            </div>
        `;
    }

    openWhatsApp(hustlerId) {
        const hustler = this.hustlers.find(h => h.id == hustlerId);
        if (hustler) {
            const message = `Hi ${hustler.name}! I'm interested in your ${hustler.skills[0]} skills from MAJU Hub Underworld!`;
            const whatsappURL = `https://wa.me/${hustler.whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`;
            window.open(whatsappURL, '_blank');
        }
    }

    removeHustler(hustlerId) {
        this.hustlers = this.hustlers.filter(h => h.id != hustlerId);
        if (this.currentUser?.hustlerId == hustlerId) {
            delete this.currentUser.hustlerId;
        }
        this.renderHustleMarket();
    }

    openPostModal() {
        document.getElementById('postModal').classList.remove('hidden');
    }

    closePostModal() {
        document.getElementById('postModal').classList.add('hidden');
        document.getElementById('postForm').reset();
    }

    async createPost(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const content = document.getElementById('postText').value;
        
        if (!content.trim()) return;

        const newPost = {
            id: Date.now(),
            user: this.currentUser,
            content: content,
            timestamp: Date.now(),
            image: formData.get('postImage') ? URL.createObjectURL(formData.get('postImage')) : null,
            voiceNote: this.audioChunks.length ? await this.createVoiceBlob() : null
        };

        this.posts.unshift(newPost);
        this.renderSocialFeed();
        this.closePostModal();
        this.resetVoiceRecording();
    }

    openHustlerModal() {
        const modal = document.getElementById('hustlerModal');
        const nameInput = document.getElementById('hustlerName');
        const semesterSelect = document.getElementById('hustlerSemester');
        const skillsInput = document.getElementById('hustlerSkills');
        if (!modal || !nameInput || !semesterSelect || !skillsInput) return;

        if (this.currentUser) {
            nameInput.value = this.currentUser.name;
            semesterSelect.value = this.currentUser.semester || 'Semester 5';
        } else {
            nameInput.value = '';
            semesterSelect.value = 'Semester 5';
        }
        skillsInput.value = '';
        modal.classList.remove('hidden');
    }

    closeHustlerModal() {
        document.getElementById('hustlerModal')?.classList.add('hidden');
    }

    createHustlerProfile(e) {
        e.preventDefault();
        const nameInput = document.getElementById('hustlerName');
        const semesterSelect = document.getElementById('hustlerSemester');
        const skillsInput = document.getElementById('hustlerSkills');
        if (!nameInput || !semesterSelect || !skillsInput) return;

        const name = nameInput.value.trim();
        const semester = semesterSelect.value;
        const skills = skillsInput.value.split(',').map(skill => skill.trim()).filter(Boolean);
        if (!name || !skills.length) {
            if (nameInput) this.shakeInput(nameInput);
            return;
        }

        const newHustler = {
            id: Date.now(),
            name,
            semester,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${this.getRandomColor()}&color=fff&size=128&bold=true`,
            skills,
            whatsapp: '+923001234999'
        };

        this.hustlers.unshift(newHustler);
        if (this.currentUser) {
            this.currentUser.hustlerId = newHustler.id;
        }
        this.renderHustleMarket();
        this.closeHustlerModal();
    }

    async toggleVoiceRecording() {
        const btn = document.getElementById('recordVoice');
        
        if (!this.isRecording) {
            await this.startRecording();
            btn.textContent = '⏹️ Stop Recording';
            btn.style.background = 'linear-gradient(135deg, #ff4444, #cc0000)';
        } else {
            await this.stopRecording();
            btn.textContent = '🎤 Voice Note';
            btn.style.background = '';
        }
    }

    async startRecording() {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.mediaRecorder = new MediaRecorder(stream);
        this.audioChunks = [];

        this.mediaRecorder.ondataavailable = (e) => {
            this.audioChunks.push(e.data);
        };

        this.mediaRecorder.start();
        this.isRecording = true;
    }

    async stopRecording() {
        this.mediaRecorder.stop();
        this.mediaRecorder.stream.getTracks().forEach(track => track.stop());
        this.isRecording = false;
    }

    async createVoiceBlob() {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' });
        return URL.createObjectURL(audioBlob);
    }

    resetVoiceRecording() {
        this.audioChunks = [];
        this.isRecording = false;
        this.mediaRecorder = null;
    }

    timeAgo(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    }

    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.post-card, .hustle-card').forEach(el => {
            observer.observe(el);
        });
    }

    animateElements() {
        // Staggered animation for floating elements
        document.querySelectorAll('.float-item').forEach((el, index) => {
            el.style.animationDelay = `${index * 2}s`;
        });
    }

    logout() {
        this.currentUser = null;
        document.getElementById('mainApp')?.classList.add('hidden');
        document.getElementById('loginOverlay')?.classList.add('active');
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.majuHub = new MAJUBHub();
});

// Service Worker for PWA & Performance
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js');
    });
}