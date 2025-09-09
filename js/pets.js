/**
 * 宠物管理模块
 * 提供宠物数据的增删改查、展示和交互功能
 */
class PetManager {
    constructor() {
        // 初始化变量
        this.pets = [];
        this.currentPetId = null;
        this.activeTab = 'profile';
        
        // DOM 元素引用
        this.$petSelector = document.querySelector('.pets-selector');
        this.$currentPetInfo = document.querySelector('.current-pet-info');
        this.$tabsContainer = document.querySelector('.tabs-container');
        this.$tabPanels = document.querySelectorAll('.tab-panel');
        this.$addPetBtn = document.querySelector('#add-pet-btn');
        this.$editPetBtn = document.querySelector('#edit-pet-btn');
        this.$deletePetBtn = document.querySelector('#delete-pet-btn');
        this.$petModal = document.querySelector('#pet-modal');
        this.$closeModal = document.querySelector('.close-modal');
        this.$modalTitle = document.querySelector('.modal-title');
        this.$savePetBtn = document.querySelector('#save-pet-btn');
        this.$petForm = document.querySelector('#pet-form');
        this.$deleteConfirmModal = document.querySelector('#delete-confirm-modal');
        this.$confirmDeleteBtn = document.querySelector('#confirm-delete-btn');
        this.$cancelDeleteBtn = document.querySelector('#cancel-delete-btn');
        
        // 表单字段
        this.$petName = document.querySelector('#pet-name');
        this.$petType = document.querySelector('#pet-type');
        this.$petBreed = document.querySelector('#pet-breed');
        this.$petGender = document.querySelector('#pet-gender');
        this.$petBirthday = document.querySelector('#pet-birthday');
        this.$petColor = document.querySelector('#pet-color');
        this.$petWeight = document.querySelector('#pet-weight');
        this.$petPersonality = document.querySelector('#pet-personality');
        this.$petAvatar = document.querySelector('#pet-avatar');
        this.$avatarPreview = document.querySelector('#avatar-preview');
        
        // 数据存储键名
        this.storageKey = 'my-website-pets';
    }

    /**
     * 初始化宠物管理模块
     */
    init() {
        // 加载宠物数据
        this.loadPets();
        
        // 绑定事件
        this.bindEvents();
        
        // 如果有宠物数据，加载第一个宠物
        if (this.pets.length > 0) {
            this.loadPet(this.pets[0].id);
        }
        
        // 初始化图表（如果需要）
        this.initCharts();
    }

    /**
     * 加载宠物数据
     */
    loadPets() {
        try {
            const storedPets = localStorage.getItem(this.storageKey);
            this.pets = storedPets ? JSON.parse(storedPets) : this.getMockData();
            this.renderPetSelector();
        } catch (error) {
            console.error('加载宠物数据失败:', error);
            this.pets = this.getMockData();
        }
    }

    /**
     * 获取模拟数据
     * @returns {Array} 宠物模拟数据
     */
    getMockData() {
        return [
            {
                id: '1',
                name: '小白',
                type: '猫',
                breed: '英短银渐层',
                gender: '公',
                birthday: '2020-05-15',
                color: '白色带灰色渐变',
                weight: 4.5,
                personality: ['粘人', '活泼', '聪明'],
                avatar: 'https://picsum.photos/id/40/200/200',
                growthRecords: [
                    {
                        date: '2023-01-10',
                        title: '第一次打疫苗',
                        content: '小白今天很勇敢，打疫苗的时候没有怎么叫',
                        weight: 4.2
                    },
                    {
                        date: '2023-03-15',
                        title: '生日庆祝',
                        content: '小白3岁生日，买了新的猫爬架作为礼物',
                        weight: 4.4
                    }
                ],
                photos: [
                    { id: '1-1', url: 'https://picsum.photos/id/20/300/300', date: '2023-01-01' },
                    { id: '1-2', url: 'https://picsum.photos/id/21/300/300', date: '2023-02-01' },
                    { id: '1-3', url: 'https://picsum.photos/id/22/300/300', date: '2023-03-01' }
                ],
                diary: [
                    {
                        id: '1-1',
                        date: '2023-01-05',
                        title: '新玩具',
                        content: '今天给小白买了新的逗猫棒，它玩得很开心，一直追着跑。',
                        tags: ['玩具', '开心']
                    },
                    {
                        id: '1-2',
                        date: '2023-01-15',
                        title: '洗澡',
                        content: '小白洗澡的时候很不开心，一直想跑，不过洗完澡后毛很蓬松。',
                        tags: ['洗澡', '不开心']
                    }
                ]
            },
            {
                id: '2',
                name: '小黑',
                type: '狗',
                breed: '拉布拉多',
                gender: '公',
                birthday: '2019-10-20',
                color: '黑色',
                weight: 25,
                personality: ['温顺', '忠诚', '贪吃'],
                avatar: 'https://picsum.photos/id/659/200/200',
                growthRecords: [
                    {
                        date: '2023-02-20',
                        title: '学会了新技能',
                        content: '小黑今天学会了握手，太聪明了！',
                        weight: 24.8
                    }
                ],
                photos: [
                    { id: '2-1', url: 'https://picsum.photos/id/1025/300/300', date: '2023-01-10' },
                    { id: '2-2', url: 'https://picsum.photos/id/1024/300/300', date: '2023-02-10' }
                ],
                diary: [
                    {
                        id: '2-1',
                        date: '2023-01-10',
                        title: '公园散步',
                        content: '今天带小黑去公园散步，它跑得很开心，还交了新朋友。',
                        tags: ['散步', '公园']
                    }
                ]
            }
        ];
    }

    /**
     * 保存宠物数据到本地存储
     */
    savePets() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.pets));
        } catch (error) {
            console.error('保存宠物数据失败:', error);
        }
    }

    /**
     * 渲染宠物选择器
     */
    renderPetSelector() {
        if (!this.$petSelector) return;
        
        this.$petSelector.innerHTML = '';
        
        this.pets.forEach(pet => {
            const petItem = document.createElement('div');
            petItem.className = `pet-selector-item ${pet.id === this.currentPetId ? 'active' : ''}`;
            petItem.dataset.petId = pet.id;
            
            petItem.innerHTML = `
                <div class="pet-selector-avatar">
                    <img src="${pet.avatar}" alt="${pet.name}">
                </div>
                <div class="pet-selector-name">${pet.name}</div>
            `;
            
            petItem.addEventListener('click', () => {
                this.loadPet(pet.id);
            });
            
            this.$petSelector.appendChild(petItem);
        });
        
        // 添加添加宠物按钮
        const addPetItem = document.createElement('div');
        addPetItem.className = 'pet-selector-item add-pet';
        addPetItem.innerHTML = `
            <div class="pet-selector-avatar">
                <div style="width:100%;height:100%;background-color:var(--background-tertiary);display:flex;align-items:center;justify-content:center;color:var(--text-tertiary);font-size:24px;">+</div>
            </div>
            <div class="pet-selector-name">添加宠物</div>
        `;
        
        addPetItem.addEventListener('click', () => {
            this.openAddPetModal();
        });
        
        this.$petSelector.appendChild(addPetItem);
    }

    /**
     * 加载特定宠物的数据
     * @param {string} petId 宠物ID
     */
    loadPet(petId) {
        const pet = this.pets.find(p => p.id === petId);
        if (!pet) return;
        
        this.currentPetId = petId;
        
        // 更新活动的宠物选择器项
        const petItems = this.$petSelector.querySelectorAll('.pet-selector-item');
        petItems.forEach(item => {
            item.classList.toggle('active', item.dataset.petId === petId);
        });
        
        // 更新当前宠物信息
        this.renderCurrentPetInfo(pet);
        
        // 更新Tab内容
        this.renderTabContent(pet);
        
        // 更新URL（可选）
        // history.pushState(null, null, `?pet=${petId}`);
    }

    /**
     * 渲染当前宠物信息
     * @param {Object} pet 宠物数据对象
     */
    renderCurrentPetInfo(pet) {
        if (!this.$currentPetInfo) return;
        
        this.$currentPetInfo.innerHTML = `
            <div class="pet-avatar">
                <img src="${pet.avatar}" alt="${pet.name}" class="avatar-img">
            </div>
            <div class="pet-basic-info">
                <h2 class="pet-name">${pet.name}</h2>
                <div class="pet-meta-info">
                    <div>类型：${pet.type}</div>
                    <div>品种：${pet.breed}</div>
                    <div>性别：${pet.gender}</div>
                    <div>出生日期：${pet.birthday}</div>
                    <div>体重：${pet.weight}kg</div>
                </div>
                <div class="pet-actions" style="margin-top: var(--spacing-md);">
                    <button id="edit-pet-btn" class="btn secondary-btn" data-pet-id="${pet.id}">
                        <i class="fas fa-edit"></i> 编辑
                    </button>
                    <button id="delete-pet-btn" class="btn secondary-btn" data-pet-id="${pet.id}">
                        <i class="fas fa-trash-alt"></i> 删除
                    </button>
                </div>
            </div>
        `;
        
        // 重新绑定编辑和删除按钮事件
        this.$editPetBtn = document.querySelector('#edit-pet-btn');
        this.$deletePetBtn = document.querySelector('#delete-pet-btn');
        
        if (this.$editPetBtn) {
            this.$editPetBtn.addEventListener('click', () => {
                this.openEditPetModal(pet.id);
            });
        }
        
        if (this.$deletePetBtn) {
            this.$deletePetBtn.addEventListener('click', () => {
                this.openDeleteConfirmModal(pet.id);
            });
        }
    }

    /**
     * 渲染Tab内容
     * @param {Object} pet 宠物数据对象
     */
    renderTabContent(pet) {
        // 渲染档案Tab
        this.renderProfileTab(pet);
        
        // 渲染成长记录Tab
        this.renderGrowthTab(pet);
        
        // 渲染照片合集Tab
        this.renderPhotosTab(pet);
        
        // 渲染日常点滴Tab
        this.renderDiaryTab(pet);
    }

    /**
     * 渲染档案Tab
     * @param {Object} pet 宠物数据对象
     */
    renderProfileTab(pet) {
        const $profileTab = document.querySelector('#profile-tab');
        if (!$profileTab) return;
        
        $profileTab.innerHTML = `
            <div class="pet-profile-content">
                <div class="profile-info-card">
                    <h3><i class="fas fa-info-circle"></i> 基本信息</h3>
                    <div class="profile-info-grid">
                        <div class="info-item">
                            <label>宠物名称</label>
                            <span>${pet.name}</span>
                        </div>
                        <div class="info-item">
                            <label>宠物类型</label>
                            <span>${pet.type}</span>
                        </div>
                        <div class="info-item">
                            <label>品种</label>
                            <span>${pet.breed}</span>
                        </div>
                        <div class="info-item">
                            <label>性别</label>
                            <span>${pet.gender}</span>
                        </div>
                        <div class="info-item">
                            <label>出生日期</label>
                            <span>${pet.birthday}</span>
                        </div>
                        <div class="info-item">
                            <label>体重</label>
                            <span>${pet.weight}kg</span>
                        </div>
                        <div class="info-item">
                            <label>毛色</label>
                            <span>${pet.color}</span>
                        </div>
                    </div>
                </div>
                
                <div class="weight-chart-card">
                    <h3><i class="fas fa-chart-line"></i> 体重变化</h3>
                    <div class="weight-chart">
                        <!-- 这里可以添加图表，使用Chart.js等库 -->
                        <div style="text-align:center;padding:20px;color:var(--text-tertiary);">体重图表</div>
                    </div>
                </div>
                
                <div class="personality-card" style="grid-column: 1 / -1;">
                    <h3><i class="fas fa-heart"></i> 性格特点</h3>
                    <div class="personality-tags">
                        ${pet.personality.map(tag => `<span class="personality-tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * 渲染成长记录Tab
     * @param {Object} pet 宠物数据对象
     */
    renderGrowthTab(pet) {
        const $growthTab = document.querySelector('#growth-tab');
        if (!$growthTab) return;
        
        // 按日期排序
        const sortedRecords = [...(pet.growthRecords || [])].sort((a, b) => 
            new Date(b.date) - new Date(a.date)
        );
        
        $growthTab.innerHTML = `
            <div class="growth-content">
                <div class="growth-header">
                    <h3><i class="fas fa-calendar-alt"></i> 成长记录</h3>
                    <button id="add-growth-btn" class="btn primary-btn" data-pet-id="${pet.id}">
                        <i class="fas fa-plus"></i> 添加记录
                    </button>
                </div>
                
                ${sortedRecords.length > 0 ? `
                    <div class="growth-timeline">
                        ${sortedRecords.map(record => `
                            <div class="growth-item">
                                <div class="growth-date">${record.date}</div>
                                <div class="growth-title">${record.title}</div>
                                <div class="growth-content-text">${record.content}</div>
                                <div class="growth-weight">体重: ${record.weight}kg</div>
                            </div>
                        `).join('')}
                    </div>
                ` : `
                    <div class="empty-state">
                        <div class="empty-icon"><i class="fas fa-calendar-alt"></i></div>
                        <div class="empty-text">
                            <h3>暂无成长记录</h3>
                            <p>点击上方按钮添加第一条成长记录</p>
                        </div>
                    </div>
                `}
            </div>
        `;
    }

    /**
     * 渲染照片合集Tab
     * @param {Object} pet 宠物数据对象
     */
    renderPhotosTab(pet) {
        const $photosTab = document.querySelector('#photos-tab');
        if (!$photosTab) return;
        
        $photosTab.innerHTML = `
            <div class="photos-content">
                <div class="photos-header">
                    <h3><i class="fas fa-images"></i> 照片合集</h3>
                    <div class="photos-actions">
                        <div class="photos-filter">
                            <label for="photo-filter">筛选:</label>
                            <select id="photo-filter">
                                <option value="all">全部</option>
                                <option value="recent">最近30天</option>
                                <option value="6months">最近6个月</option>
                                <option value="year">最近一年</option>
                            </select>
                        </div>
                        <button id="add-photo-btn" class="btn primary-btn" data-pet-id="${pet.id}">
                            <i class="fas fa-plus"></i> 添加照片
                        </button>
                    </div>
                </div>
                
                ${pet.photos && pet.photos.length > 0 ? `
                    <div class="photos-gallery">
                        ${pet.photos.map(photo => `
                            <div class="photo-item">
                                <img src="${photo.url}" alt="${pet.name}的照片" loading="lazy">
                                <div class="photo-overlay">
                                    <div class="photo-date">${photo.date}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : `
                    <div class="empty-state">
                        <div class="empty-icon"><i class="fas fa-images"></i></div>
                        <div class="empty-text">
                            <h3>暂无照片</h3>
                            <p>点击上方按钮添加第一张照片</p>
                        </div>
                    </div>
                `}
            </div>
        `;
    }

    /**
     * 渲染日常点滴Tab
     * @param {Object} pet 宠物数据对象
     */
    renderDiaryTab(pet) {
        const $diaryTab = document.querySelector('#diary-tab');
        if (!$diaryTab) return;
        
        // 按日期排序
        const sortedDiary = [...(pet.diary || [])].sort((a, b) => 
            new Date(b.date) - new Date(a.date)
        );
        
        $diaryTab.innerHTML = `
            <div class="diary-content">
                <div class="diary-header">
                    <h3><i class="fas fa-book"></i> 日常点滴</h3>
                    <div class="diary-actions">
                        <div class="diary-filter">
                            <label for="diary-filter">筛选:</label>
                            <select id="diary-filter">
                                <option value="all">全部</option>
                                <option value="recent">最近30天</option>
                                <option value="6months">最近6个月</option>
                                <option value="year">最近一年</option>
                            </select>
                        </div>
                        <button id="add-diary-btn" class="btn primary-btn" data-pet-id="${pet.id}">
                            <i class="fas fa-plus"></i> 添加日记
                        </button>
                    </div>
                </div>
                
                <!-- 日历视图（简化版） -->
                <div class="calendar-view">
                    <div class="calendar-weekday">日</div>
                    <div class="calendar-weekday">一</div>
                    <div class="calendar-weekday">二</div>
                    <div class="calendar-weekday">三</div>
                    <div class="calendar-weekday">四</div>
                    <div class="calendar-weekday">五</div>
                    <div class="calendar-weekday">六</div>
                    ${Array.from({ length: 31 }).map((_, i) => `
                        <div class="calendar-day ${i + 1 === new Date().getDate() ? 'current' : ''} ${pet.diary && pet.diary.some(d => new Date(d.date).getDate() === i + 1) ? 'has-diary' : ''}">
                            ${i + 1}
                        </div>
                    `).join('')}
                </div>
                
                <!-- 日记列表 -->
                ${sortedDiary.length > 0 ? `
                    <div class="diary-list">
                        ${sortedDiary.map(diary => `
                            <div class="diary-item">
                                <div class="diary-date">${diary.date}</div>
                                <div class="diary-title">${diary.title}</div>
                                <div class="diary-content-text">${diary.content}</div>
                                <div class="diary-tags">
                                    ${diary.tags.map(tag => `<span class="diary-tag">${tag}</span>`).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : `
                    <div class="empty-state">
                        <div class="empty-icon"><i class="fas fa-book"></i></div>
                        <div class="empty-text">
                            <h3>暂无日记</h3>
                            <p>点击上方按钮添加第一篇日记</p>
                        </div>
                    </div>
                `}
            </div>
        `;
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // Tab切换事件
        if (this.$tabsContainer) {
            this.$tabsContainer.addEventListener('click', (e) => {
                const tabBtn = e.target.closest('.tab-btn');
                if (tabBtn) {
                    const tabId = tabBtn.dataset.tab;
                    this.switchTab(tabId);
                }
            });
        }
        
        // 添加宠物按钮事件
        if (this.$addPetBtn) {
            this.$addPetBtn.addEventListener('click', () => {
                this.openAddPetModal();
            });
        }
        
        // 关闭模态框事件
        if (this.$closeModal) {
            this.$closeModal.addEventListener('click', () => {
                this.closePetModal();
            });
        }
        
        // 保存宠物按钮事件
        if (this.$savePetBtn) {
            this.$savePetBtn.addEventListener('click', () => {
                this.savePet();
            });
        }
        
        // 确认删除按钮事件
        if (this.$confirmDeleteBtn) {
            this.$confirmDeleteBtn.addEventListener('click', () => {
                this.confirmDeletePet();
            });
        }
        
        // 取消删除按钮事件
        if (this.$cancelDeleteBtn) {
            this.$cancelDeleteBtn.addEventListener('click', () => {
                this.closeDeleteConfirmModal();
            });
        }
        
        // 头像上传预览
        if (this.$petAvatar) {
            this.$petAvatar.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        if (this.$avatarPreview) {
                            this.$avatarPreview.src = event.target.result;
                        }
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
        
        // 点击模态框外部关闭模态框
        window.addEventListener('click', (e) => {
            if (this.$petModal && e.target === this.$petModal) {
                this.closePetModal();
            }
            if (this.$deleteConfirmModal && e.target === this.$deleteConfirmModal) {
                this.closeDeleteConfirmModal();
            }
        });
        
        // 键盘事件
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closePetModal();
                this.closeDeleteConfirmModal();
            }
        });
    }

    /**
     * 切换Tab
     * @param {string} tabId Tab ID
     */
    switchTab(tabId) {
        if (this.activeTab === tabId) return;
        
        this.activeTab = tabId;
        
        // 更新Tab按钮状态
        const tabBtns = this.$tabsContainer.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabId);
        });
        
        // 更新Tab内容显示
        this.$tabPanels.forEach(panel => {
            panel.classList.toggle('active', panel.id === `${tabId}-tab`);
        });
    }

    /**
     * 打开添加宠物模态框
     */
    openAddPetModal() {
        this.$modalTitle.textContent = '添加宠物';
        this.$petForm.reset();
        this.$avatarPreview.src = 'https://picsum.photos/id/1005/200/200';
        
        // 清除表单中的宠物ID
        this.$petForm.dataset.petId = '';
        
        // 显示模态框
        this.$petModal.classList.add('show');
    }

    /**
     * 打开编辑宠物模态框
     * @param {string} petId 宠物ID
     */
    openEditPetModal(petId) {
        const pet = this.pets.find(p => p.id === petId);
        if (!pet) return;
        
        this.$modalTitle.textContent = '编辑宠物';
        
        // 填充表单数据
        this.$petName.value = pet.name;
        this.$petType.value = pet.type;
        this.$petBreed.value = pet.breed;
        this.$petGender.value = pet.gender;
        this.$petBirthday.value = pet.birthday;
        this.$petColor.value = pet.color;
        this.$petWeight.value = pet.weight;
        this.$petPersonality.value = pet.personality.join(', ');
        this.$avatarPreview.src = pet.avatar;
        
        // 保存宠物ID到表单
        this.$petForm.dataset.petId = petId;
        
        // 显示模态框
        this.$petModal.classList.add('show');
    }

    /**
     * 关闭宠物模态框
     */
    closePetModal() {
        this.$petModal.classList.remove('show');
    }

    /**
     * 保存宠物数据
     */
    savePet() {
        const petId = this.$petForm.dataset.petId;
        
        // 收集表单数据
        const petData = {
            name: this.$petName.value.trim(),
            type: this.$petType.value,
            breed: this.$petBreed.value.trim(),
            gender: this.$petGender.value,
            birthday: this.$petBirthday.value,
            color: this.$petColor.value.trim(),
            weight: parseFloat(this.$petWeight.value),
            personality: this.$petPersonality.value.split(',').map(tag => tag.trim()).filter(tag => tag),
            avatar: this.$avatarPreview.src,
            growthRecords: [],
            photos: [],
            diary: []
        };
        
        // 验证表单数据
        if (!petData.name) {
            alert('请输入宠物名称');
            this.$petName.focus();
            return;
        }
        
        if (!petData.birthday) {
            alert('请选择宠物出生日期');
            this.$petBirthday.focus();
            return;
        }
        
        if (isNaN(petData.weight) || petData.weight <= 0) {
            alert('请输入有效的体重');
            this.$petWeight.focus();
            return;
        }
        
        // 添加或更新宠物
        if (petId) {
            // 更新现有宠物
            const petIndex = this.pets.findIndex(p => p.id === petId);
            if (petIndex !== -1) {
                // 保留现有数据中的子项
                petData.growthRecords = this.pets[petIndex].growthRecords || [];
                petData.photos = this.pets[petIndex].photos || [];
                petData.diary = this.pets[petIndex].diary || [];
                
                // 更新宠物数据
                this.pets[petIndex] = { ...petData, id: petId };
            }
        } else {
            // 添加新宠物
            const newPet = {
                ...petData,
                id: Date.now().toString() // 生成唯一ID
            };
            this.pets.push(newPet);
        }
        
        // 保存数据
        this.savePets();
        
        // 更新UI
        this.renderPetSelector();
        
        // 如果是编辑现有宠物，重新加载
        if (petId) {
            this.loadPet(petId);
        } else {
            // 如果是添加新宠物，加载最后一个
            this.loadPet(this.pets[this.pets.length - 1].id);
        }
        
        // 关闭模态框
        this.closePetModal();
        
        // 显示成功提示
        alert('宠物信息保存成功');
    }

    /**
     * 打开删除确认模态框
     * @param {string} petId 宠物ID
     */
    openDeleteConfirmModal(petId) {
        this.$deleteConfirmModal.dataset.petId = petId;
        this.$deleteConfirmModal.classList.add('show');
    }

    /**
     * 关闭删除确认模态框
     */
    closeDeleteConfirmModal() {
        this.$deleteConfirmModal.classList.remove('show');
    }

    /**
     * 确认删除宠物
     */
    confirmDeletePet() {
        const petId = this.$deleteConfirmModal.dataset.petId;
        
        // 从数组中移除宠物
        const petIndex = this.pets.findIndex(p => p.id === petId);
        if (petIndex !== -1) {
            this.pets.splice(petIndex, 1);
        }
        
        // 保存数据
        this.savePets();
        
        // 更新UI
        this.renderPetSelector();
        
        // 如果删除的是当前宠物，加载第一个宠物或显示空状态
        if (this.currentPetId === petId) {
            if (this.pets.length > 0) {
                this.loadPet(this.pets[0].id);
            } else {
                // 显示空状态
                this.currentPetId = null;
                if (this.$currentPetInfo) {
                    this.$currentPetInfo.innerHTML = `
                        <div class="empty-state">
                            <div class="empty-icon"><i class="fas fa-paw"></i></div>
                            <div class="empty-text">
                                <h3>还没有添加宠物</h3>
                                <p>点击左侧"添加宠物"按钮开始记录</p>
                            </div>
                        </div>
                    `;
                }
                
                // 清空所有Tab内容
                this.$tabPanels.forEach(panel => {
                    panel.innerHTML = `
                        <div class="empty-state">
                            <div class="empty-icon"><i class="fas fa-paw"></i></div>
                            <div class="empty-text">
                                <h3>还没有添加宠物</h3>
                                <p>点击左侧"添加宠物"按钮开始记录</p>
                            </div>
                        </div>
                    `;
                });
            }
        }
        
        // 关闭模态框
        this.closeDeleteConfirmModal();
        
        // 显示成功提示
        alert('宠物信息删除成功');
    }

    /**
     * 初始化图表
     */
    initCharts() {
        // 这里可以添加图表初始化代码
        // 例如使用Chart.js创建体重变化图表
        // 暂时省略，因为需要引入额外的库
    }
}

/**
 * 页面加载完成后初始化宠物管理模块
 */
document.addEventListener('DOMContentLoaded', function() {
    // 初始化宠物管理模块
    const petManager = new PetManager();
    petManager.init();
    
    // 将petManager实例挂载到window对象，方便调试
    window.petManager = petManager;
});