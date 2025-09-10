/**
 * 编辑书籍页面功能实现
 * 负责书籍信息的编辑、保存、删除等功能
 */

class BookEditManager {
    constructor() {
        // DOM元素引用
        this.bookId = this.getBookIdFromUrl();
        this.isEditMode = !!this.bookId;
        
        this.editTitle = document.getElementById('editTitle');
        this.bookForm = document.getElementById('bookForm');
        this.bookTitle = document.getElementById('bookTitle');
        this.bookAuthor = document.getElementById('bookAuthor');
        this.bookRating = document.getElementById('bookRating');
        this.ratingValue = document.getElementById('ratingValue');
        this.bookReadDate = document.getElementById('bookReadDate');
        this.bookNotes = document.getElementById('bookNotes');
        this.bookCover = document.getElementById('bookCover');
        this.coverPreview = document.getElementById('coverPreview');
        this.saveBookBtn = document.getElementById('saveBookBtn');
        this.deleteBookBtn = document.getElementById('deleteBookBtn');
        
        // 绑定事件
        this.bindEvents();
        
        // 初始化页面
        this.init();
    }

    /**
     * 初始化页面
     */
    async init() {
        // 加载导航栏和页脚组件
        await ComponentLoader.loadNavbar().catch(err => console.error('加载导航栏失败:', err));
        await ComponentLoader.loadFooter().catch(err => console.error('加载页脚失败:', err));
        
        // 根据是否有bookId决定是编辑模式还是添加模式
        if (this.isEditMode) {
            // 编辑模式
            this.editTitle.textContent = '编辑书籍信息';
            this.loadBookData();
        } else {
            // 添加模式
            this.editTitle.textContent = '添加新书籍';
            this.deleteBookBtn.style.display = 'none'; // 隐藏删除按钮
            this.initForm();
        }
    }

    /**
     * 从URL获取书籍ID
     */
    getBookIdFromUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('id');
    }

    /**
     * 绑定DOM事件
     */
    bindEvents() {
        // 保存按钮点击事件
        this.saveBookBtn.addEventListener('click', () => this.saveBook());
        
        // 删除按钮点击事件
        this.deleteBookBtn.addEventListener('click', () => this.confirmDeleteBook());
        
        // 封面上传事件
        this.coverPreview.parentElement.addEventListener('click', () => {
            this.bookCover.click();
        });
        
        this.bookCover.addEventListener('change', (e) => this.handleCoverUpload(e));
        
        // 评分输入事件
        this.bookRating.addEventListener('input', () => {
            this.ratingValue.textContent = this.bookRating.value;
        });
        
        // 表单提交事件（阻止默认提交）
        this.bookForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveBook();
        });
    }

    /**
     * 初始化表单
     */
    initForm() {
        // 重置表单
        this.bookTitle.value = '';
        this.bookAuthor.value = '';
        this.bookRating.value = '0';
        this.ratingValue.textContent = '0';
        this.bookReadDate.value = '';
        this.bookNotes.value = '';
        
        // 设置封面占位图
        this.coverPreview.src = this.getPlaceholderCover();
    }

    /**
     * 加载书籍数据
     */
    loadBookData() {
        if (!this.bookId) return;
        
        try {
            const books = StorageManager.getItem(StorageManager.KEYS.BOOKS) || [];
            const book = books.find(b => b.id === this.bookId);
            
            if (!book) {
                this.showNoBookMessage();
                return;
            }
            
            // 填充表单数据
            this.bookTitle.value = book.title;
            this.bookAuthor.value = book.author || '';
            this.bookRating.value = book.rating || '0';
            this.ratingValue.textContent = book.rating || '0';
            this.bookReadDate.value = book.readDate || '';
            
            // 处理笔记数据 - 显示最新一条笔记的内容
            if (Array.isArray(book.notes) && book.notes.length > 0) {
                this.bookNotes.value = book.notes[0].content;
            } else if (typeof book.notes === 'string') {
                this.bookNotes.value = book.notes;
            } else {
                this.bookNotes.value = '';
            }
            
            // 设置封面图片
            this.coverPreview.src = book.cover || this.getPlaceholderCover();
        } catch (error) {
            console.error('加载书籍数据失败:', error);
            alert('加载书籍数据失败，请重试！');
        }
    }

    /**
     * 处理封面上传
     */
    handleCoverUpload(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        // 检查文件类型
        if (!file.type.match('image.*')) {
            alert('请选择图片文件！');
            return;
        }
        
        // 读取文件并显示预览
        const reader = new FileReader();
        reader.onload = (event) => {
            this.coverPreview.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }

    /**
     * 保存书籍信息
     */
    saveBook() {
        // 验证表单
        if (!this.bookTitle.value.trim()) {
            alert('请输入书名！');
            this.bookTitle.focus();
            return;
        }
        
        // 检查是否为在读状态
        const isReading = !this.bookReadDate.value;
        
        const bookData = {
            title: this.bookTitle.value.trim(),
            author: this.bookAuthor.value.trim(),
            rating: parseFloat(this.bookRating.value),
            readDate: isReading ? '' : this.bookReadDate.value,
            status: isReading ? '在读' : '已读',
            cover: this.coverPreview.src
        };
        
        try {
            let books = StorageManager.getItem(StorageManager.KEYS.BOOKS) || [];
            
            if (this.isEditMode) {
                // 编辑现有书籍
                const index = books.findIndex(b => b.id === this.bookId);
                if (index !== -1) {
                    // 准备更新的数据
                    const updatedData = { ...books[index], ...bookData };
                    
                    // 处理笔记 - 如果表单中输入了新笔记内容，则添加为新笔记
                    if (this.bookNotes.value.trim()) {
                        const newNote = {
                            id: `note-${Date.now()}`,
                            content: this.bookNotes.value.trim(),
                            date: new Date().toISOString().split('T')[0]
                        };
                        
                        if (Array.isArray(books[index].notes)) {
                            // 保留原有笔记，并添加新笔记到最前面
                            updatedData.notes = [newNote, ...books[index].notes];
                        } else {
                            // 如果原有笔记不是数组，创建新的笔记数组
                            updatedData.notes = [newNote];
                        }
                    } else {
                        // 如果没有输入新笔记，保留原有笔记
                        updatedData.notes = books[index].notes;
                    }
                    
                    books[index] = updatedData;
                }
            } else {
                // 添加新书
                const newBook = {
                    id: `book-${Date.now()}`,
                    ...bookData,
                    notes: this.bookNotes.value.trim() ? [{ 
                        id: `note-${Date.now()}`,
                        content: this.bookNotes.value.trim(),
                        date: new Date().toISOString().split('T')[0] 
                    }] : []
                };
                books.push(newBook);
            }
            
            // 保存到localStorage
            StorageManager.setItem(StorageManager.KEYS.BOOKS, books);
            
            // 显示成功提示并返回书架
            alert(this.isEditMode ? '书籍更新成功！' : '书籍添加成功！');
            this.navigateBackToBooks();
        } catch (error) {
            console.error('保存书籍失败:', error);
            alert('保存失败，请重试！');
        }
    }

    /**
     * 确认删除书籍
     */
    confirmDeleteBook() {
        if (!confirm('确定要删除这本书籍吗？删除后将无法恢复，包括所有相关笔记！')) {
            return;
        }
        
        this.deleteBook();
    }

    /**
     * 删除书籍
     */
    deleteBook() {
        if (!this.bookId) return;
        
        try {
            // 从数组中删除书籍
            let books = StorageManager.getItem(StorageManager.KEYS.BOOKS) || [];
            books = books.filter(book => book.id !== this.bookId);
            
            // 保存到localStorage
            StorageManager.setItem(StorageManager.KEYS.BOOKS, books);
            
            // 显示成功提示并返回书架
            alert('书籍删除成功！');
            this.navigateBackToBooks();
        } catch (error) {
            console.error('删除书籍失败:', error);
            alert('删除失败，请重试！');
        }
    }

    /**
     * 显示未找到书籍的提示
     */
    showNoBookMessage() {
        const editSection = document.querySelector('.edit-book-section');
        editSection.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-circle text-5xl text-gray-300"></i>
                <p>未找到该书籍</p>
                <a href="books.html" class="btn btn-primary mt-4">返回书架</a>
            </div>
        `;
    }

    /**
     * 返回书架页面
     */
    navigateBackToBooks() {
        window.location.href = 'books.html';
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
    new BookEditManager();
});