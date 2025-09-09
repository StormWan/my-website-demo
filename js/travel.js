/**
 * 旅行页面功能实现
 * 负责旅行记录的展示、添加、编辑、删除等功能
 */

class TravelManager {
    constructor() {
        // DOM元素引用
        this.tripsGrid = document.getElementById('tripsGrid');
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.sortSelect = document.getElementById('sortSelect');
        this.addTripBtn = document.getElementById('addTripBtn');
        this.loadMoreBtn = document.getElementById('loadMoreBtn');
        
        // 模态框元素
        this.tripModal = document.getElementById('tripModal');
        this.editTripModal = document.getElementById('editTripModal');
        this.confirmModal = document.getElementById('confirmModal');
        this.modalTitle = document.getElementById('modalTitle');
        this.editModalTitle = document.getElementById('editModalTitle');
        this.tripModalBody = document.getElementById('tripModalBody');
        this.closeModalBtn = document.getElementById('closeModalBtn');
        this.closeEditModalBtn = document.getElementById('closeEditModalBtn');
        this.closeModalFooterBtn = document.getElementById('closeModalFooterBtn');
        this.editTripBtn = document.getElementById('editTripBtn');
        this.deleteTripBtn = document.getElementById('deleteTripBtn');
        this.cancelEditBtn = document.getElementById('cancelEditBtn');
        this.saveTripBtn = document.getElementById('saveTripBtn');
        this.cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
        this.confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
        
        // 表单元素
        this.tripForm = document.getElementById('tripForm');
        this.tripTitle = document.getElementById('tripTitle');
        this.tripLocation = document.getElementById('tripLocation');
        this.tripStartDate = document.getElementById('tripStartDate');
        this.tripEndDate = document.getElementById('tripEndDate');
        this.tripRating = document.getElementById('tripRating');
        this.tripRatingValue = document.getElementById('tripRatingValue');
        this.tripCover = document.getElementById('tripCover');
        this.tripPhotos = document.getElementById('tripPhotos');
        this.addPhotosBtn = document.getElementById('addPhotosBtn');
        this.coverPreview = document.getElementById('coverPreview');
        this.photosPreview = document.getElementById('photosPreview');
        this.tripDescription = document.getElementById('tripDescription');
        this.tripNotes = document.getElementById('tripNotes');
        
        // 数据管理
        this.trips = [];
        this.filteredTrips = [];
        this.currentSort = 'date-desc';
        this.currentSearch = '';
        this.editingTripId = null;
        this.deletingTripId = null;
        this.currentTripId = null; // 当前查看详情的旅行ID
        this.currentPage = 1;
        this.itemsPerPage = 6;
        
        // 占位图配置
        this.placeholderCover = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1vcGFjaXR5PSIwLjUiIHN0cm9rZT0iIzQ5NDk0OSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzQ5NDk0OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VHJhc8K8Qy90ZXh0Pjwvc3ZnPg==';
        this.selectedPhotos = [];
        
        // 绑定事件
        this.bindEvents();
        
        // 初始化
        this.init();
    }
    
    /**
     * 初始化旅行页面
     */
    async init() {
        // 加载导航栏和页脚组件
        await ComponentLoader.loadNavbar().catch(err => console.error('加载导航栏失败:', err));
        await ComponentLoader.loadFooter().catch(err => console.error('加载页脚失败:', err));
        
        // 加载旅行数据
        this.loadTrips();
        
        // 初始化表单
        this.initForm();
    }
    
    /**
     * 绑定DOM事件
     */
    bindEvents() {
        // 搜索功能
        this.searchBtn.addEventListener('click', () => this.searchTrips());
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchTrips();
        });
        
        // 排序功能
        this.sortSelect.addEventListener('change', () => this.sortTrips());
        
        // 添加旅行按钮
        this.addTripBtn.addEventListener('click', () => this.openAddTripModal());
        
        // 加载更多按钮
        this.loadMoreBtn.addEventListener('click', () => this.loadMoreTrips());
        
        // 旅行详情模态框事件
        this.closeModalBtn.addEventListener('click', () => this.closeTripModal());
        this.closeModalFooterBtn.addEventListener('click', () => this.closeTripModal());
        this.editTripBtn.addEventListener('click', () => this.openEditTripModal(this.currentTripId));
        this.deleteTripBtn.addEventListener('click', () => this.openDeleteConfirmModal(this.currentTripId));
        
        // 编辑旅行模态框事件
        this.closeEditModalBtn.addEventListener('click', () => this.closeEditTripModal());
        this.cancelEditBtn.addEventListener('click', () => this.closeEditTripModal());
        this.saveTripBtn.addEventListener('click', () => this.saveTrip());
        
        // 确认删除模态框事件
        this.cancelDeleteBtn.addEventListener('click', () => this.closeConfirmModal());
        this.confirmDeleteBtn.addEventListener('click', () => this.confirmDelete());
        
        // 封面上传事件
        this.coverPreview.parentElement.addEventListener('click', () => {
            this.tripCover.click();
        });
        
        this.tripCover.addEventListener('change', (e) => this.handleCoverUpload(e));
        
        // 照片上传事件
        this.addPhotosBtn.addEventListener('click', () => {
            this.tripPhotos.click();
        });
        
        this.tripPhotos.addEventListener('change', (e) => this.handlePhotosUpload(e));
        
        // 评分输入事件
        this.tripRating.addEventListener('input', () => {
            this.tripRatingValue.textContent = parseFloat(this.tripRating.value).toFixed(1);
        });
        
        // 点击模态框背景关闭
        this.tripModal.addEventListener('click', (e) => {
            if (e.target === this.tripModal) {
                this.closeTripModal();
            }
        });
        
        this.editTripModal.addEventListener('click', (e) => {
            if (e.target === this.editTripModal) {
                this.closeEditTripModal();
            }
        });
        
        this.confirmModal.addEventListener('click', (e) => {
            if (e.target === this.confirmModal) {
                this.closeConfirmModal();
            }
        });
    }
    
    /**
     * 从localStorage加载旅行数据
     */
    loadTrips() {
        try {
            this.trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
            
            // 如果没有数据，创建一些示例数据
            if (this.trips.length === 0) {
                this.createMockTrips();
            }
            
            // 初始化过滤后的旅行
            this.filteredTrips = [...this.trips];
            
            // 排序旅行
            this.sortTrips();
        } catch (error) {
            console.error('加载旅行数据失败:', error);
        }
    }
    
    /**
     * 创建示例旅行数据
     */
    createMockTrips() {
        const mockTrips = [
            {
                id: 'mock-1',
                title: '丽江古城之旅',
                location: '云南省丽江市',
                startDate: '2023-02-15',
                endDate: '2023-02-20',
                rating: 4.8,
                cover: this.placeholderCover,
                photos: [this.placeholderCover, this.placeholderCover, this.placeholderCover],
                description: '丽江古城是一座有着800多年历史的文化名城，世界文化遗产。这里有古色古香的街道、纳西族风情和美丽的自然风光。',
                notes: '1. 丽江古城的夜景很美，尤其是四方街附近\n2. 推荐品尝当地的腊排骨火锅和鸡豆凉粉\n3. 一定要去黑龙潭公园看看雪山倒影\n4. 束河古镇比大研古镇更安静一些'
            },
            {
                id: 'mock-2',
                title: '三亚海滩度假',
                location: '海南省三亚市',
                startDate: '2023-07-05',
                endDate: '2023-07-12',
                rating: 4.6,
                cover: this.placeholderCover,
                photos: [this.placeholderCover, this.placeholderCover, this.placeholderCover],
                description: '三亚被誉为"东方夏威夷"，拥有美丽的海滩、清澈的海水和丰富的热带风情。',
                notes: '1. 蜈支洲岛的海水最清澈，适合潜水\n2. 亚龙湾的沙滩质量最好\n3. 推荐去第一市场买海鲜然后加工\n4. 注意防晒，紫外线很强'
            },
            {
                id: 'mock-3',
                title: '北京胡同游',
                location: '北京市',
                startDate: '2023-04-10',
                endDate: '2023-04-15',
                rating: 4.5,
                cover: this.placeholderCover,
                photos: [this.placeholderCover, this.placeholderCover, this.placeholderCover],
                description: '北京胡同是北京特有的传统民居形式，蕴含着丰富的历史文化底蕴。',
                notes: '1. 南锣鼓巷商业化比较严重，适合购物\n2. 五道营胡同更有文艺气息\n3. 推荐去胡同里的四合院咖啡馆坐坐\n4. 可以租辆自行车在胡同里穿梭'
            },
            {
                id: 'mock-4',
                title: '张家界天门山',
                location: '湖南省张家界市',
                startDate: '2023-09-20',
                endDate: '2023-09-25',
                rating: 4.9,
                cover: this.placeholderCover,
                photos: [this.placeholderCover, this.placeholderCover, this.placeholderCover],
                description: '张家界天门山以其奇特的石英砂岩峰林地貌和壮观的天门洞而闻名于世。',
                notes: '1. 建议早上去，避开人流高峰\n2. 索道体验很震撼，可以俯瞰整个景区\n3. 玻璃栈道值得一去，但恐高的人慎入\n4. 山上温差大，记得带件外套'
            },
            {
                id: 'mock-5',
                title: '杭州西湖一日游',
                location: '浙江省杭州市',
                startDate: '2023-03-12',
                endDate: '2023-03-12',
                rating: 4.7,
                cover: this.placeholderCover,
                photos: [this.placeholderCover, this.placeholderCover, this.placeholderCover],
                description: '杭州西湖是中国著名的风景名胜区，有"人间天堂"的美誉。',
                notes: '1. 西湖十景各有特色，建议租辆自行车环湖游览\n2. 断桥残雪是西湖最著名的景点之一\n3. 西湖醋鱼是当地的特色美食\n4. 雷峰塔可以俯瞰整个西湖的美景'
            },
            {
                id: 'mock-6',
                title: '成都熊猫基地',
                location: '四川省成都市',
                startDate: '2023-05-01',
                endDate: '2023-05-01',
                rating: 4.4,
                cover: this.placeholderCover,
                photos: [this.placeholderCover, this.placeholderCover, this.placeholderCover],
                description: '成都大熊猫繁育研究基地是世界著名的大熊猫保护机构，在这里可以近距离观赏可爱的大熊猫。',
                notes: '1. 早上8点左右是熊猫最活跃的时候\n2. 建议从南门进入，可以看到更多的熊猫\n3. 基地内有观光车，但步行更自由\n4. 熊猫塔可以俯瞰整个基地的全景'
            }
        ];
        
        this.trips = mockTrips;
        StorageManager.setItem(StorageManager.KEYS.TRIPS, this.trips);
    }
    
    /**
     * 初始化表单
     */
    initForm() {
        // 设置默认日期
        const today = new Date().toISOString().split('T')[0];
        this.tripStartDate.value = today;
        this.tripEndDate.value = today;
        
        // 设置初始评分显示
        this.tripRatingValue.textContent = parseFloat(this.tripRating.value).toFixed(1);
    }
    
    /**
     * 搜索旅行
     */
    searchTrips() {
        const searchTerm = this.searchInput.value.trim().toLowerCase();
        this.currentSearch = searchTerm;
        
        if (!searchTerm) {
            this.filteredTrips = [...this.trips];
        } else {
            this.filteredTrips = this.trips.filter(trip => 
                trip.title.toLowerCase().includes(searchTerm) ||
                trip.location.toLowerCase().includes(searchTerm) ||
                trip.description.toLowerCase().includes(searchTerm) ||
                trip.notes.toLowerCase().includes(searchTerm)
            );
        }
        
        // 重置页码
        this.currentPage = 1;
        
        // 重新排序和渲染
        this.sortTrips();
    }
    
    /**
     * 排序旅行
     */
    sortTrips() {
        this.currentSort = this.sortSelect.value;
        
        switch (this.currentSort) {
            case 'date-desc':
                this.filteredTrips.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
                break;
            case 'date-asc':
                this.filteredTrips.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
                break;
            case 'rating-desc':
                this.filteredTrips.sort((a, b) => b.rating - a.rating);
                break;
        }
        
        // 渲染旅行
        this.renderTrips();
    }
    
    /**
     * 渲染旅行列表
     */
    renderTrips() {
        // 清空旅行网格
        if (this.currentPage === 1) {
            this.tripsGrid.innerHTML = '';
        }
        
        // 计算当前页要显示的旅行
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const currentTrips = this.filteredTrips.slice(startIndex, endIndex);
        
        // 渲染旅行卡片
        currentTrips.forEach(trip => {
            const tripCard = document.createElement('div');
            tripCard.className = 'trip-card';
            
            // 计算旅行天数
            const startDate = new Date(trip.startDate);
            const endDate = new Date(trip.endDate);
            const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
            
            tripCard.innerHTML = `
                <div class="trip-card-cover">
                    <img src="${trip.cover}" alt="${trip.title}">
                    <div class="trip-card-overlay">
                        <div class="trip-duration">
                            <i class="far fa-calendar-alt"></i>
                            ${days}天
                        </div>
                        <div class="trip-rating">
                            <i class="fas fa-star text-warning"></i>
                            ${trip.rating}
                        </div>
                    </div>
                </div>
                <div class="trip-card-content">
                    <h3 class="trip-card-title">${trip.title}</h3>
                    <div class="trip-card-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${trip.location}
                    </div>
                    <div class="trip-card-date">
                        <i class="far fa-calendar"></i>
                        ${this.formatDate(trip.startDate)} - ${this.formatDate(trip.endDate)}
                    </div>
                    <p class="trip-card-description">${this.truncateText(trip.description, 100)}</p>
                    <button class="btn btn-primary view-trip-btn" data-id="${trip.id}">
                        查看详情
                    </button>
                </div>
            `;
            
            this.tripsGrid.appendChild(tripCard);
            
            // 绑定查看详情按钮事件
            tripCard.querySelector('.view-trip-btn').addEventListener('click', () => {
                this.viewTripDetails(trip.id);
            });
        });
        
        // 更新加载更多按钮状态
        this.updateLoadMoreButton();
        
        // 如果没有旅行，显示空状态
        if (this.filteredTrips.length === 0) {
            this.tripsGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-map-marked-alt text-5xl text-gray-300"></i>
                    <p>暂无旅行记录</p>
                    <button id="emptyAddTripBtn" class="btn btn-primary mt-4">添加第一次旅行</button>
                </div>
            `;
            
            // 隐藏加载更多按钮
            this.loadMoreBtn.parentElement.classList.add('hidden');
            
            // 绑定空状态下的添加按钮事件
            document.getElementById('emptyAddTripBtn').addEventListener('click', () => this.openAddTripModal());
        }
    }
    
    /**
     * 更新加载更多按钮状态
     */
    updateLoadMoreButton() {
        if (this.filteredTrips.length <= this.currentPage * this.itemsPerPage) {
            this.loadMoreBtn.parentElement.classList.add('hidden');
        } else {
            this.loadMoreBtn.parentElement.classList.remove('hidden');
        }
    }
    
    /**
     * 加载更多旅行
     */
    loadMoreTrips() {
        this.currentPage++;
        this.renderTrips();
        
        // 滚动到加载更多按钮位置
        this.loadMoreBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    /**
     * 查看旅行详情
     * @param {string} tripId - 旅行ID
     */
    viewTripDetails(tripId) {
        const trip = this.trips.find(t => t.id === tripId);
        if (!trip) return;
        
        this.currentTripId = tripId;
        this.modalTitle.textContent = trip.title;
        
        // 计算旅行天数
        const startDate = new Date(trip.startDate);
        const endDate = new Date(trip.endDate);
        const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
        
        // 格式化笔记为HTML
        const formattedNotes = trip.notes ? trip.notes.replace(/\n/g, '<br>') : '';
        
        // 生成相册HTML
        let photosHtml = '';
        if (trip.photos && trip.photos.length > 0) {
            photosHtml = `
                <div class="trip-photos">
                    <h4 class="section-subtitle">旅行相册</h4>
                    <div class="photos-grid">
                        ${trip.photos.map(photo => `
                            <div class="photo-item">
                                <img src="${photo}" alt="旅行照片">
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        
        // 填充模态框内容
        this.tripModalBody.innerHTML = `
            <div class="trip-details">
                <!-- 旅行封面 -->
                <div class="trip-details-cover">
                    <img src="${trip.cover}" alt="${trip.title}">
                </div>
                
                <!-- 旅行基本信息 -->
                <div class="trip-details-info">
                    <h3 class="trip-details-title">${trip.title}</h3>
                    <div class="trip-details-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${trip.location}
                    </div>
                    <div class="trip-details-date">
                        <i class="far fa-calendar"></i>
                        ${this.formatDate(trip.startDate)} - ${this.formatDate(trip.endDate)} (${days}天)
                    </div>
                    <div class="trip-details-rating">
                        ${this.renderRatingStars(trip.rating)}
                        <span class="rating-value">${trip.rating}</span>
                    </div>
                </div>
                
                <!-- 旅行描述 -->
                <div class="trip-details-description">
                    <h4 class="section-subtitle">旅行描述</h4>
                    <p>${trip.description}</p>
                </div>
                
                <!-- 旅行相册 -->
                ${photosHtml}
                
                <!-- 旅行笔记 -->
                <div class="trip-details-notes">
                    <h4 class="section-subtitle">旅行笔记</h4>
                    <div class="notes-content">${formattedNotes}</div>
                </div>
            </div>
        `;
        
        this.showModal(this.tripModal);
    }
    
    /**
     * 打开添加旅行模态框
     */
    openAddTripModal() {
        this.editingTripId = null;
        this.editModalTitle.textContent = '添加旅行';
        this.resetForm();
        this.showModal(this.editTripModal);
    }
    
    /**
     * 打开编辑旅行模态框
     * @param {string} tripId - 旅行ID
     */
    openEditTripModal(tripId) {
        const trip = this.trips.find(t => t.id === tripId);
        if (!trip) return;
        
        this.editingTripId = tripId;
        this.editModalTitle.textContent = '编辑旅行';
        
        // 填充表单数据
        this.tripTitle.value = trip.title;
        this.tripLocation.value = trip.location;
        this.tripStartDate.value = trip.startDate;
        this.tripEndDate.value = trip.endDate;
        this.tripRating.value = trip.rating;
        this.tripRatingValue.textContent = parseFloat(trip.rating).toFixed(1);
        this.coverPreview.src = trip.cover;
        this.tripDescription.value = trip.description;
        this.tripNotes.value = trip.notes;
        
        // 保存当前选择的照片
        this.selectedPhotos = trip.photos || [];
        
        // 渲染照片预览
        this.renderPhotosPreview();
        
        this.showModal(this.editTripModal);
    }
    
    /**
     * 打开删除确认模态框
     * @param {string} tripId - 旅行ID
     */
    openDeleteConfirmModal(tripId) {
        this.deletingTripId = tripId;
        this.showModal(this.confirmModal);
        
        // 如果当前在详情模态框，关闭它
        this.closeTripModal();
    }
    
    /**
     * 关闭旅行详情模态框
     */
    closeTripModal() {
        this.hideModal(this.tripModal);
    }
    
    /**
     * 关闭编辑旅行模态框
     */
    closeEditTripModal() {
        this.hideModal(this.editTripModal);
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
        this.tripForm.reset();
        this.initForm();
        this.coverPreview.src = this.placeholderCover;
        this.selectedPhotos = [];
        this.renderPhotosPreview();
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
        this.tripCover.value = '';
    }
    
    /**
     * 处理照片上传
     * @param {Event} e - 文件选择事件
     */
    handlePhotosUpload(e) {
        const files = e.target.files;
        if (!files || files.length === 0) return;
        
        // 限制最多上传9张照片
        const maxPhotos = 9;
        const remainingSlots = maxPhotos - this.selectedPhotos.length;
        const filesToAdd = Array.from(files).slice(0, remainingSlots);
        
        if (filesToAdd.length < files.length) {
            alert(`最多只能上传${maxPhotos}张照片`);
        }
        
        // 读取并添加照片
        filesToAdd.forEach(file => {
            // 检查文件类型
            if (!file.type.match('image.*')) {
                alert(`${file.name}不是图片文件！`);
                return;
            }
            
            // 使用FileReader读取文件
            const reader = new FileReader();
            reader.onload = (event) => {
                this.selectedPhotos.push(event.target.result);
                this.renderPhotosPreview();
            };
            reader.readAsDataURL(file);
        });
        
        // 清空文件输入
        this.tripPhotos.value = '';
    }
    
    /**
     * 渲染照片预览
     */
    renderPhotosPreview() {
        this.photosPreview.innerHTML = '';
        
        this.selectedPhotos.forEach((photo, index) => {
            const photoItem = document.createElement('div');
            photoItem.className = 'photo-preview-item';
            
            photoItem.innerHTML = `
                <img src="${photo}" alt="旅行照片预览">
                <button class="delete-photo-btn" data-index="${index}">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            this.photosPreview.appendChild(photoItem);
            
            // 绑定删除照片按钮事件
            photoItem.querySelector('.delete-photo-btn').addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.dataset.index);
                this.selectedPhotos.splice(index, 1);
                this.renderPhotosPreview();
            });
        });
        
        // 如果已经上传了9张照片，隐藏添加按钮
        if (this.selectedPhotos.length >= 9) {
            this.addPhotosBtn.classList.add('hidden');
        } else {
            this.addPhotosBtn.classList.remove('hidden');
        }
    }
    
    /**
     * 保存旅行
     */
    saveTrip() {
        // 验证表单
        if (!this.tripTitle.value.trim()) {
            alert('请输入旅行标题！');
            this.tripTitle.focus();
            return;
        }
        
        if (!this.tripLocation.value.trim()) {
            alert('请输入旅行地点！');
            this.tripLocation.focus();
            return;
        }
        
        if (!this.tripStartDate.value) {
            alert('请选择开始日期！');
            this.tripStartDate.focus();
            return;
        }
        
        if (!this.tripEndDate.value) {
            alert('请选择结束日期！');
            this.tripEndDate.focus();
            return;
        }
        
        // 验证日期顺序
        if (new Date(this.tripStartDate.value) > new Date(this.tripEndDate.value)) {
            alert('开始日期不能晚于结束日期！');
            this.tripEndDate.focus();
            return;
        }
        
        const tripData = {
            title: this.tripTitle.value.trim(),
            location: this.tripLocation.value.trim(),
            startDate: this.tripStartDate.value,
            endDate: this.tripEndDate.value,
            rating: parseFloat(this.tripRating.value),
            cover: this.coverPreview.src,
            photos: this.selectedPhotos,
            description: this.tripDescription.value,
            notes: this.tripNotes.value
        };
        
        try {
            if (this.editingTripId) {
                // 编辑现有旅行
                const index = this.trips.findIndex(t => t.id === this.editingTripId);
                if (index !== -1) {
                    this.trips[index] = { ...this.trips[index], ...tripData };
                }
            } else {
                // 添加新旅行
                const newTrip = {
                    id: `trip-${Date.now()}`,
                    ...tripData
                };
                this.trips.push(newTrip);
            }
            
            // 保存到localStorage
            StorageManager.setItem(StorageManager.KEYS.TRIPS, this.trips);
            
            // 关闭模态框
            this.closeEditTripModal();
            
            // 重新搜索、排序和渲染
            this.searchTrips();
            
            // 显示成功提示
            alert(this.editingTripId ? '旅行记录更新成功！' : '旅行记录添加成功！');
        } catch (error) {
            console.error('保存旅行记录失败:', error);
            alert('保存失败，请重试！');
        }
    }
    
    /**
     * 确认删除旅行
     */
    confirmDelete() {
        if (!this.deletingTripId) return;
        
        try {
            // 从数组中删除旅行
            this.trips = this.trips.filter(trip => trip.id !== this.deletingTripId);
            
            // 保存到localStorage
            StorageManager.setItem(StorageManager.KEYS.TRIPS, this.trips);
            
            // 关闭模态框
            this.closeConfirmModal();
            
            // 重新搜索、排序和渲染
            this.searchTrips();
            
            // 显示成功提示
            alert('旅行记录删除成功！');
        } catch (error) {
            console.error('删除旅行记录失败:', error);
            alert('删除失败，请重试！');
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
    new TravelManager();
});