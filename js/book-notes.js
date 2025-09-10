/**
 * 读书笔记管理模块
 */
class BookNotesManager {
    constructor() {
        // 调试标志
        this.DEBUG_MODE = false;
        // 存储当前书籍数据
        this.currentBook = null;
    }
    
    /**
     * 记录调试日志
     */
    log(message) {
        if (this.DEBUG_MODE) {
            const timestamp = new Date().toLocaleTimeString();
            console.log(`[${timestamp}] BookNotes: ${message}`);
        }
    }
    
    /**
     * 从URL获取书籍ID
     */
    getBookIdFromUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('id') || 'default-book-id';
    }
    
    /**
     * 初始化页面
     */
    init() {
        this.log('BookNotesManager 初始化开始');
        
        // 1. 获取书籍ID
        this.bookId = this.getBookIdFromUrl();
        this.log('获取到的书籍ID: ' + this.bookId);
        
        // 2. 尝试从存储加载数据，如果没有则使用测试数据
        this.loadBookData();
        
        // 3. 渲染UI
        if (this.currentBook) {
            this.renderUI();
        }
        
        this.log('BookNotesManager 初始化完成');
    }
    
    /**
     * 加载书籍数据
     */
    loadBookData() {
        try {
            // 临时修改：直接使用测试数据，确保展示最新的《被讨厌的勇气》读书笔记
            // 注释掉从存储加载数据的部分，优先使用新的测试数据
            /*
            // 检查是否有StorageManager可用
            if (typeof StorageManager !== 'undefined') {
                const books = StorageManager.getItem(StorageManager.KEYS.BOOKS, []);
                this.currentBook = books.find(b => b.id === this.bookId);
                
                // 如果找到了书籍但没有笔记数据，初始化笔记数组
                if (this.currentBook && !Array.isArray(this.currentBook.notes)) {
                    this.currentBook.notes = [];
                }
            }
            */
        } catch (error) {
            this.log('从存储加载数据失败: ' + error.message);
        }
        
        // 直接使用测试数据进行初始化，确保展示最新的《被讨厌的勇气》读书笔记
        this.log('直接使用最新的测试数据进行初始化');
        this.currentBook = this.getTestData();
        
        this.log(`成功加载书籍数据：${this.currentBook.title}，笔记数量：${this.currentBook.notes.length}`);
    }
    
    /**
     * 保存数据到存储
     */
    saveData() {
        try {
            if (typeof StorageManager !== 'undefined') {
                // 获取所有书籍
                const books = StorageManager.getItem(StorageManager.KEYS.BOOKS, []);
                
                // 找到当前书籍的索引
                const bookIndex = books.findIndex(b => b.id === this.bookId);
                
                if (bookIndex !== -1) {
                    // 更新现有书籍
                    books[bookIndex] = this.currentBook;
                } else {
                    // 添加新书籍
                    books.push(this.currentBook);
                }
                
                // 保存回存储
                return StorageManager.setItem(StorageManager.KEYS.BOOKS, books);
            }
            return false;
        } catch (error) {
            this.log('保存数据失败: ' + error.message);
            return false;
        }
    }
    
    /**
     * 获取测试数据
     */
    getTestData() {
        // 生成多条测试笔记，确保能够展示完整的笔记列表
        const testNotes = [];
        const today = new Date();
        
        // 创建丰富的《被讨厌的勇气》读书笔记，添加语气词
        const noteContents = [
            '哎呀，读《被讨厌的勇气》第一章真的让我有种豁然开朗的感觉呢！书中提到的"目的论"观点真的太颠覆传统认知啦！作者说，我们的过去其实并不是导致现在不幸的原因，真正让我们痛苦的，是我们自己选择了"不幸"这个目的呢。你瞧，就像有些人总是说"因为我小时候受过伤害，所以现在无法幸福"，但实际上，他们可能是为了逃避改变带来的不安，而故意把过去当作借口呢。\n\n这个观点真的让我开始反思自己的生活呢！我是不是也经常用"过去的经历"来合理化自己的不作为呀？比如说，我总是说"因为我以前演讲紧张过，所以现在不敢在公众场合发言"，但其实，这可能只是我为了避免可能的失败而找的借口呢。阿德勒心理学真的太有智慧了，它告诉我们，只要我们愿意，随时都可以重新选择自己的人生呢！',
            '哇塞，《被讨厌的勇气》第二章关于"课题分离"的讨论真的是太精彩啦！作者说，我们每个人都有自己的课题，别人的课题我们不应该干涉，自己的课题也不应该被别人干涉。这个观点真的是一针见血呢！你看，生活中我们经常会因为害怕别人的评价而不敢做自己想做的事情，或者总是试图去改变别人，结果往往是自己痛苦不堪呢。\n\n比如说吧，我以前总是很在意别人对我的看法，做任何事情都会先考虑"别人会怎么想"，结果活得特别累。但现在我明白了，别人怎么看我是他们的课题，我无法控制也不应该去控制；而我怎么活，才是我自己的课题，我应该勇敢地为自己的人生负责呢！当然啦，做到真正的课题分离并不是一件容易的事情，但只要我们有意识地去练习，肯定会越来越自由呢！',
            '《被讨厌的勇气》第三章关于"自由"的阐述真的是让我深受启发呢！作者说，自由就是被别人讨厌，这句话刚开始听起来真的有点难以接受呢。但仔细想想，确实是这样呀！如果我们总是害怕被别人讨厌，就会不自觉地按照别人的期待去生活，这样的生活哪里还有自由可言呢？\n\n你瞧，我们每个人都生活在社会这个共同体中，难免会在意别人的看法。但是，如果我们为了获得所有人的认可而活，就会失去真正的自我，变成一个"迎合者"。真正的自由，是即使知道可能会被别人讨厌，也依然有勇气选择自己认为正确的道路呢！我觉得这个观点真的是太有力量了，它让我意识到，要想获得真正的自由，就必须要有被讨厌的勇气呢！',
            '哎呀呀，《被讨厌的勇气》第四章关于"人际关系"的观点真的是太深刻了！作者说，一切烦恼都来自人际关系，而一切幸福也来自人际关系。这句话真的是既矛盾又有哲理呢！你看，我们之所以会感到痛苦，往往是因为在人际关系中产生了比较、嫉妒、自卑等负面情绪；但同时，我们之所以会感到幸福，也是因为在人际关系中感受到了爱、理解和支持呢。\n\n书中提到的"横向关系"和"纵向关系"的概念真的是太有用了！纵向关系是一种上下级的关系，总是伴随着评价和比较；而横向关系则是一种平等的关系，强调的是理解和尊重。如果我们能够在人际关系中建立起横向关系，不再随意评价他人，也不再在意他人的评价，那么我们的人际关系肯定会更加和谐，我们也会更加幸福呢！我已经决定啦，以后在和别人相处的时候，一定要尽量保持横向关系的思维方式呢！',
            '第五章关于"活在当下"的讨论真的是让我对生活有了全新的认识呢！《被讨厌的勇气》告诉我们，过去和未来其实都是不存在的，我们真正拥有的只有当下这一刻呢。你说，这是不是很有道理呀？我们经常会为过去的事情后悔，为未来的事情焦虑，但这些其实都是对当下的浪费呢！\n\n书中提到的"人生是连续的刹那"这个观点真的是太精彩了！我们的人生就像是在跳舞，而不是在赶路。如果我们总是盯着远方的目标，而忽略了脚下的舞步，那么即使到达了目的地，也会错过沿途的美好风景呢。真正的人生意义，就在于认真地过好每一个当下的刹那呀！我觉得这个观点真的是太治愈了，它让我意识到，与其总是活在对过去的悔恨和对未来的焦虑中，不如好好地珍惜当下，过好每一天呢！',
            '《被讨厌的勇气》第六章关于"自我接纳"的内容真的是太有价值啦！作者说，所谓的自我接纳，就是承认"这个就是我"，然后朝着更好的方向去努力呢。这句话真的是说到我心坎里去了！你看，我们每个人都有自己的优点和缺点，但很多时候，我们总是试图否定自己的缺点，或者因为自己的不完美而陷入自卑之中呢。\n\n真正的自我接纳，并不是说我们要满足于现状，不再努力，而是说我们要先诚实地面对自己的现状，包括自己的优点和缺点，然后在此基础上，朝着自己想要的方向去努力呢。比如说，我知道自己现在还不够优秀，但我不会因此而否定自己，而是会接纳现在的自己，然后努力让自己变得更好呢！我觉得这种自我接纳的态度真的是太重要了，它能够让我们在成长的道路上更加从容和坚定呢！',
            '第七章关于"他者贡献"的观点真的是让我对人生的意义有了更深的理解呢！《被讨厌的勇气》告诉我们，人生的意义在于对他人的贡献，而不是追求他人的认可呢。这个观点真的是太有智慧了！你看，很多时候我们之所以会感到空虚和迷茫，就是因为我们总是在关注自己，总是在想"别人怎么看我"、"我能得到什么"，而忽略了对他人的贡献呢。\n\n所谓的他者贡献，并不是说我们要牺牲自己去成全别人，而是说我们要在共同体中找到自己的位置，为他人创造价值呢。当我们能够为他人做出贡献的时候，我们就会感受到自己的存在是有意义的，就会体验到真正的幸福呢！我觉得这个观点真的是太美好了，它让我意识到，要想让自己的人生变得有意义，就应该学会关注他人，学会为他人做出贡献呢！',
            '第八章关于"勇气"的讨论真的是让我热血沸腾呢！《被讨厌的勇气》告诉我们，所谓的勇气，并不是没有恐惧，而是尽管有恐惧，依然选择去做正确的事情呢。这句话真的是太有力量了！你看，我们每个人在面对未知和挑战的时候都会感到恐惧，但真正勇敢的人，是那些能够克服恐惧，依然选择前进的人呢。\n\n书中提到的"勇气是从归属感中产生的"这个观点真的是太深刻了！当我们能够在某个共同体中感受到归属感的时候，我们就会有勇气去面对各种困难和挑战呢。而要想获得归属感，就需要我们先主动地去付出，去为共同体做出贡献呢。我觉得这个观点真的是太有启发性了，它让我意识到，要想拥有真正的勇气，就需要我们先找到自己的共同体，然后在这个共同体中发挥自己的价值呢！',
            '第九章关于"自立"的内容真的是让我对成长有了更深刻的理解呢！《被讨厌的勇气》告诉我们，所谓的自立，就是能够独立地面对自己的人生，不再依赖他人的评价和认可呢。这个观点真的是太重要了！你看，很多人虽然已经成年，但心理上依然没有真正的自立，他们依然在依赖父母、伴侣或者他人的评价来确认自己的价值呢。\n\n真正的自立，是我们能够独立地判断自己的价值，不再需要通过他人的评价来证明自己呢。当我们能够真正自立的时候，我们就会变得更加自由和强大，就能够更加从容地面对生活中的各种挑战呢！我觉得这个观点真的是太有指导意义了，它让我意识到，要想真正地成长，就必须要学会自立，学会为自己的人生负责呢！',
            '读完《被讨厌的勇气》的最后一章，我真的是有一种醍醐灌顶的感觉呢！作者说，我们的人生并不是由过去和未来决定的，而是由我们当下的选择决定的呢。这句话真的是太有哲理了！你看，我们经常会听到有人说"我的人生已经定型了，无法改变了"，但实际上，只要我们愿意，随时都可以重新选择自己的人生呢！\n\n阿德勒心理学真的是一门充满勇气的心理学呢！它告诉我们，我们不需要被过去所束缚，不需要被他人的评价所左右，我们完全可以通过自己的选择和努力，创造出属于自己的幸福人生呢！这本书真的是改变了我的思维方式，让我变得更加勇敢和自信了呢！我相信，只要我能够将书中的理论付诸实践，肯定能够创造出更加美好的人生呢！'
        ];
        
        // 创建10条详细的读书感悟笔记
        for (let i = 0; i < 10; i++) {
            const noteDate = new Date(today);
            noteDate.setDate(today.getDate() - i * 3); // 每3天一条笔记，展示时间跨度
            
            testNotes.push({
                id: `note-${Date.now()}-${i}`,
                content: noteContents[i],
                date: noteDate.toISOString()
            });
        }
        
        return {
            id: this.bookId,
            title: '被讨厌的勇气',
            author: '岸见一郎、古贺史健',
            rating: 4.8,
            readDate: new Date().toISOString().split('T')[0],
            status: '已读',
            notes: testNotes
        };
    }
    
    /**
     * 渲染UI
     */
    renderUI() {
        // 1. 渲染书籍信息
        this.renderBookInfo();
        
        // 2. 渲染笔记列表
        this.renderNotesList();
        
        // 3. 绑定事件
        this.bindEvents();
    }
    
    /**
     * 渲染书籍信息
     */
    renderBookInfo() {
        if (!this.currentBook) return;
        
        this.log('渲染书籍信息: ' + this.currentBook.title);
        
        // 获取DOM元素（并进行防御性检查）
        const notesTitle = document.getElementById('notesTitle');
        const bookTitle = document.getElementById('bookTitle');
        const bookAuthor = document.getElementById('bookAuthor');
        const bookRating = document.getElementById('bookRating');
        const bookReadDate = document.getElementById('bookReadDate');
        const bookStatus = document.getElementById('bookStatus');
        const bookCover = document.getElementById('bookCover');
        
        // 渲染数据
        if (notesTitle) notesTitle.textContent = `《${this.currentBook.title}》的读书笔记`;
        if (bookTitle) bookTitle.textContent = this.currentBook.title;
        if (bookAuthor) bookAuthor.textContent = this.currentBook.author || '未知作者';
        if (bookReadDate) bookReadDate.textContent = this.currentBook.status === '已读' ? `阅读日期：${this.formatDate(this.currentBook.readDate)}` : '阅读中...';
        if (bookStatus) {
            bookStatus.textContent = this.currentBook.status;
            bookStatus.className = `status-badge ${this.currentBook.status === '已读' ? 'read' : 'reading'}`;
        }
        if (bookCover) bookCover.src = this.getPlaceholderCover();
        
        // 渲染评分
        if (bookRating) this.renderRating(bookRating, this.currentBook.rating);
    }
    
    /**
     * 渲染评分
     */
    renderRating(element, rating) {
        element.innerHTML = '';
        const stars = Math.round(parseFloat(rating));
        
        for (let i = 1; i <= 5; i++) {
            const star = document.createElement('i');
            star.className = `fas fa-star ${i <= stars ? 'text-warning' : 'text-gray-300'}`;
            element.appendChild(star);
        }
        
        const ratingText = document.createElement('span');
        ratingText.className = 'rating-text';
        ratingText.textContent = ` ${stars}`;
        element.appendChild(ratingText);
    }
    
    /**
     * 渲染笔记列表
     */
    renderNotesList() {
        if (!this.currentBook) return;
        
        this.log('开始渲染笔记列表');
        
        // 获取DOM元素
        const notesList = document.getElementById('notesList');
        const emptyNotes = document.getElementById('emptyNotes');
        
        if (!notesList || !emptyNotes) {
            console.error('BookNotes: 未找到必要的DOM元素');
            return;
        }
        
        // 清空现有内容
        notesList.innerHTML = '';
        
        // 确保笔记数组存在
        if (!Array.isArray(this.currentBook.notes)) {
            this.currentBook.notes = [];
        }
        
        // 检查笔记数据
        if (this.currentBook.notes.length === 0) {
            notesList.style.display = 'none';
            emptyNotes.style.display = 'block';
            return;
        }
        
        // 显示笔记列表，隐藏空状态
        notesList.style.display = 'block';
        emptyNotes.style.display = 'none';
        
        // 排序笔记（最新的在前）
        const sortedNotes = [...this.currentBook.notes].sort((a, b) => {
            const dateA = new Date(a.date || 0).getTime();
            const dateB = new Date(b.date || 0).getTime();
            return dateB - dateA;
        });
        
        this.log('已排序的笔记数量: ' + sortedNotes.length);
        
        // 创建文档片段以提高性能
        const fragment = document.createDocumentFragment();
        
        // 渲染每条笔记，确保内容完整显示
        sortedNotes.forEach(note => {
            const noteItem = document.createElement('div');
            noteItem.className = 'note-item';
            noteItem.setAttribute('data-id', note.id);
            
            // 确保笔记内容完整显示，处理换行符
            const formattedContent = this.escapeHtml(note.content).replace(/\n/g, '<br>');
            
            noteItem.innerHTML = `
                <div class="note-date">${this.formatDate(note.date)}</div>
                <div class="note-content">${formattedContent}</div>
                <div class="note-actions">
                    <button class="note-action-btn edit-btn" data-id="${note.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="note-action-btn delete-btn" data-id="${note.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            fragment.appendChild(noteItem);
        });
        
        // 一次性添加所有笔记到DOM
        notesList.appendChild(fragment);
        this.log('笔记列表渲染完成');
    }
    
    /**
     * HTML转义，防止XSS攻击
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    /**
     * 绑定事件
     */
    bindEvents() {
        // 添加笔记按钮点击事件
        const addNoteBtn = document.getElementById('addNoteBtn');
        const noteInput = document.getElementById('noteInput');
        const notesList = document.getElementById('notesList');
        
        // 添加笔记事件
        if (addNoteBtn && noteInput) {
            addNoteBtn.addEventListener('click', () => {
                this.addNote(noteInput);
            });
            
            // 支持Enter添加笔记
            noteInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                    this.addNote(noteInput);
                }
            });
        }
        
        // 笔记操作事件委托
        if (notesList) {
            notesList.addEventListener('click', (e) => {
                const editBtn = e.target.closest('.edit-btn');
                const deleteBtn = e.target.closest('.delete-btn');
                
                if (editBtn) {
                    this.editNote(editBtn.dataset.id);
                } else if (deleteBtn) {
                    this.deleteNote(deleteBtn.dataset.id);
                }
            });
        }
    }
    
    /**
     * 添加新笔记
     */
    addNote(noteInputElement) {
        const content = noteInputElement.value.trim();
        
        if (!content) {
            this.showToast('笔记内容不能为空');
            return;
        }
        
        // 确保笔记数组存在
        if (!Array.isArray(this.currentBook.notes)) {
            this.currentBook.notes = [];
        }
        
        // 创建新笔记对象
        const newNote = {
            id: 'note-' + Date.now(), // 使用时间戳生成唯一ID
            content: content,
            date: new Date().toISOString()
        };
        
        // 添加到笔记列表
        this.currentBook.notes.unshift(newNote);
        
        // 保存到存储
        if (this.saveData()) {
            this.log('添加新笔记成功');
            this.showToast('笔记添加成功');
            noteInputElement.value = '';
            // 重新渲染笔记列表
            this.renderNotesList();
        } else {
            this.showToast('保存笔记失败');
            // 移除添加的笔记
            this.currentBook.notes.shift();
        }
    }
    
    /**
     * 编辑笔记
     */
    editNote(noteId) {
        const note = this.currentBook.notes.find(n => n.id === noteId);
        if (!note) {
            this.showToast('未找到该笔记');
            return;
        }
        
        const newContent = prompt('编辑笔记:', note.content);
        if (newContent !== null) {
            const trimmedContent = newContent.trim();
            if (trimmedContent) {
                note.content = trimmedContent;
                note.date = new Date().toISOString(); // 更新时间戳
                
                if (this.saveData()) {
                    this.log('编辑笔记成功: ' + noteId);
                    this.showToast('笔记已更新');
                    this.renderNotesList();
                } else {
                    this.showToast('更新笔记失败');
                }
            } else {
                this.showToast('笔记内容不能为空');
            }
        }
    }
    
    /**
     * 删除笔记
     */
    deleteNote(noteId) {
        if (confirm('确定要删除这条笔记吗？')) {
            const noteIndex = this.currentBook.notes.findIndex(n => n.id === noteId);
            if (noteIndex !== -1) {
                // 移除笔记
                this.currentBook.notes.splice(noteIndex, 1);
                
                if (this.saveData()) {
                    this.log('删除笔记成功: ' + noteId);
                    this.showToast('笔记已删除');
                    this.renderNotesList();
                } else {
                    this.showToast('删除笔记失败');
                    // 恢复删除的笔记
                    this.currentBook.notes.splice(noteIndex, 0, this.currentBook.notes[noteIndex]);
                }
            } else {
                this.showToast('未找到该笔记');
            }
        }
    }
    
    /**
     * 显示Toast通知
     */
    showToast(message) {
        const toast = document.getElementById('toastNotification');
        if (toast) {
            toast.textContent = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }
    
    /**
     * 格式化日期
     */
    formatDate(dateString) {
        if (!dateString) return '未知日期';
        
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        
        return `${year}-${month}-${day}`;
    }
    
    /**
     * 获取书籍封面占位图
     */
    getPlaceholderCover() {
        return 'data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22 viewBox%3D%220 0 300 400%22%3E%3Crect width%3D%22300%22 height%3D%22400%22 fill%3D%22%23FFFFFF%22 fill-opacity%3D%220.5%22 stroke%3D%22%23494949%22 stroke-width%3D%222%22%2F%3E%3Ctext x%3D%2250%25%22 y%3D%2250%25%22 font-family%3D%22Arial%22 font-size%3D%2224%22 fill%3D%22%23494949%22 text-anchor%3D%22middle%22%3EBook%3C%2Ftext%3E%3C%2Fsvg%3E';
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    console.log('DOM已加载，初始化BookNotesManager');
    const bookNotesManager = new BookNotesManager();
    bookNotesManager.init(); // 调用init方法启动初始化过程
});