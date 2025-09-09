/**
 * 相册页面功能实现
 * 负责照片瀑布流展示、无限滚动加载、大图查看、点赞和上传功能
 */

class PhotoGallery {
    constructor() {
        // DOM元素引用
        this.galleryContainer = document.getElementById('galleryContainer');
        this.loadMoreBtn = document.getElementById('loadMoreBtn');
        this.loadMoreContainer = document.getElementById('loadMore');
        this.uploadPhotoBtn = document.getElementById('uploadPhotoBtn');
        this.photoUpload = document.getElementById('photoUpload');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        
        // 照片查看器模态框
        this.photoViewerModal = document.getElementById('photoViewerModal');
        this.modalPhoto = document.getElementById('modalPhoto');
        this.modalPhotoTitle = document.getElementById('modalPhotoTitle');
        this.modalLikeBtn = document.getElementById('modalLikeBtn');
        this.modalLikeCount = document.getElementById('modalLikeCount');
        this.modalDeleteBtn = document.getElementById('modalDeleteBtn');
        this.closeViewer = document.getElementById('closeViewer');
        this.prevPhoto = document.getElementById('prevPhoto');
        this.nextPhoto = document.getElementById('nextPhoto');
        
        // 数据管理
        this.photos = [];
        this.filteredPhotos = [];
        this.currentPage = 0;
        this.photosPerPage = 12;
        this.currentViewIndex = -1;
        this.currentFilter = 'all';
        
        // 占位图配置
        this.placeholderBase = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1vcGFjaXR5PSIwLjUiIHN0cm9rZT0iIzQ5NDk0OSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzQ5NDk0OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+TWFzdGVyPC90ZXh0Pjwvc3ZnPg==';
        
        // 绑定事件
        this.bindEvents();
        
        // 初始化数据
        this.init();
    }
    
    /**
     * 初始化相册
     */
    async init() {
        // 加载导航栏和页脚组件
        await ComponentLoader.loadNavbar().catch(err => console.error('加载导航栏失败:', err));
        await ComponentLoader.loadFooter().catch(err => console.error('加载页脚失败:', err));
        
        // 加载照片数据
        this.loadPhotos();
        
        // 初始渲染照片
        this.renderPhotos();
    }
    
    /**
     * 绑定DOM事件
     */
    bindEvents() {
        // 加载更多按钮点击事件
        this.loadMoreBtn.addEventListener('click', () => this.loadMorePhotos());
        
        // 滚动事件监听（无限滚动）
        window.addEventListener('scroll', () => this.handleScroll());
        
        // 上传照片按钮点击事件
        this.uploadPhotoBtn.addEventListener('click', () => this.photoUpload.click());
        
        // 文件选择变化事件
        this.photoUpload.addEventListener('change', (e) => this.handlePhotoUpload(e));
        
        // 过滤按钮点击事件
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => this.filterPhotos(btn.dataset.filter));
        });
        
        // 照片查看器事件
        this.closeViewer.addEventListener('click', () => this.closePhotoViewer());
        this.prevPhoto.addEventListener('click', () => this.navigatePhoto(-1));
        this.nextPhoto.addEventListener('click', () => this.navigatePhoto(1));
        this.modalLikeBtn.addEventListener('click', () => this.toggleLike());
        this.modalDeleteBtn.addEventListener('click', () => this.deleteCurrentPhoto());
        
        // 点击模态框背景关闭
        this.photoViewerModal.addEventListener('click', (e) => {
            if (e.target === this.photoViewerModal) {
                this.closePhotoViewer();
            }
        });
        
        // 键盘事件
        document.addEventListener('keydown', (e) => {
            if (this.photoViewerModal.classList.contains('show')) {
                if (e.key === 'Escape') {
                    this.closePhotoViewer();
                } else if (e.key === 'ArrowLeft') {
                    this.navigatePhoto(-1);
                } else if (e.key === 'ArrowRight') {
                    this.navigatePhoto(1);
                }
            }
        });
    }
    
    /**
     * 从localStorage加载照片数据
     */
    loadPhotos() {
        try {
            this.photos = StorageManager.getItem(StorageManager.KEYS.PHOTOS, []);
            
            // 如果没有数据，创建一些示例数据
            if (this.photos.length === 0) {
                this.createMockPhotos();
            }
            
            // 默认按时间降序排序
            this.photos.sort((a, b) => new Date(b.date) - new Date(a.date));
            
            // 初始化过滤后的照片
            this.filteredPhotos = [...this.photos];
        } catch (error) {
            console.error('加载照片数据失败:', error);
        }
    }
    
    /**
     * 创建示例照片数据
     */
    createMockPhotos() {
        const categories = ['travel', 'food', 'nature', 'people'];
        const mockPhotos = [];
        
        for (let i = 1; i <= 20; i++) {
            // 随机高度，创建瀑布流效果
            const height = 200 + Math.floor(Math.random() * 300);
            const category = categories[Math.floor(Math.random() * categories.length)];
            
            // 创建带动态高度的占位图
            const placeholder = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAg${height}Ij48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9Ij${height}IiIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1vcGFjaXR5PSIwLjUiIHN0cm9rZT0iIzQ5NDk0OSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzQ5NDk0OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UGhvdG8g${iPC90ZXh0Pjwvc3ZnPg==`;
            
            mockPhotos.push({
                id: `mock-${i}`,
                title: `照片 ${i}`,
                src: placeholder,
                date: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString(),
                category: category,
                likes: Math.floor(Math.random() * 50)
            });
        }
        
        this.photos = mockPhotos;
        StorageManager.setItem(StorageManager.KEYS.PHOTOS, this.photos);
    }
    
    /**
     * 渲染照片到瀑布流
     */
    renderPhotos() {
        const startIndex = this.currentPage * this.photosPerPage;
        const endIndex = startIndex + this.photosPerPage;
        const photosToRender = this.filteredPhotos.slice(startIndex, endIndex);
        
        if (photosToRender.length === 0) {
            this.loadMoreContainer.textContent = '没有更多照片了';
            return;
        }
        
        // 创建照片元素并添加到容器
        photosToRender.forEach((photo, index) => {
            const photoIndex = startIndex + index;
            const photoElement = this.createPhotoElement(photo, photoIndex);
            this.galleryContainer.appendChild(photoElement);
        });
        
        // 更新页面计数
        this.currentPage++;
        
        // 检查是否还有更多照片
        if (endIndex >= this.filteredPhotos.length) {
            this.loadMoreContainer.textContent = '没有更多照片了';
        }
    }
    
    /**
     * 创建单个照片元素
     * @param {Object} photo - 照片数据
     * @param {number} index - 照片索引
     * @returns {HTMLElement} 照片DOM元素
     */
    createPhotoElement(photo, index) {
        const photoItem = document.createElement('div');
        photoItem.className = 'gallery-item';
        photoItem.dataset.category = photo.category;
        
        // 创建照片内容
        photoItem.innerHTML = `
            <div class="photo-wrapper">
                <img src="${photo.src}" alt="${photo.title}" class="gallery-photo">
                <div class="photo-overlay">
                    <h3 class="photo-title">${photo.title}</h3>
                    <div class="photo-meta">
                        <span class="photo-date">${this.formatDate(photo.date)}</span>
                        <span class="photo-category">${this.getCategoryName(photo.category)}</span>
                    </div>
                    <div class="photo-actions">
                        <button class="action-btn like-btn" data-index="${index}">
                            <i class="far fa-heart mr-1"></i>
                            <span>${photo.likes}</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // 添加点击事件
        photoItem.querySelector('.photo-wrapper').addEventListener('click', () => {
            this.openPhotoViewer(index);
        });
        
        // 点赞按钮事件（阻止事件冒泡）
        const likeBtn = photoItem.querySelector('.like-btn');
        likeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleLike(index);
        });
        
        return photoItem;
    }
    
    /**
     * 加载更多照片
     */
    loadMorePhotos() {
        this.renderPhotos();
    }
    
    /**
     * 处理滚动事件（无限滚动）
     */
    handleScroll() {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
        const clientHeight = document.documentElement.clientHeight || window.innerHeight;
        
        // 当滚动到距离底部100px时加载更多
        if (scrollTop + clientHeight >= scrollHeight - 100) {
            this.loadMorePhotos();
        }
    }
    
    /**
     * 根据分类过滤照片
     * @param {string} category - 分类名称
     */
    filterPhotos(category) {
        // 更新过滤状态
        this.currentFilter = category;
        this.currentPage = 0;
        
        // 更新过滤按钮样式
        this.filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === category);
        });
        
        // 过滤照片
        if (category === 'all') {
            this.filteredPhotos = [...this.photos];
        } else {
            this.filteredPhotos = this.photos.filter(photo => photo.category === category);
        }
        
        // 清空并重新渲染照片
        this.galleryContainer.innerHTML = '';
        this.loadMoreContainer.innerHTML = '<button class="btn btn-default" id="loadMoreBtn"><i class="fas fa-spinner mr-2"></i>加载更多</button>';
        
        // 重新绑定加载更多按钮事件
        document.getElementById('loadMoreBtn').addEventListener('click', () => this.loadMorePhotos());
        
        // 渲染过滤后的照片
        this.renderPhotos();
    }
    
    /**
     * 处理照片上传
     * @param {Event} e - 文件选择事件
     */
    handlePhotoUpload(e) {
        const files = e.target.files;
        if (!files || files.length === 0) return;
        
        const uploadPromises = Array.from(files).map((file, index) => {
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const newPhoto = {
                        id: `upload-${Date.now()}-${index}`,
                        title: file.name.split('.').slice(0, -1).join('.'),
                        src: event.target.result,
                        date: new Date().toISOString(),
                        category: 'travel', // 默认分类
                        likes: 0
                    };
                    
                    resolve(newPhoto);
                };
                reader.readAsDataURL(file);
            });
        });
        
        Promise.all(uploadPromises).then(newPhotos => {
            // 添加新照片到数组开头
            this.photos.unshift(...newPhotos);
            
            // 保存到localStorage
            StorageManager.setItem(StorageManager.KEYS.PHOTOS, this.photos);
            
            // 重新过滤和渲染
            this.filterPhotos(this.currentFilter);
            
            // 显示成功提示
            alert(`成功上传了${newPhotos.length}张照片！`);
        }).catch(error => {
            console.error('上传照片失败:', error);
            alert('上传失败，请重试！');
        });
        
        // 清空文件输入
        this.photoUpload.value = '';
    }
    
    /**
     * 打开照片查看器
     * @param {number} index - 照片索引
     */
    openPhotoViewer(index) {
        if (index < 0 || index >= this.filteredPhotos.length) return;
        
        this.currentViewIndex = index;
        const photo = this.filteredPhotos[index];
        
        // 更新模态框内容
        this.modalPhoto.src = photo.src;
        this.modalPhotoTitle.textContent = photo.title;
        this.modalLikeCount.textContent = photo.likes;
        
        // 显示模态框
        this.photoViewerModal.classList.add('show');
        document.body.style.overflow = 'hidden'; // 防止背景滚动
    }
    
    /**
     * 关闭照片查看器
     */
    closePhotoViewer() {
        this.photoViewerModal.classList.remove('show');
        document.body.style.overflow = 'auto'; // 恢复背景滚动
    }
    
    /**
     * 导航到上一张或下一张照片
     * @param {number} direction - 导航方向（-1：上一张，1：下一张）
     */
    navigatePhoto(direction) {
        let newIndex = this.currentViewIndex + direction;
        
        // 循环导航
        if (newIndex < 0) newIndex = this.filteredPhotos.length - 1;
        if (newIndex >= this.filteredPhotos.length) newIndex = 0;
        
        // 打开新照片
        this.openPhotoViewer(newIndex);
    }
    
    /**
     * 切换点赞状态
     * @param {number} index - 照片索引，如果不提供则使用当前查看的照片索引
     */
    toggleLike(index = null) {
        const targetIndex = index !== null ? index : this.currentViewIndex;
        if (targetIndex < 0 || targetIndex >= this.filteredPhotos.length) return;
        
        const photo = this.filteredPhotos[targetIndex];
        
        // 查找原照片数组中的索引
        const originalIndex = this.photos.findIndex(p => p.id === photo.id);
        
        // 更新点赞数
        if (originalIndex !== -1) {
            this.photos[originalIndex].likes++;
            this.filteredPhotos[targetIndex].likes++;
            
            // 保存到localStorage
            StorageManager.setItem(StorageManager.KEYS.PHOTOS, this.photos);
            
            // 更新UI
            if (this.photoViewerModal.classList.contains('show') && index === null) {
                this.modalLikeCount.textContent = this.filteredPhotos[targetIndex].likes;
            }
            
            // 更新瀑布流中的点赞数
            const likeBtns = document.querySelectorAll(`.like-btn[data-index="${targetIndex}"]`);
            likeBtns.forEach(btn => {
                btn.querySelector('span').textContent = this.filteredPhotos[targetIndex].likes;
            });
        }
    }
    
    /**
     * 删除当前查看的照片
     */
    deleteCurrentPhoto() {
        if (this.currentViewIndex < 0 || this.currentViewIndex >= this.filteredPhotos.length) return;
        
        // 确认删除
        if (!confirm('确定要删除这张照片吗？此操作不可恢复。')) {
            return;
        }
        
        const photoToDelete = this.filteredPhotos[this.currentViewIndex];
        
        // 从原照片数组中删除
        this.photos = this.photos.filter(photo => photo.id !== photoToDelete.id);
        
        // 保存到localStorage
        StorageManager.setItem(StorageManager.KEYS.PHOTOS, this.photos);
        
        // 关闭查看器
        this.closePhotoViewer();
        
        // 重新过滤和渲染
        this.filterPhotos(this.currentFilter);
    }
    
    /**
     * 格式化日期
     * @param {string} dateString - 日期字符串
     * @returns {string} 格式化后的日期
     */
    formatDate(dateString) {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }
    
    /**
     * 获取分类的中文名称
     * @param {string} category - 分类英文名称
     * @returns {string} 分类中文名称
     */
    getCategoryName(category) {
        const categoryMap = {
            travel: '旅行',
            food: '美食',
            nature: '自然',
            people: '人物'
        };
        return categoryMap[category] || '其他';
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new PhotoGallery();
});