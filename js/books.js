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
        
        // 模态框元素
        this.bookModal = document.getElementById('bookModal');
        this.confirmModal = document.getElementById('confirmModal');
        this.modalTitle = document.getElementById('modalTitle');
        this.closeModalBtn = document.getElementById('closeModalBtn');
        this.cancelModalBtn = document.getElementById('cancelModalBtn');
        this.saveBookBtn = document.getElementById('saveBookBtn');
        this.cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
        this.confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
        
        // 表单元素
        this.bookForm = document.getElementById('bookForm');
        this.bookTitle = document.getElementById('bookTitle');
        this.bookAuthor = document.getElementById('bookAuthor');
        this.bookRating = document.getElementById('bookRating');
        this.ratingValue = document.getElementById('ratingValue');
        this.bookReadDate = document.getElementById('bookReadDate');
        this.bookNotes = document.getElementById('bookNotes');
        this.bookCover = document.getElementById('bookCover');
        this.coverPreview = document.getElementById('coverPreview');
        
        // 数据管理
        this.books = [];
        this.filteredBooks = [];
        this.currentView = 'list'; // 'list' 或 'card'
        this.currentSort = 'date-desc';
        this.currentSearch = '';
        this.editingBookId = null;
        this.deletingBookId = null;
        
        // 占位图配置
        this.placeholderCover = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjgwIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI4MCIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1vcGFjaXR5PSIwLjUiIHN0cm9rZT0iIzQ5NDk0OSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzQ5NDk0OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Qm9va0NC90ZXh0Pjwvc3ZnPg==';
        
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
        
        // 初始化表单
        this.initForm();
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
        
        // 模态框事件
        this.closeModalBtn.addEventListener('click', () => this.closeBookModal());
        this.cancelModalBtn.addEventListener('click', () => this.closeBookModal());
        this.saveBookBtn.addEventListener('click', () => this.saveBook());
        
        // 确认删除模态框事件
        this.cancelDeleteBtn.addEventListener('click', () => this.closeConfirmModal());
        this.confirmDeleteBtn.addEventListener('click', () => this.confirmDelete());
        
        // 封面上传事件
        this.coverPreview.parentElement.addEventListener('click', () => {
            this.bookCover.click();
        });
        
        this.bookCover.addEventListener('change', (e) => this.handleCoverUpload(e));
        
        // 评分输入事件
        this.bookRating.addEventListener('input', () => {
            this.ratingValue.textContent = this.bookRating.value;
        });
        
        // 点击模态框背景关闭
        this.bookModal.addEventListener('click', (e) => {
            if (e.target === this.bookModal) {
                this.closeBookModal();
            }
        });
        
        this.confirmModal.addEventListener('click', (e) => {
            if (e.target === this.confirmModal) {
                this.closeConfirmModal();
            }
        });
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
        const mockBooks = [
            {
                id: 'mock-1',
                title: '百年孤独',
                author: '加西亚·马尔克斯',
                rating: 4.5,
                readDate: '2023-01-15',
                notes: '魔幻现实主义的经典之作，讲述了布恩迪亚家族七代人的传奇故事。',
                cover: this.placeholderCover
            },
            {
                id: 'mock-2',
                title: '活着',
                author: '余华',
                rating: 5,
                readDate: '2023-02-10',
                notes: '讲述了农村人福贵悲惨的人生遭遇，表达了不屈的生命意志。',
                cover: this.placeholderCover
            },
            {
                id: 'mock-3',
                title: '人类简史',
                author: '尤瓦尔·赫拉利',
                rating: 4.8,
                readDate: '2023-03-05',
                notes: '从智人到智神，重新审视人类历史的宏大叙事。',
                cover: this.placeholderCover
            },
            {
                id: 'mock-4',
                title: '小王子',
                author: '安托万·德·圣埃克苏佩里',
                rating: 4.7,
                readDate: '2023-04-20',
                notes: '一本写给大人看的童话，关于爱与责任的哲理故事。',
                cover: this.placeholderCover
            },
            {
                id: 'mock-5',
                title: '解忧杂货店',
                author: '东野圭吾',
                rating: 4.2,
                readDate: '2023-05-12',
                notes: '浪矢杂货店与丸光园孤儿院，跨越时空的温暖故事。',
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
            
            // 应用视图偏好
            if (preferences.booksView) {
                this.currentView = preferences.booksView;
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
                book.notes.toLowerCase().includes(searchTerm)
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
            row.innerHTML = `
                <td class="cover-cell">
                    <img src="${book.cover}" alt="${book.title}" class="book-cover-small">
                </td>
                <td class="title-cell">
                    <div class="book-title">${book.title}</div>
                    <div class="book-notes-preview">${this.truncateText(book.notes, 100)}</div>
                </td>
                <td>${book.author || '-'}</td>
                <td>
                    <div class="rating">
                        ${this.renderRatingStars(book.rating)}
                        <span class="rating-value">${book.rating}</span>
                    </div>
                </td>
                <td>${this.formatDate(book.readDate)}</td>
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
            
            card.innerHTML = `
                <div class="card-cover">
                    <img src="${book.cover}" alt="${book.title}">
                </div>
                <div class="card-content">
                    <h3 class="card-title">${book.title}</h3>
                    <div class="card-author">${book.author || '-'}</div>
                    <div class="card-rating">
                        ${this.renderRatingStars(book.rating)}
                        <span>${book.rating}</span>
                    </div>
                    <div class="card-date">阅读日期：${this.formatDate(book.readDate)}</div>
                    <div class="card-notes">${this.truncateText(book.notes, 150)}</div>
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
    }
    
    /**
     * 初始化表单
     */
    initForm() {
        // 设置默认日期为今天
        const today = new Date().toISOString().split('T')[0];
        this.bookReadDate.value = today;
        
        // 设置初始评分显示
        this.ratingValue.textContent = this.bookRating.value;
    }
    
    /**
     * 打开添加书籍模态框
     */
    openAddBookModal() {
        this.editingBookId = null;
        this.modalTitle.textContent = '添加书籍';
        this.resetForm();
        this.showModal(this.bookModal);
    }
    
    /**
     * 打开编辑书籍模态框
     * @param {string} bookId - 书籍ID
     */
    openEditBookModal(bookId) {
        const book = this.books.find(b => b.id === bookId);
        if (!book) return;
        
        this.editingBookId = bookId;
        this.modalTitle.textContent = '编辑书籍';
        
        // 填充表单数据
        this.bookTitle.value = book.title;
        this.bookAuthor.value = book.author || '';
        this.bookRating.value = book.rating;
        this.ratingValue.textContent = book.rating;
        this.bookReadDate.value = book.readDate;
        this.bookNotes.value = book.notes;
        this.coverPreview.src = book.cover;
        
        this.showModal(this.bookModal);
    }
    
    /**
     * 打开删除确认模态框
     * @param {string} bookId - 书籍ID
     */
    openDeleteConfirmModal(bookId) {
        this.deletingBookId = bookId;
        this.showModal(this.confirmModal);
    }
    
    /**
     * 关闭书籍模态框
     */
    closeBookModal() {
        this.hideModal(this.bookModal);
        this.resetForm();
    }
    
    /**
     * 关闭确认删除模态框
     */
    closeConfirmModal() {
        this.hideModal(this.confirmModal);
    }
    
    /**
     * 显示模态框
     * @param {HTMLElement} modal - 模态框元素
     */
    showModal(modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // 防止背景滚动
    }
    
    /**
     * 隐藏模态框
     * @param {HTMLElement} modal - 模态框元素
     */
    hideModal(modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto'; // 恢复背景滚动
    }
    
    /**
     * 重置表单
     */
    resetForm() {
        this.bookForm.reset();
        this.initForm();
        this.coverPreview.src = this.placeholderCover;
    }
    
    /**
     * 处理封面上传
     * @param {Event} e - 文件选择事件
     */
    handleCoverUpload(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        // 检查文件类型
        if (!file.type.match('image.*')) {
            alert('请选择图片文件！');
            return;
        }
        
        // 使用FileReader读取文件
        const reader = new FileReader();
        reader.onload = (event) => {
            this.coverPreview.src = event.target.result;
        };
        reader.readAsDataURL(file);
        
        // 清空文件输入
        this.bookCover.value = '';
    }
    
    /**
     * 保存书籍
     */
    saveBook() {
        // 验证表单
        if (!this.bookTitle.value.trim()) {
            alert('请输入书名！');
            this.bookTitle.focus();
            return;
        }
        
        const bookData = {
            title: this.bookTitle.value.trim(),
            author: this.bookAuthor.value.trim(),
            rating: parseFloat(this.bookRating.value),
            readDate: this.bookReadDate.value,
            notes: this.bookNotes.value,
            cover: this.coverPreview.src
        };
        
        try {
            if (this.editingBookId) {
                // 编辑现有书籍
                const index = this.books.findIndex(b => b.id === this.editingBookId);
                if (index !== -1) {
                    this.books[index] = { ...this.books[index], ...bookData };
                }
            } else {
                // 添加新书
                const newBook = {
                    id: `book-${Date.now()}`,
                    ...bookData
                };
                this.books.push(newBook);
            }
            
            // 保存到localStorage
            StorageManager.setItem(StorageManager.KEYS.BOOKS, this.books);
            
            // 关闭模态框
            this.closeBookModal();
            
            // 重新搜索、排序和渲染
            this.searchBooks();
            
            // 显示成功提示
            alert(this.editingBookId ? '书籍更新成功！' : '书籍添加成功！');
        } catch (error) {
            console.error('保存书籍失败:', error);
            alert('保存失败，请重试！');
        }
    }
    
    /**
     * 确认删除书籍
     */
    confirmDelete() {
        if (!this.deletingBookId) return;
        
        try {
            // 从数组中删除书籍
            this.books = this.books.filter(book => book.id !== this.deletingBookId);
            
            // 保存到localStorage
            StorageManager.setItem(StorageManager.KEYS.BOOKS, this.books);
            
            // 关闭模态框
            this.closeConfirmModal();
            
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