/**
 * 读书页面功能实现
 * 负责书籍的列表/卡片双视图展示、书籍管理、增删改查等功能
 */

class BookManager {
    constructor() {
        // DOM元素引用
        this.listViewContainer = document.getElementById('listViewContainer');
        this.cardViewContainer = document.getElementById('cardViewContainer');
        this.listViewBtn = document.getElementById('listViewBtn');
        this.cardViewBtn = document.getElementById('cardViewBtn');
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.sortSelect = document.getElementById('sortSelect');
        this.addBookBtn = document.getElementById('addBookBtn');
        this.exportBooksBtn = document.getElementById('exportBooksBtn');
        
        // 数据管理
        this.books = [];
        this.filteredBooks = [];
        this.currentView = 'list'; // 'list' 或 'card'
        this.currentSort = 'date-desc';
        this.currentSearch = '';
        
        // 占位图配置
        this.placeholderCover = 'data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22 viewBox%3D%220 0 200 280%22%3E%3Crect width%3D%22200%22 height%3D%22280%22 fill%3D%22%23FFFFFF%22 fill-opacity%3D%220.5%22 stroke%3D%22%23494949%22 stroke-width%3D%222%22%2F%3E%3Ctext x%3D%2250%25%22 y%3D%2250%25%22 font-family%3D%22Arial%22 font-size%3D%2220%22 fill%3D%22%23494949%22 text-anchor%3D%22middle%22%3EBook%3C%2Ftext%3E%3C%2Fsvg%3E';
        
        // 绑定事件
        this.bindEvents();
        
        // 初始化
        this.init();
    }
    
    /**
     * 初始化读书页面
     */
    async init() {
        // 加载导航栏和页脚组件
        await ComponentLoader.loadNavbar().catch(err => console.error('加载导航栏失败:', err));
        await ComponentLoader.loadFooter().catch(err => console.error('加载页脚失败:', err));
        
        // 加载书籍数据
        this.loadBooks();
        
        // 应用上次保存的视图偏好
        this.applyViewPreferences();
    }
    
    /**
     * 绑定DOM事件
     */
    bindEvents() {
        // 视图切换按钮
        this.listViewBtn.addEventListener('click', () => this.switchView('list'));
        this.cardViewBtn.addEventListener('click', () => this.switchView('card'));
        
        // 搜索功能
        this.searchBtn.addEventListener('click', () => this.searchBooks());
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchBooks();
        });
        
        // 排序功能
        this.sortSelect.addEventListener('change', () => this.sortBooks());
        
        // 添加书籍按钮
        this.addBookBtn.addEventListener('click', () => this.openAddBookModal());
        
        // 导出书籍按钮
        this.exportBooksBtn.addEventListener('click', () => this.exportBooks());
    }
    
    /**
     * 从localStorage加载书籍数据
     */
    loadBooks() {
        try {
            this.books = StorageManager.getItem(StorageManager.KEYS.BOOKS, []);
            
            // 如果没有数据，创建一些示例数据
            if (this.books.length === 0) {
                this.createMockBooks();
            }
            
            // 初始化过滤后的书籍
            this.filteredBooks = [...this.books];
            
            // 排序书籍
            this.sortBooks();
        } catch (error) {
            console.error('加载书籍数据失败:', error);
        }
    }
    
    /**
     * 创建示例书籍数据
     */
    createMockBooks() {
        // 生成随机日期函数
        const generateRandomDate = (start, end) => {
            const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
            return date.toISOString().split('T')[0];
        };

        // 生成书籍笔记函数
        const generateNotes = (bookTitle, count) => {
            const noteTemplates = [
                `今天读了《${bookTitle}》的第[章节]部分，[内容感受]。`,
                `关于[主题]的讨论很有启发性，让我想到了[个人联想]。`,
                `作者在这部分的描写非常生动，特别是[细节]的刻画让人身临其境。`,
                `这个观点很新颖，打破了我之前对[概念]的认知。`,
                `书中的[人物]给我留下了深刻印象，[性格特点/行为]很有代表性。`,
                `读到这里有一个疑问：[具体问题]，需要进一步思考。`,
                `这部分内容和我之前读过的《[其他书]》有相似之处，但观点更[比较]。`,
                `这个例子举得很好，清晰地说明了[道理]。`,
                `读完这章，我对[主题]有了全新的理解。`,
                `作者的文笔很[风格]，读起来很舒服。`
            ];

            const chapters = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
            const contents = ['引人入胜', '发人深省', '感人至深', '充满智慧', '情节紧凑'];
            const themes = ['人生', '爱情', '友情', '事业', '理想', '自由', '家庭', '成长'];
            const associations = ['自己的经历', '某个朋友', '社会现象', '历史事件', '未来发展'];
            const details = ['环境', '人物表情', '心理活动', '动作描写', '对话'];
            const concepts = ['成功', '幸福', '自由', '正义', '人性'];
            const characters = ['主角', '配角', '反派', '导师', '普通人'];
            const traits = ['坚韧不拔', '乐观向上', '聪明睿智', '勇敢无畏', '善良正直'];
            const otherBooks = ['百年孤独', '活着', '人类简史', '小王子', '解忧杂货店'];
            const comparisons = ['深刻', '独特', '全面', '客观', '激进'];
            const reasons = ['成功的关键', '人性的本质', '社会的发展规律', '生活的意义'];
            const styles = ['优美', '朴实', '幽默', '犀利', '温柔'];

            const notes = [];
            const startDate = new Date(2023, 0, 1);
            const endDate = new Date();

            for (let i = 0; i < count; i++) {
                let template = noteTemplates[Math.floor(Math.random() * noteTemplates.length)];
                const noteDate = generateRandomDate(startDate, endDate);
                
                // 替换模板中的占位符
                template = template.replace('[章节]', chapters[Math.floor(Math.random() * chapters.length)]);
                template = template.replace('[内容感受]', contents[Math.floor(Math.random() * contents.length)]);
                template = template.replace('[主题]', themes[Math.floor(Math.random() * themes.length)]);
                template = template.replace('[个人联想]', associations[Math.floor(Math.random() * associations.length)]);
                template = template.replace('[细节]', details[Math.floor(Math.random() * details.length)]);
                template = template.replace('[概念]', concepts[Math.floor(Math.random() * concepts.length)]);
                template = template.replace('[人物]', characters[Math.floor(Math.random() * characters.length)]);
                template = template.replace('[性格特点/行为]', traits[Math.floor(Math.random() * traits.length)]);
                template = template.replace('[其他书]', otherBooks[Math.floor(Math.random() * otherBooks.length)]);
                template = template.replace('[比较]', comparisons[Math.floor(Math.random() * comparisons.length)]);
                template = template.replace('[道理]', reasons[Math.floor(Math.random() * reasons.length)]);
                template = template.replace('[风格]', styles[Math.floor(Math.random() * styles.length)]);

                notes.push({
                    id: `note-${Date.now()}-${i}`,
                    content: template,
                    date: noteDate
                });
            }

            // 按日期排序
            return notes.sort((a, b) => new Date(b.date) - new Date(a.date));
        };

        // 创建20本模拟书籍
        const mockBooks = [
            {
                id: 'book-1',
                title: '百年孤独',
                author: '加西亚·马尔克斯',
                rating: 4.5,
                readDate: '2023-01-15',
                status: '已读',
                notes: generateNotes('百年孤独', 12),
                cover: this.placeholderCover
            },
            {
                id: 'book-2',
                title: '活着',
                author: '余华',
                rating: 5,
                readDate: '2023-02-10',
                status: '已读',
                notes: generateNotes('活着', 15),
                cover: this.placeholderCover
            },
            {
                id: 'book-3',
                title: '人类简史',
                author: '尤瓦尔·赫拉利',
                rating: 4.8,
                readDate: '2023-03-05',
                status: '已读',
                notes: generateNotes('人类简史', 18),
                cover: this.placeholderCover
            },
            {
                id: 'book-4',
                title: '小王子',
                author: '安托万·德·圣埃克苏佩里',
                rating: 4.7,
                readDate: '2023-04-20',
                status: '已读',
                notes: generateNotes('小王子', 10),
                cover: this.placeholderCover
            },
            {
                id: 'book-5',
                title: '解忧杂货店',
                author: '东野圭吾',
                rating: 4.2,
                readDate: '2023-05-12',
                status: '已读',
                notes: generateNotes('解忧杂货店', 14),
                cover: this.placeholderCover
            },
            {
                id: 'book-6',
                title: '追风筝的人',
                author: '卡勒德·胡赛尼',
                rating: 4.6,
                readDate: '2023-06-18',
                status: '已读',
                notes: generateNotes('追风筝的人', 11),
                cover: this.placeholderCover
            },
            {
                id: 'book-7',
                title: '围城',
                author: '钱钟书',
                rating: 4.4,
                readDate: '2023-07-25',
                status: '已读',
                notes: generateNotes('围城', 13),
                cover: this.placeholderCover
            },
            {
                id: 'book-8',
                title: '红楼梦',
                author: '曹雪芹',
                rating: 4.9,
                readDate: '2023-08-30',
                status: '已读',
                notes: generateNotes('红楼梦', 20),
                cover: this.placeholderCover
            },
            {
                id: 'book-9',
                title: '三体',
                author: '刘慈欣',
                rating: 4.7,
                readDate: '2023-09-15',
                status: '已读',
                notes: generateNotes('三体', 16),
                cover: this.placeholderCover
            },
            {
                id: 'book-10',
                title: '被讨厌的勇气',
                author: '岸见一郎',
                rating: 4.3,
                readDate: '2023-10-22',
                status: '已读',
                notes: generateNotes('被讨厌的勇气', 12),
                cover: this.placeholderCover
            },
            {
                id: 'book-11',
                title: '平凡的世界',
                author: '路遥',
                rating: 4.8,
                readDate: '2023-11-30',
                status: '已读',
                notes: generateNotes('平凡的世界', 17),
                cover: this.placeholderCover
            },
            {
                id: 'book-12',
                title: '月亮与六便士',
                author: '毛姆',
                rating: 4.5,
                readDate: '2023-12-28',
                status: '已读',
                notes: generateNotes('月亮与六便士', 11),
                cover: this.placeholderCover
            },
            {
                id: 'book-13',
                title: '原则',
                author: '瑞·达利欧',
                rating: 4.6,
                readDate: '2024-01-15',
                status: '已读',
                notes: generateNotes('原则', 14),
                cover: this.placeholderCover
            },
            {
                id: 'book-14',
                title: '乡土中国',
                author: '费孝通',
                rating: 4.7,
                readDate: '2024-02-20',
                status: '已读',
                notes: generateNotes('乡土中国', 13),
                cover: this.placeholderCover
            },
            {
                id: 'book-15',
                title: '置身事内',
                author: '兰小欢',
                rating: 4.8,
                readDate: '',
                status: '在读',
                notes: generateNotes('置身事内', 10),
                cover: this.placeholderCover
            },
            {
                id: 'book-16',
                title: '长安的荔枝',
                author: '马伯庸',
                rating: 4.4,
                readDate: '',
                status: '在读',
                notes: generateNotes('长安的荔枝', 8),
                cover: this.placeholderCover
            },
            {
                id: 'book-17',
                title: '夜晚的潜水艇',
                author: '陈春成',
                rating: 4.3,
                readDate: '',
                status: '在读',
                notes: generateNotes('夜晚的潜水艇', 7),
                cover: this.placeholderCover
            },
            {
                id: 'book-18',
                title: '认知觉醒',
                author: '周岭',
                rating: 4.5,
                readDate: '',
                status: '在读',
                notes: generateNotes('认知觉醒', 9),
                cover: this.placeholderCover
            },
            {
                id: 'book-19',
                title: '蛤蟆先生去看心理医生',
                author: '罗伯特·戴博德',
                rating: 4.2,
                readDate: '',
                status: '在读',
                notes: generateNotes('蛤蟆先生去看心理医生', 6),
                cover: this.placeholderCover
            },
            {
                id: 'book-20',
                title: '明朝那些事儿',
                author: '当年明月',
                rating: 4.7,
                readDate: '',
                status: '在读',
                notes: generateNotes('明朝那些事儿', 12),
                cover: this.placeholderCover
            }
        ];
        
        this.books = mockBooks;
        StorageManager.setItem(StorageManager.KEYS.BOOKS, this.books);
    }
    
    /**
     * 应用上次保存的视图偏好
     */
    applyViewPreferences() {
        try {
            const preferences = StorageManager.getItem(StorageManager.KEYS.PREFERENCES, {});
            
            // 应用视图偏好，如果没有保存的偏好，默认使用卡片视图
            if (preferences.booksView) {
                this.currentView = preferences.booksView;
            } else {
                this.currentView = 'card'; // 默认使用卡片视图
            }
            
            // 应用排序偏好
            if (preferences.booksSort) {
                this.currentSort = preferences.booksSort;
                this.sortSelect.value = this.currentSort;
            }
            
            // 切换到保存的视图
            this.switchView(this.currentView);
        } catch (error) {
            console.error('应用视图偏好失败:', error);
        }
    }
    
    /**
     * 保存视图偏好
     */
    saveViewPreferences() {
        try {
            const preferences = StorageManager.getItem(StorageManager.KEYS.PREFERENCES, {});
            preferences.booksView = this.currentView;
            preferences.booksSort = this.currentSort;
            StorageManager.setItem(StorageManager.KEYS.PREFERENCES, preferences);
        } catch (error) {
            console.error('保存视图偏好失败:', error);
        }
    }
    
    /**
     * 切换视图（列表/卡片）
     * @param {string} view - 视图类型 'list' 或 'card'
     */
    switchView(view) {
        if (view === this.currentView) return;
        
        this.currentView = view;
        
        // 更新视图按钮样式
        this.listViewBtn.classList.toggle('active', view === 'list');
        this.cardViewBtn.classList.toggle('active', view === 'card');
        
        // 更新视图容器显示
        this.listViewContainer.classList.toggle('active', view === 'list');
        this.cardViewContainer.classList.toggle('active', view === 'card');
        
        // 保存视图偏好
        this.saveViewPreferences();
        
        // 渲染当前视图
        this.renderBooks();
    }
    
    /**
     * 搜索书籍
     */
    searchBooks() {
        const searchTerm = this.searchInput.value.trim().toLowerCase();
        this.currentSearch = searchTerm;
        
        if (!searchTerm) {
            this.filteredBooks = [...this.books];
        } else {
            this.filteredBooks = this.books.filter(book => 
                book.title.toLowerCase().includes(searchTerm) ||
                book.author.toLowerCase().includes(searchTerm) ||
                (Array.isArray(book.notes) && book.notes.some(note => note.content.toLowerCase().includes(searchTerm))) ||
                (typeof book.notes === 'string' && book.notes.toLowerCase().includes(searchTerm))
            );
        }
        
        // 重新排序和渲染
        this.sortBooks();
    }
    
    /**
     * 排序书籍
     */
    sortBooks() {
        this.currentSort = this.sortSelect.value;
        
        switch (this.currentSort) {
            case 'date-desc':
                this.filteredBooks.sort((a, b) => new Date(b.readDate) - new Date(a.readDate));
                break;
            case 'date-asc':
                this.filteredBooks.sort((a, b) => new Date(a.readDate) - new Date(b.readDate));
                break;
            case 'rating-desc':
                this.filteredBooks.sort((a, b) => b.rating - a.rating);
                break;
            case 'rating-asc':
                this.filteredBooks.sort((a, b) => a.rating - b.rating);
                break;
        }
        
        // 保存排序偏好
        this.saveViewPreferences();
        
        // 渲染书籍
        this.renderBooks();
    }
    
    /**
     * 渲染书籍列表
     */
    renderBooks() {
        if (this.currentView === 'list') {
            this.renderListView();
        } else {
            this.renderCardView();
        }
        
        // 如果没有书籍，显示空状态
        if (this.filteredBooks.length === 0) {
            const emptyState = `
                <div class="empty-state">
                    <i class="fas fa-book-open text-5xl text-gray-300"></i>
                    <p>暂无书籍</p>
                    <button id="emptyAddBtn" class="btn btn-primary mt-4">添加第一本书</button>
                </div>
            `;
            
            if (this.currentView === 'list') {
                this.listViewContainer.innerHTML = emptyState;
            } else {
                this.cardViewContainer.innerHTML = emptyState;
            }
            
            // 绑定空状态下的添加按钮事件
            document.getElementById('emptyAddBtn').addEventListener('click', () => this.openAddBookModal());
        }
    }
    
    /**
     * 渲染列表视图
     */
    renderListView() {
        this.listViewContainer.innerHTML = '';
        
        const table = document.createElement('table');
        table.className = 'books-table';
        
        // 创建表头
        table.innerHTML = `
            <thead>
                <tr>
                    <th>封面</th>
                    <th>书名</th>
                    <th>作者</th>
                    <th>评分</th>
                    <th>阅读日期</th>
                    <th>操作</th>
                </tr>
            </thead>
            <tbody></tbody>
        `;
        
        // 创建表格主体
        const tbody = table.querySelector('tbody');
        
        this.filteredBooks.forEach(book => {
            const row = document.createElement('tr');
            // 处理书籍状态
            const statusBadge = book.status === '在读' ? 
                '<span class="status-badge reading">在读</span>' : 
                '<span class="status-badge read">已读</span>';
            
            // 处理读书笔记显示
            let notesPreview = '';
            if (Array.isArray(book.notes) && book.notes.length > 0) {
                notesPreview = `${this.truncateText(book.notes[0].content, 100)}`;
            } else if (typeof book.notes === 'string') {
                notesPreview = this.truncateText(book.notes, 100);
            }
            
            row.innerHTML = `
                <td class="cover-cell">
                    <div class="cover-wrapper">
                        <img src="${book.cover}" alt="${book.title}" class="book-cover-small">
                        ${statusBadge}
                    </div>
                </td>
                <td class="title-cell">
                    <div class="book-title">${book.title}</div>
                    <div class="book-notes-preview">${notesPreview}</div>
                    <div class="notes-count" data-id="${book.id}">${Array.isArray(book.notes) ? book.notes.length : 0}条笔记</div>
                </td>
                <td>${book.author || '-'}</td>
                <td>
                    <div class="rating">
                        ${this.renderRatingStars(book.rating)}
                        <span class="rating-value">${book.rating}</span>
                    </div>
                </td>
                <td>${book.status === '已读' ? this.formatDate(book.readDate) : '阅读中...'}</td>
                <td class="actions-cell">
                    <div class="action-buttons">
                        <button class="action-btn edit-btn" data-id="${book.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete-btn" data-id="${book.id}">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </td>
            `;
            
            tbody.appendChild(row);
        });
        
        this.listViewContainer.appendChild(table);
        
        // 绑定编辑和删除按钮事件
        this.bindTableEvents();
    }
    
    /**
     * 渲染卡片视图
     */
    renderCardView() {
        this.cardViewContainer.innerHTML = '';
        
        this.filteredBooks.forEach(book => {
            const card = document.createElement('div');
            card.className = 'book-card';
            
            // 处理书籍状态
            const statusBadge = book.status === '在读' ? 
                '<span class="status-badge reading">在读</span>' : 
                '<span class="status-badge read">已读</span>';
            
            // 处理读书笔记显示
            let notesPreview = '';
            if (Array.isArray(book.notes) && book.notes.length > 0) {
                notesPreview = `${this.truncateText(book.notes[0].content, 150)}`;
            } else if (typeof book.notes === 'string') {
                notesPreview = this.truncateText(book.notes, 150);
            }
            
            card.innerHTML = `
                <div class="card-cover">
                    <img src="${book.cover}" alt="${book.title}">
                    ${statusBadge}
                </div>
                <div class="card-content">
                    <h3 class="card-title">${book.title}</h3>
                    <div class="card-author">${book.author || '-'}</div>
                    <div class="card-rating">
                        ${this.renderRatingStars(book.rating)}
                        <span>${book.rating}</span>
                    </div>
                    <div class="card-date">${book.status === '已读' ? `阅读日期：${this.formatDate(book.readDate)}` : '阅读中...'}</div>
                    <div class="card-notes">${notesPreview}</div>
                    <div class="card-meta">
                        <span class="notes-count" data-id="${book.id}">${Array.isArray(book.notes) ? book.notes.length : 0}条笔记</span>
                    </div>
                    <div class="card-actions">
                        <button class="action-btn edit-btn" data-id="${book.id}">
                            <i class="fas fa-edit mr-1"></i>编辑
                        </button>
                        <button class="action-btn delete-btn" data-id="${book.id}">
                            <i class="fas fa-trash-alt mr-1"></i>删除
                        </button>
                    </div>
                </div>
            `;
            
            this.cardViewContainer.appendChild(card);
        });
        
        // 绑定编辑和删除按钮事件
        this.bindCardEvents();
    }
    
    /**
     * 绑定表格视图中的事件
     */
    bindTableEvents() {
        // 编辑按钮事件
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookId = e.currentTarget.dataset.id;
                this.openEditBookModal(bookId);
            });
        });
        
        // 删除按钮事件
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookId = e.currentTarget.dataset.id;
                this.openDeleteConfirmModal(bookId);
            });
        });
        
        // 笔记计数点击事件
        document.querySelectorAll('.notes-count').forEach(elem => {
            elem.addEventListener('click', (e) => {
                const bookId = e.currentTarget.dataset.id;
                if (bookId) {
                    this.openNotesModal(bookId);
                }
            });
        });
    }
    
    /**
     * 绑定卡片视图中的事件
     */
    bindCardEvents() {
        // 编辑按钮事件
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookId = e.currentTarget.dataset.id;
                this.openEditBookModal(bookId);
            });
        });
        
        // 删除按钮事件
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookId = e.currentTarget.dataset.id;
                this.openDeleteConfirmModal(bookId);
            });
        });
        
        // 笔记计数点击事件
        document.querySelectorAll('.notes-count').forEach(elem => {
            elem.addEventListener('click', (e) => {
                const bookId = e.currentTarget.dataset.id;
                if (bookId) {
                    this.openNotesModal(bookId);
                }
            });
        });
    }
    
    /**
     * 跳转到添加书籍页面
     */
    openAddBookModal() {
        window.location.href = 'book-edit.html';
    }
    
    /**
     * 跳转到编辑书籍页面
     * @param {string} bookId - 书籍ID
     */
    openEditBookModal(bookId) {
        window.location.href = `book-edit.html?id=${bookId}`;
    }
    
    /**
     * 打开删除确认对话框
     * @param {string} bookId - 书籍ID
     */
    openDeleteConfirmModal(bookId) {
        if (confirm('确定要删除这本书籍吗？删除后将无法恢复！')) {
            this.confirmDelete(bookId);
        }
    }
    
    /**
     * 跳转到读书笔记页面
     * @param {string} bookId - 书籍ID
     */
    openNotesModal(bookId) {
        window.location.href = `book-notes.html?id=${bookId}`;
    }
    
    /**
     * 确认删除书籍
     * @param {string} bookId - 书籍ID
     */
    confirmDelete(bookId) {
        if (!bookId) return;
        
        try {
            // 从数组中删除书籍
            this.books = this.books.filter(book => book.id !== bookId);
            
            // 保存到localStorage
            StorageManager.setItem(StorageManager.KEYS.BOOKS, this.books);
            
            // 重新搜索、排序和渲染
            this.searchBooks();
            
            // 显示成功提示
            alert('书籍删除成功！');
        } catch (error) {
            console.error('删除书籍失败:', error);
            alert('删除失败，请重试！');
        }
    }
    
    /**
     * 导出书籍数据
     */
    exportBooks() {
        try {
            // 准备导出数据
            const exportData = {
                books: this.books,
                exportTime: new Date().toISOString()
            };
            
            // 创建JSON文件
            const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            
            // 创建下载链接
            const a = document.createElement('a');
            a.href = url;
            a.download = `my-books-${new Date().toISOString().split('T')[0]}.json`;
            a.click();
            
            // 清理URL对象
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('导出书籍失败:', error);
            alert('导出失败，请重试！');
        }
    }
    
    /**
     * 渲染星级评分
     * @param {number} rating - 评分值（1-5）
     * @returns {string} HTML字符串
     */
    renderRatingStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        let starsHtml = '';
        
        // 添加实心星
        for (let i = 0; i < fullStars; i++) {
            starsHtml += '<i class="fas fa-star text-warning"></i>';
        }
        
        // 添加半星
        if (hasHalfStar) {
            starsHtml += '<i class="fas fa-star-half-alt text-warning"></i>';
        }
        
        // 添加空心星
        for (let i = 0; i < emptyStars; i++) {
            starsHtml += '<i class="far fa-star text-gray-300"></i>';
        }
        
        return starsHtml;
    }
    
    /**
     * 格式化日期
     * @param {string} dateString - 日期字符串
     * @returns {string} 格式化后的日期
     */
    formatDate(dateString) {
        if (!dateString) return '-';
        
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        
        return `${year}-${month}-${day}`;
    }
    
    /**
     * 截断文本
     * @param {string} text - 原始文本
     * @param {number} maxLength - 最大长度
     * @returns {string} 截断后的文本
     */
    truncateText(text, maxLength) {
        if (!text || text.length <= maxLength) return text;
        
        return text.substring(0, maxLength) + '...';
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new BookManager();
});