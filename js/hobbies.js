/**
 * 兴趣爱好管理模块
 * 提供兴趣爱好数据的增删改查、展示和交互功能
 */
class HobbyManager {
    constructor() {
        // 初始化变量
        this.hobbies = [];
        this.filteredHobbies = [];
        this.currentCategory = 'all';
        this.itemsPerPage = 6;
        this.currentPage = 1;
        
        // DOM 元素引用
        this.$hobbiesList = document.querySelector('.hobbies-list');
        this.$categoryBtns = document.querySelectorAll('.category-btn');
        this.$addHobbyBtn = document.querySelector('#add-hobby-btn');
        this.$hobbyModal = document.querySelector('#hobby-modal');
        this.$hobbyDetailModal = document.querySelector('#hobby-detail-modal');
        this.$deleteConfirmModal = document.querySelector('#delete-confirm-modal');
        this.$closeModal = document.querySelector('.close-modal');
        this.$closeDetailModal = document.querySelector('.close-detail-modal');
        this.$closeConfirmModal = document.querySelector('.close-confirm-modal');
        this.$modalTitle = document.querySelector('.modal-title');
        this.$saveHobbyBtn = document.querySelector('#save-hobby-btn');
        this.$cancelHobbyBtn = document.querySelector('#cancel-hobby-btn');
        this.$editDetailHobbyBtn = document.querySelector('#edit-detail-hobby-btn');
        this.$deleteDetailHobbyBtn = document.querySelector('#delete-detail-hobby-btn');
        this.$closeDetailModalBtn = document.querySelector('#close-detail-modal-btn');
        this.$cancelDeleteBtn = document.querySelector('#cancel-delete-btn');
        this.$confirmDeleteBtn = document.querySelector('#confirm-delete-btn');
        this.$loadMoreBtn = document.querySelector('#load-more-btn');
        
        // 表单字段
        this.$hobbyForm = document.querySelector('#hobby-form');
        this.$hobbyName = document.querySelector('#hobby-name');
        this.$hobbyCategory = document.querySelector('#hobby-category');
        this.$hobbyDescription = document.querySelector('#hobby-description');
        this.$hobbyStartDate = document.querySelector('#hobby-start-date');
        this.$hobbyStatus = document.querySelector('#hobby-status');
        this.$hobbySkillLevel = document.querySelector('#hobby-skill-level');
        this.$hobbyIconOptions = document.querySelectorAll('.icon-option');
        this.$hobbyIconValue = document.querySelector('#hobby-icon-value');
        this.$hobbyImage = document.querySelector('#hobby-image');
        this.$hobbyImagePreview = document.querySelector('#hobby-image-preview');
        
        // 统计元素
        this.$totalHobbies = document.querySelector('#total-hobbies');
        this.$activeHobbies = document.querySelector('#active-hobbies');
        this.$achievements = document.querySelector('#achievements');
        this.$totalHours = document.querySelector('#total-hours');
        
        // 数据存储键名
        this.storageKey = 'my-website-hobbies';
    }

    /**
     * 初始化兴趣爱好管理模块
     */
    init() {
        // 加载兴趣爱好数据
        this.loadHobbies();
        
        // 绑定事件
        this.bindEvents();
        
        // 渲染兴趣爱好列表
        this.renderHobbies();
        
        // 更新统计数据
        this.updateStats();
    }

    /**
     * 加载兴趣爱好数据
     */
    loadHobbies() {
        try {
            const storedHobbies = localStorage.getItem(this.storageKey);
            this.hobbies = storedHobbies ? JSON.parse(storedHobbies) : this.getMockData();
            this.filteredHobbies = [...this.hobbies];
        } catch (error) {
            console.error('加载兴趣爱好数据失败:', error);
            this.hobbies = this.getMockData();
            this.filteredHobbies = [...this.hobbies];
        }
    }

    /**
     * 获取模拟数据
     * @returns {Array} 兴趣爱好模拟数据
     */
    getMockData() {
        return [
            {
                id: '1',
                name: '跑步健身',
                category: 'sports',
                categoryName: '运动健身',
                description: '每周进行3-4次跑步训练，主要是晨跑和夜跑，距离在5-10公里不等。通过跑步保持身体健康，提高心肺功能。',
                startDate: '2022-01-15',
                status: 'active',
                statusName: '活跃中',
                skillLevel: 4,
                icon: 'fas fa-running',
                image: 'https://picsum.photos/id/175/800/400',
                hoursSpent: 120,
                achievements: 5
            },
            {
                id: '2',
                name: '摄影创作',
                category: 'arts',
                categoryName: '艺术创作',
                description: '喜欢用相机记录生活中的美好瞬间，尤其擅长风景摄影和人像摄影。使用的设备是索尼A7M3，镜头主要是24-70mm F2.8和70-200mm F4。',
                startDate: '2021-06-10',
                status: 'active',
                statusName: '活跃中',
                skillLevel: 3,
                icon: 'fas fa-camera',
                image: 'https://picsum.photos/id/10/800/400',
                hoursSpent: 180,
                achievements: 8
            },
            {
                id: '3',
                name: '前端开发',
                category: 'tech',
                categoryName: '科技数码',
                description: '学习和实践前端开发技术，包括HTML、CSS、JavaScript、React等。参与过多个个人项目和开源项目的开发，不断提升自己的技术水平。',
                startDate: '2020-09-01',
                status: 'active',
                statusName: '活跃中',
                skillLevel: 4,
                icon: 'fas fa-code',
                image: 'https://picsum.photos/id/0/800/400',
                hoursSpent: 500,
                achievements: 12
            },
            {
                id: '4',
                name: '阅读',
                category: 'reading',
                categoryName: '阅读学习',
                description: '广泛阅读各类书籍，包括文学、历史、科学、技术等。平均每月阅读2-3本书，喜欢做读书笔记和分享阅读心得。',
                startDate: '2019-03-15',
                status: 'active',
                statusName: '活跃中',
                skillLevel: 5,
                icon: 'fas fa-book',
                image: 'https://picsum.photos/id/24/800/400',
                hoursSpent: 450,
                achievements: 6
            },
            {
                id: '5',
                name: '烹饪',
                category: 'other',
                categoryName: '其他爱好',
                description: '喜欢尝试制作各种美食，尤其是家常菜和烘焙。擅长川菜和粤菜，会做各种甜点和面包。',
                startDate: '2022-03-01',
                status: 'paused',
                statusName: '已暂停',
                skillLevel: 3,
                icon: 'fas fa-utensils',
                image: 'https://picsum.photos/id/315/800/400',
                hoursSpent: 90,
                achievements: 3
            },
            {
                id: '6',
                name: '音乐欣赏',
                category: 'arts',
                categoryName: '艺术创作',
                description: '喜欢聆听各种类型的音乐，包括古典音乐、流行音乐、摇滚乐等。收藏了大量的CD和黑胶唱片，偶尔也会学习一些音乐理论知识。',
                startDate: '2018-05-20',
                status: 'active',
                statusName: '活跃中',
                skillLevel: 4,
                icon: 'fas fa-music',
                image: 'https://picsum.photos/id/145/800/400',
                hoursSpent: 300,
                achievements: 2
            }
        ];
    }

    /**
     * 保存兴趣爱好数据到本地存储
     */
    saveHobbies() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.hobbies));
        } catch (error) {
            console.error('保存兴趣爱好数据失败:', error);
        }
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // 分类按钮点击事件
        this.$categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                this.filterHobbies(category);
            });
        });
        
        // 添加兴趣爱好按钮点击事件
        this.$addHobbyBtn.addEventListener('click', () => {
            this.openAddHobbyModal();
        });
        
        // 关闭模态框事件
        this.$closeModal.addEventListener('click', () => {
            this.closeHobbyModal();
        });
        
        this.$closeDetailModal.addEventListener('click', () => {
            this.closeHobbyDetailModal();
        });
        
        this.$closeConfirmModal.addEventListener('click', () => {
            this.closeDeleteConfirmModal();
        });
        
        // 取消按钮点击事件
        this.$cancelHobbyBtn.addEventListener('click', () => {
            this.closeHobbyModal();
        });
        
        this.$closeDetailModalBtn.addEventListener('click', () => {
            this.closeHobbyDetailModal();
        });
        
        this.$cancelDeleteBtn.addEventListener('click', () => {
            this.closeDeleteConfirmModal();
        });
        
        // 保存按钮点击事件
        this.$saveHobbyBtn.addEventListener('click', () => {
            this.saveHobby();
        });
        
        // 编辑按钮点击事件
        this.$editDetailHobbyBtn.addEventListener('click', () => {
            const hobbyId = this.$hobbyDetailModal.dataset.hobbyId;
            this.closeHobbyDetailModal();
            this.openEditHobbyModal(hobbyId);
        });
        
        // 删除按钮点击事件
        this.$deleteDetailHobbyBtn.addEventListener('click', () => {
            const hobbyId = this.$hobbyDetailModal.dataset.hobbyId;
            this.closeHobbyDetailModal();
            this.openDeleteConfirmModal(hobbyId);
        });
        
        // 确认删除按钮点击事件
        this.$confirmDeleteBtn.addEventListener('click', () => {
            this.confirmDeleteHobby();
        });
        
        // 加载更多按钮点击事件
        this.$loadMoreBtn.addEventListener('click', () => {
            this.loadMoreHobbies();
        });
        
        // 图标选择事件
        this.$hobbyIconOptions.forEach(option => {
            option.addEventListener('click', () => {
                // 移除所有选中状态
                this.$hobbyIconOptions.forEach(opt => opt.classList.remove('active'));
                // 添加当前选中状态
                option.classList.add('active');
                // 更新隐藏字段值
                this.$hobbyIconValue.value = option.dataset.icon;
            });
        });
        
        // 图片上传预览
        this.$hobbyImage.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    this.$hobbyImagePreview.src = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
        
        // 点击模态框外部关闭模态框
        window.addEventListener('click', (e) => {
            if (e.target === this.$hobbyModal) {
                this.closeHobbyModal();
            }
            if (e.target === this.$hobbyDetailModal) {
                this.closeHobbyDetailModal();
            }
            if (e.target === this.$deleteConfirmModal) {
                this.closeDeleteConfirmModal();
            }
        });
        
        // 键盘事件
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeHobbyModal();
                this.closeHobbyDetailModal();
                this.closeDeleteConfirmModal();
            }
        });
    }

    /**
     * 筛选兴趣爱好
     * @param {string} category 分类名称
     */
    filterHobbies(category) {
        this.currentCategory = category;
        this.currentPage = 1;
        
        // 更新分类按钮状态
        this.$categoryBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });
        
        // 筛选兴趣爱好
        if (category === 'all') {
            this.filteredHobbies = [...this.hobbies];
        } else {
            this.filteredHobbies = this.hobbies.filter(hobby => hobby.category === category);
        }
        
        // 重新渲染
        this.renderHobbies();
    }

    /**
     * 渲染兴趣爱好列表
     */
    renderHobbies() {
        // 清空列表
        this.$hobbiesList.innerHTML = '';
        
        // 分页
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const hobbiesToRender = this.filteredHobbies.slice(startIndex, endIndex);
        
        // 渲染兴趣爱好卡片
        if (hobbiesToRender.length > 0) {
            hobbiesToRender.forEach(hobby => {
                const hobbyCard = this.createHobbyCard(hobby);
                this.$hobbiesList.appendChild(hobbyCard);
            });
        } else {
            // 显示空状态
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.innerHTML = `
                <div class="empty-icon"><i class="fas fa-heart"></i></div>
                <div class="empty-text">
                    <h3>暂无兴趣爱好</h3>
                    <p>点击上方按钮添加第一个兴趣爱好</p>
                </div>
            `;
            this.$hobbiesList.appendChild(emptyState);
        }
        
        // 更新加载更多按钮状态
        if (endIndex >= this.filteredHobbies.length) {
            this.$loadMoreBtn.style.display = 'none';
        } else {
            this.$loadMoreBtn.style.display = 'inline-flex';
        }
    }

    /**
     * 创建兴趣爱好卡片
     * @param {Object} hobby 兴趣爱好数据
     * @returns {HTMLElement} 兴趣爱好卡片元素
     */
    createHobbyCard(hobby) {
        const card = document.createElement('div');
        card.className = 'hobby-card';
        card.dataset.hobbyId = hobby.id;
        
        // 创建技能星级
        const skillStars = [];
        for (let i = 1; i <= 5; i++) {
            skillStars.push(`<i class="skill-star ${i <= hobby.skillLevel ? 'active' : ''} fas fa-star"></i>`);
        }
        
        card.innerHTML = `
            <div class="hobby-image-container">
                <img src="${hobby.image}" alt="${hobby.name}" class="hobby-image">
                <span class="hobby-category-badge">${hobby.categoryName}</span>
                <span class="hobby-status-badge ${hobby.status}">${hobby.statusName}</span>
            </div>
            <div class="hobby-content">
                <div class="hobby-header">
                    <div class="hobby-icon">
                        <i class="${hobby.icon}"></i>
                    </div>
                    <div>
                        <h3 class="hobby-title">${hobby.name}</h3>
                        <div class="hobby-meta">
                            <span><i class="fas fa-calendar-alt"></i> ${hobby.startDate}</span>
                            <span class="skill-level">${skillStars.join('')}</span>
                        </div>
                    </div>
                </div>
                <p class="hobby-description">${hobby.description}</p>
                <div class="hobby-stats">
                    <div class="hobby-stat">
                        <div class="hobby-stat-number">${hobby.hoursSpent}</div>
                        <div class="hobby-stat-label">小时</div>
                    </div>
                    <div class="hobby-stat">
                        <div class="hobby-stat-number">${hobby.achievements}</div>
                        <div class="hobby-stat-label">成就</div>
                    </div>
                </div>
            </div>
        `;
        
        // 添加点击事件
        card.addEventListener('click', () => {
            this.openHobbyDetailModal(hobby.id);
        });
        
        return card;
    }

    /**
     * 加载更多兴趣爱好
     */
    loadMoreHobbies() {
        this.currentPage++;
        this.renderHobbies();
    }

    /**
     * 更新统计数据
     */
    updateStats() {
        // 计算统计数据
        const totalHobbies = this.hobbies.length;
        const activeHobbies = this.hobbies.filter(hobby => hobby.status === 'active').length;
        const achievements = this.hobbies.reduce((sum, hobby) => sum + (hobby.achievements || 0), 0);
        const totalHours = this.hobbies.reduce((sum, hobby) => sum + (hobby.hoursSpent || 0), 0);
        
        // 更新DOM
        if (this.$totalHobbies) this.$totalHobbies.textContent = totalHobbies;
        if (this.$activeHobbies) this.$activeHobbies.textContent = activeHobbies;
        if (this.$achievements) this.$achievements.textContent = achievements;
        if (this.$totalHours) this.$totalHours.textContent = totalHours;
    }

    /**
     * 打开添加兴趣爱好模态框
     */
    openAddHobbyModal() {
        this.$modalTitle.textContent = '添加兴趣爱好';
        this.$hobbyForm.reset();
        
        // 设置默认值
        const today = new Date().toISOString().split('T')[0];
        this.$hobbyStartDate.value = today;
        this.$hobbyImagePreview.src = 'https://picsum.photos/400/200';
        
        // 清除表单中的兴趣爱好ID
        this.$hobbyForm.dataset.hobbyId = '';
        
        // 重置图标选择
        this.$hobbyIconOptions.forEach(option => option.classList.remove('active'));
        const defaultIcon = this.$hobbyIconOptions[0];
        defaultIcon.classList.add('active');
        this.$hobbyIconValue.value = defaultIcon.dataset.icon;
        
        // 显示模态框
        this.$hobbyModal.classList.add('show');
    }

    /**
     * 打开编辑兴趣爱好模态框
     * @param {string} hobbyId 兴趣爱好ID
     */
    openEditHobbyModal(hobbyId) {
        const hobby = this.hobbies.find(h => h.id === hobbyId);
        if (!hobby) return;
        
        this.$modalTitle.textContent = '编辑兴趣爱好';
        
        // 填充表单数据
        this.$hobbyName.value = hobby.name;
        this.$hobbyCategory.value = hobby.category;
        this.$hobbyDescription.value = hobby.description;
        this.$hobbyStartDate.value = hobby.startDate;
        this.$hobbyStatus.value = hobby.status;
        this.$hobbySkillLevel.value = hobby.skillLevel;
        this.$hobbyImagePreview.src = hobby.image;
        
        // 更新图标选择
        this.$hobbyIconOptions.forEach(option => {
            option.classList.toggle('active', option.dataset.icon === hobby.icon);
        });
        this.$hobbyIconValue.value = hobby.icon;
        
        // 保存兴趣爱好ID到表单
        this.$hobbyForm.dataset.hobbyId = hobbyId;
        
        // 显示模态框
        this.$hobbyModal.classList.add('show');
    }

    /**
     * 关闭兴趣爱好模态框
     */
    closeHobbyModal() {
        this.$hobbyModal.classList.remove('show');
    }

    /**
     * 打开兴趣爱好详情模态框
     * @param {string} hobbyId 兴趣爱好ID
     */
    openHobbyDetailModal(hobbyId) {
        const hobby = this.hobbies.find(h => h.id === hobbyId);
        if (!hobby) return;
        
        // 保存兴趣爱好ID到模态框
        this.$hobbyDetailModal.dataset.hobbyId = hobbyId;
        
        // 创建技能星级
        const skillStars = [];
        for (let i = 1; i <= 5; i++) {
            skillStars.push(`<i class="skill-star ${i <= hobby.skillLevel ? 'active' : ''} fas fa-star"></i>`);
        }
        
        // 渲染详情内容
        const detailContent = document.querySelector('.hobby-detail-content');
        detailContent.innerHTML = `
            <div class="hobby-detail-header">
                <img src="${hobby.image}" alt="${hobby.name}" class="hobby-detail-image">
                <h2 class="hobby-detail-title">${hobby.name}</h2>
                <div class="hobby-detail-meta">
                    <span><i class="fas fa-tags"></i> ${hobby.categoryName}</span>
                    <span><i class="fas fa-calendar-alt"></i> ${hobby.startDate}</span>
                    <span><i class="fas fa-heartbeat"></i> ${hobby.statusName}</span>
                </div>
                <div class="skill-level" style="justify-content: center; margin-bottom: var(--spacing-md);">
                    ${skillStars.join('')}
                </div>
            </div>
            <div class="hobby-detail-description">
                ${hobby.description}
            </div>
            <div class="hobby-detail-stats">
                <div class="detail-stat-card">
                    <div class="detail-stat-value">${hobby.hoursSpent}</div>
                    <div class="detail-stat-label">投入小时</div>
                </div>
                <div class="detail-stat-card">
                    <div class="detail-stat-value">${hobby.achievements}</div>
                    <div class="detail-stat-label">成就次数</div>
                </div>
            </div>
        `;
        
        // 显示模态框
        this.$hobbyDetailModal.classList.add('show');
    }

    /**
     * 关闭兴趣爱好详情模态框
     */
    closeHobbyDetailModal() {
        this.$hobbyDetailModal.classList.remove('show');
    }

    /**
     * 打开删除确认模态框
     * @param {string} hobbyId 兴趣爱好ID
     */
    openDeleteConfirmModal(hobbyId) {
        this.$deleteConfirmModal.dataset.hobbyId = hobbyId;
        this.$deleteConfirmModal.classList.add('show');
    }

    /**
     * 关闭删除确认模态框
     */
    closeDeleteConfirmModal() {
        this.$deleteConfirmModal.classList.remove('show');
    }

    /**
     * 保存兴趣爱好数据
     */
    saveHobby() {
        const hobbyId = this.$hobbyForm.dataset.hobbyId;
        const categoryNameMap = {
            'sports': '运动健身',
            'arts': '艺术创作',
            'tech': '科技数码',
            'reading': '阅读学习',
            'other': '其他爱好'
        };
        const statusNameMap = {
            'active': '活跃中',
            'paused': '已暂停',
            'completed': '已完成'
        };
        
        // 收集表单数据
        const hobbyData = {
            name: this.$hobbyName.value.trim(),
            category: this.$hobbyCategory.value,
            categoryName: categoryNameMap[this.$hobbyCategory.value],
            description: this.$hobbyDescription.value.trim(),
            startDate: this.$hobbyStartDate.value,
            status: this.$hobbyStatus.value,
            statusName: statusNameMap[this.$hobbyStatus.value],
            skillLevel: parseInt(this.$hobbySkillLevel.value),
            icon: this.$hobbyIconValue.value,
            image: this.$hobbyImagePreview.src,
            hoursSpent: 0,
            achievements: 0
        };
        
        // 验证表单数据
        if (!hobbyData.name) {
            alert('请输入兴趣名称');
            this.$hobbyName.focus();
            return;
        }
        
        if (!hobbyData.startDate) {
            alert('请选择开始时间');
            this.$hobbyStartDate.focus();
            return;
        }
        
        // 添加或更新兴趣爱好
        if (hobbyId) {
            // 更新现有兴趣爱好
            const hobbyIndex = this.hobbies.findIndex(h => h.id === hobbyId);
            if (hobbyIndex !== -1) {
                // 保留现有数据中的统计信息
                hobbyData.hoursSpent = this.hobbies[hobbyIndex].hoursSpent || 0;
                hobbyData.achievements = this.hobbies[hobbyIndex].achievements || 0;
                
                // 更新兴趣爱好数据
                this.hobbies[hobbyIndex] = { ...hobbyData, id: hobbyId };
            }
        } else {
            // 添加新兴趣爱好
            const newHobby = {
                ...hobbyData,
                id: Date.now().toString() // 生成唯一ID
            };
            this.hobbies.push(newHobby);
        }
        
        // 保存数据
        this.saveHobbies();
        
        // 重新加载和筛选
        this.filterHobbies(this.currentCategory);
        
        // 更新统计数据
        this.updateStats();
        
        // 关闭模态框
        this.closeHobbyModal();
        
        // 显示成功提示
        alert('兴趣爱好保存成功');
    }

    /**
     * 确认删除兴趣爱好
     */
    confirmDeleteHobby() {
        const hobbyId = this.$deleteConfirmModal.dataset.hobbyId;
        
        // 从数组中移除兴趣爱好
        const hobbyIndex = this.hobbies.findIndex(h => h.id === hobbyId);
        if (hobbyIndex !== -1) {
            this.hobbies.splice(hobbyIndex, 1);
        }
        
        // 保存数据
        this.saveHobbies();
        
        // 重新加载和筛选
        this.filterHobbies(this.currentCategory);
        
        // 更新统计数据
        this.updateStats();
        
        // 关闭模态框
        this.closeDeleteConfirmModal();
        
        // 显示成功提示
        alert('兴趣爱好删除成功');
    }
}

/**
 * 页面加载完成后初始化兴趣爱好管理模块
 */
document.addEventListener('DOMContentLoaded', function() {
    // 初始化兴趣爱好管理模块
    const hobbyManager = new HobbyManager();
    hobbyManager.init();
    
    // 将hobbyManager实例挂载到window对象，方便调试
    window.hobbyManager = hobbyManager;
});