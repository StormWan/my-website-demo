/**
 * 宠物管理模块
 * 提供宠物数据的增删改查、展示和交互功能，包含4个Tab：档案、成长记录、照片合集、日常点滴
 */
class PetManager {
    constructor() {
        // 初始化变量
        this.pets = [];
        this.currentPetId = null;
        this.activeTab = 'profile';
        this.currentPhotoIndex = 0;
        this.currentMonth = new Date().getMonth() + 1;
        this.currentYear = new Date().getFullYear();
        
        // DOM 元素引用
        this.$petSelector = document.querySelector('#petsSelector');
        this.$currentPetInfo = document.querySelector('#currentPetInfo');
        this.$tabsContainer = document.querySelector('.tabs-container');
        this.$tabPanels = document.querySelectorAll('.tab-panel');
        this.$addPetBtn = document.querySelector('#addPetBtn');
        
        // 模态框相关
        this.$petModal = document.querySelector('#petModal');
        this.$closePetModal = document.querySelector('#closePetModal');
        this.$cancelPetBtn = document.querySelector('#cancelPetBtn');
        this.$modalTitle = document.querySelector('#modalTitle');
        this.$savePetBtn = document.querySelector('#savePetBtn');
        this.$petForm = document.querySelector('#petForm');
        this.$deleteConfirmModal = document.querySelector('#delete-confirm-modal');
        this.$confirmDeleteBtn = document.querySelector('#confirm-delete-btn');
        this.$cancelDeleteBtn = document.querySelector('#cancel-delete-btn');
        
        // 表单字段 - 修复ID选择器
        this.$petName = document.querySelector('#formPetName');
        this.$petBreed = document.querySelector('#formPetBreed');
        this.$petGender = document.querySelector('#formPetGender');
        this.$petBirthDate = document.querySelector('#formPetBirthDate');
        this.$petWeight = document.querySelector('#formPetWeight');
        this.$petLength = document.querySelector('#formPetLength');
        this.$petDescription = document.querySelector('#formPetDescription');
        this.$petAvatar = document.querySelector('#formPetAvatar');
        this.$avatarPreview = document.querySelector('#avatarPreview');
        
        // 成长记录相关
        this.$growthTimeline = document.querySelector('#growthTimeline');
        this.$emptyGrowthState = document.querySelector('#emptyGrowthState');
        this.$addGrowthBtn = document.querySelector('#addGrowthBtn');
        
        // 照片合集相关
        this.$photosGallery = document.querySelector('#photosGallery');
        this.$emptyPhotosState = document.querySelector('#emptyPhotosState');
        this.$addPhotosBtn = document.querySelector('#addPhotosBtn');
        this.$photosFileInput = document.querySelector('#photosFileInput');
        this.$photosYearFilter = document.querySelector('#photosYearFilter');
        
        // 日常点滴相关
        this.$calendarView = document.querySelector('#calendarView');
        this.$diaryList = document.querySelector('#diaryList');
        this.$emptyDiaryState = document.querySelector('#emptyDiaryState');
        this.$addDiaryBtn = document.querySelector('#addDiaryBtn');
        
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
                name: '花花',
                type: '猫',
                breed: '英短蓝白',
                gender: '母',
                birthday: '2021-03-10',
                color: '白色和蓝色',
                weight: 3.8,
                personality: ['粘人', '活泼', '撒娇'],
                avatar: 'https://picsum.photos/id/40/200/200',
                growthRecords: [
                    {
                        date: '2023-01-15',
                        title: '体内驱虫',
                        content: '使用了拜宠清进行体内驱虫，花花很配合',
                        weight: 3.6
                    },
                    {
                        date: '2023-02-20',
                        title: '体外驱虫',
                        content: '使用福来恩进行体外驱虫，预防跳蚤和虱子',
                        weight: 3.7
                    },
                    {
                        date: '2023-03-10',
                        title: '生日庆祝',
                        content: '花花2岁生日，买了新的猫抓板和罐头',
                        weight: 3.8
                    },
                    {
                        date: '2023-04-25',
                        title: '体内外同驱',
                        content: '使用超可信进行体内外同驱，一次解决多种寄生虫',
                        weight: 3.8
                    }
                ],
                photos: [
                    { id: '1-1', url: 'https://picsum.photos/id/40/300/300', date: '2023-01-01' },
                    { id: '1-2', url: 'https://picsum.photos/id/41/300/300', date: '2023-02-15' },
                    { id: '1-3', url: 'https://picsum.photos/id/42/300/300', date: '2023-03-10' },
                    { id: '1-4', url: 'https://picsum.photos/id/43/300/300', date: '2023-04-20' }
                ],
                diary: [
                    {
                        id: '1-1',
                        date: '2023-01-05',
                        title: '新玩具',
                        content: '今天给花花买了新的逗猫棒，它玩得很开心，一直追着跑。',
                        tags: ['玩具', '开心']
                    },
                    {
                        id: '1-2',
                        date: '2023-02-10',
                        title: '晒太阳',
                        content: '天气很好，花花在阳台晒太阳，蜷缩成一个毛球，可爱极了。',
                        tags: ['晒太阳', '可爱']
                    },
                    {
                        id: '1-3',
                        date: '2023-03-15',
                        title: '洗澡',
                        content: '花花洗澡的时候很不开心，一直想跑，不过洗完澡后毛很蓬松。',
                        tags: ['洗澡', '不开心']
                    }
                ]
            },
            {
                id: '2',
                name: '灰灰',
                type: '猫',
                breed: '美短虎斑',
                gender: '公',
                birthday: '2020-11-20',
                color: '灰色虎斑',
                weight: 4.5,
                personality: ['独立', '聪明', '沉稳'],
                avatar: 'https://picsum.photos/id/50/200/200',
                growthRecords: [
                    {
                        date: '2023-01-10',
                        title: '第一次打疫苗',
                        content: '灰灰今天很勇敢，打疫苗的时候没有怎么叫',
                        weight: 4.3
                    },
                    {
                        date: '2023-02-15',
                        title: '体内驱虫',
                        content: '使用了海乐妙进行体内驱虫，预防蛔虫和绦虫',
                        weight: 4.4
                    },
                    {
                        date: '2023-04-05',
                        title: '体外驱虫',
                        content: '使用大宠爱进行体外驱虫，效果不错',
                        weight: 4.5
                    },
                    {
                        date: '2023-05-20',
                        title: '绝育手术',
                        content: '灰灰完成了绝育手术，恢复得很好',
                        weight: 4.5
                    }
                ],
                photos: [
                    { id: '2-1', url: 'https://picsum.photos/id/50/300/300', date: '2023-01-10' },
                    { id: '2-2', url: 'https://picsum.photos/id/51/300/300', date: '2023-02-15' },
                    { id: '2-3', url: 'https://picsum.photos/id/52/300/300', date: '2023-04-01' },
                    { id: '2-4', url: 'https://picsum.photos/id/53/300/300', date: '2023-05-30' }
                ],
                diary: [
                    {
                        id: '2-1',
                        date: '2023-01-20',
                        title: '抓老鼠',
                        content: '灰灰今天抓到了一只小老鼠，太厉害了！',
                        tags: ['抓老鼠', '厉害']
                    },
                    {
                        id: '2-2',
                        date: '2023-03-05',
                        title: '上沙发',
                        content: '灰灰学会了跳上沙发，现在经常在沙发上睡觉',
                        tags: ['沙发', '睡觉']
                    },
                    {
                        id: '2-3',
                        date: '2023-04-15',
                        title: '吃零食',
                        content: '给灰灰买了新的猫条，它吃得很香，一直喵喵叫要更多。',
                        tags: ['零食', '贪吃']
                    }
                ]
            },
            {
                id: '3',
                name: '橘橘',
                type: '猫',
                breed: '橘猫',
                gender: '公',
                birthday: '2021-06-15',
                color: '橘色',
                weight: 5.2,
                personality: ['贪吃', '温顺', '友善'],
                avatar: 'https://picsum.photos/id/60/200/200',
                growthRecords: [
                    {
                        date: '2023-01-25',
                        title: '第一次打疫苗',
                        content: '橘橘有点害怕，打完疫苗后躲在沙发底下',
                        weight: 4.8
                    },
                    {
                        date: '2023-03-10',
                        title: '体内驱虫',
                        content: '使用了拜宠清进行体内驱虫，橘橘很乖',
                        weight: 5.0
                    },
                    {
                        date: '2023-04-20',
                        title: '体外驱虫',
                        content: '使用福来恩进行体外驱虫，预防寄生虫',
                        weight: 5.1
                    },
                    {
                        date: '2023-06-15',
                        title: '生日庆祝',
                        content: '橘橘2岁生日，买了超大的猫罐头，它吃得干干净净',
                        weight: 5.2
                    }
                ],
                photos: [
                    { id: '3-1', url: 'https://picsum.photos/id/60/300/300', date: '2023-01-15' },
                    { id: '3-2', url: 'https://picsum.photos/id/61/300/300', date: '2023-03-01' },
                    { id: '3-3', url: 'https://picsum.photos/id/62/300/300', date: '2023-04-25' },
                    { id: '3-4', url: 'https://picsum.photos/id/63/300/300', date: '2023-06-15' }
                ],
                diary: [
                    {
                        id: '3-1',
                        date: '2023-02-05',
                        title: '吃饭',
                        content: '橘橘真是太能吃了，一碗猫粮很快就吃完了，还要加餐。',
                        tags: ['吃饭', '贪吃']
                    },
                    {
                        id: '3-2',
                        date: '2023-03-20',
                        title: '睡觉',
                        content: '橘橘今天睡了一整天，真是个小懒猫。',
                        tags: ['睡觉', '懒猫']
                    },
                    {
                        id: '3-3',
                        date: '2023-05-10',
                        title: '游戏',
                        content: '橘橘和花花一起玩玩具，两个小猫玩得很开心。',
                        tags: ['游戏', '开心']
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
            window.location.href = 'pet-add.html';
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
                        <label>当前体重</label>
                        <span>${pet.weight}kg</span>
                    </div>
                    <div class="info-item">
                        <label>毛色</label>
                        <span>${pet.color}</span>
                    </div>
                    <div class="info-item">
                        <label>年龄</label>
                        <span>${this.calculatePetAge(pet.birthday)}</span>
                    </div>
                </div>
                ${pet.description ? `
                <div class="info-item full-width">
                    <label>个性描述</label>
                    <p>${pet.description}</p>
                </div>` : ''}
            </div>
            
            <div class="weight-chart-card">
                <h3><i class="fas fa-chart-line"></i> 体重变化趋势</h3>
                <div id="weightChart" class="weight-chart"></div>
            </div>
            
            <div class="personality-card" style="grid-column: 1 / -1;">
                <h3><i class="fas fa-heart"></i> 性格特点</h3>
                <div class="personality-tags">
                    ${pet.personality ? pet.personality.map(tag => `<span class="personality-tag">${tag}</span>`).join('') : 
                      '<span class="tag-empty">暂无性格标签</span>'}
                </div>
            </div>
        </div>
    `;
    
    // 初始化体重图表
    this.initWeightECharts(pet);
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
    
    // 筛选出驱虫相关的记录
    const dewormingRecords = sortedRecords.filter(record => 
        record.title && record.title.includes('驱虫')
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
                <!-- 驱虫记录表 -->
                ${dewormingRecords.length > 0 ? `
                <div class="deworming-table-container">
                    <h4>驱虫记录</h4>
                    <table class="deworming-table">
                        <thead>
                            <tr>
                                <th>日期</th>
                                <th>类型</th>
                                <th>药物</th>
                                <th>备注</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dewormingRecords.map(record => {
                                // 解析驱虫信息
                                const type = record.title.includes('体内') ? '体内' : 
                                             record.title.includes('体外') ? '体外' : '体内外同驱';
                                const medicine = record.content && record.content.includes('使用') ? 
                                               record.content.match(/使用(.*?)\s/)?.[1] || '-' : '-';
                                const note = record.content || '-';
                                
                                return `
                                <tr>
                                    <td>${record.date}</td>
                                    <td>${type}</td>
                                    <td>${medicine}</td>
                                    <td>${note}</td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
                ` : ''}
                
                <!-- 所有成长记录时间轴 -->
                <div class="growth-timeline">
                    ${sortedRecords.map(record => `
                        <div class="growth-item">
                            <div class="growth-date">${record.date}</div>
                            <div class="growth-title">${record.title}</div>
                            <div class="growth-content-text">${record.content}</div>
                            ${record.weight ? `<div class="growth-weight">体重: ${record.weight}kg</div>` : ''}
                            <div class="growth-actions">
                                <button class="btn btn-sm btn-secondary growth-edit-btn" data-record-id="${record.id}">编辑</button>
                                <button class="btn btn-sm btn-danger growth-delete-btn" data-record-id="${record.id}">删除</button>
                            </div>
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
        // 简化版本，只保留核心功能
        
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
        
        // 添加宠物按钮事件 - 简化版本
        const addPetBtn = document.getElementById('addPetBtn');
        if (addPetBtn) {
            addPetBtn.addEventListener('click', function() {
                window.location.href = 'pet-add.html';
            });
        }
        
        // 填充数据按钮事件 - 简化版本
        const fillDataBtn = document.getElementById('fillDataBtn');
        if (fillDataBtn) {
            fillDataBtn.addEventListener('click', function() {
                if (confirm('确定要填充3只猫的示例数据吗？这将覆盖您当前的宠物数据。')) {
                    // 由于我们已经在getMockData中默认返回3只猫的数据，这里可以简单地刷新页面
                    window.location.reload();
                }
            });
        }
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
        
        // 成长记录相关事件
        if (this.$addGrowthBtn) {
            this.$addGrowthBtn.addEventListener('click', () => this.addGrowthRecord());
        }
        
        // 照片合集相关事件
        if (this.$addPhotosBtn) {
            this.$addPhotosBtn.addEventListener('click', () => {
                if (this.$photosFileInput) this.$photosFileInput.click();
            });
        }
        
        if (this.$photosFileInput) {
            this.$photosFileInput.addEventListener('change', (e) => this.uploadPhotos(e));
        }
        
        if (this.$photosYearFilter) {
            this.$photosYearFilter.addEventListener('change', (e) => {
                this.filterPhotosByYear(e.target.value);
            });
        }
        
        // 日常点滴相关事件
        if (this.$addDiaryBtn) {
            this.$addDiaryBtn.addEventListener('click', () => this.addDiaryEntry());
        }
        
        // 初始化时的事件委托 - 处理动态生成的元素事件
        this.initEventDelegation();
    }
    
    /**
     * 初始化事件委托，处理动态生成的元素
     */
    initEventDelegation() {
        // 照片合集点赞功能
        document.addEventListener('click', (e) => {
            const likeBtn = e.target.closest('.photo-like-btn');
            if (likeBtn) {
                const photoId = likeBtn.dataset.photoId;
                this.togglePhotoLike(photoId);
            }
        });
        
        // 照片点击放大功能
        document.addEventListener('click', (e) => {
            const photo = e.target.closest('.photo-item:not(.photo-like-btn)');
            if (photo) {
                const photoId = photo.dataset.photoId;
                this.viewPhotoFullscreen(photoId);
            }
        });
        
        // 成长记录编辑功能
        document.addEventListener('click', (e) => {
            const editBtn = e.target.closest('.growth-edit-btn');
            if (editBtn) {
                const recordId = editBtn.dataset.recordId;
                this.editGrowthRecord(recordId);
            }
        });
        
        // 成长记录删除功能
        document.addEventListener('click', (e) => {
            const deleteBtn = e.target.closest('.growth-delete-btn');
            if (deleteBtn) {
                const recordId = deleteBtn.dataset.recordId;
                this.deleteGrowthRecord(recordId);
            }
        });
        
        // 日历日期点击功能
        document.addEventListener('click', (e) => {
            const calendarDay = e.target.closest('.calendar-day');
            if (calendarDay && !calendarDay.classList.contains('other-month')) {
                const day = parseInt(calendarDay.dataset.day);
                this.viewDayDiary(this.currentYear, this.currentMonth, day);
            }
        });
        
        // 日记编辑功能
        document.addEventListener('click', (e) => {
            const editDiaryBtn = e.target.closest('.diary-edit-btn');
            if (editDiaryBtn) {
                const diaryId = editDiaryBtn.dataset.diaryId;
                this.editDiaryEntry(diaryId);
            }
        });
        
        // 日记删除功能
        document.addEventListener('click', (e) => {
            const deleteDiaryBtn = e.target.closest('.diary-delete-btn');
            if (deleteDiaryBtn) {
                const diaryId = deleteDiaryBtn.dataset.diaryId;
                this.deleteDiaryEntry(diaryId);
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
     * 打开添加宠物页面（已改为页面跳转）
     */
    openAddPetModal() {
        window.location.href = 'pet-add.html';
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
    // 如果没有当前宠物，不初始化图表
    if (!this.currentPetId) return;
    
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet) return;
    
    // 初始化体重变化折线图
    this.initWeightECharts(pet);
}

/**
 * 使用ECharts初始化体重变化折线图
 * @param {Object} pet - 宠物数据
 */
initWeightECharts(pet) {
    const chartContainer = document.querySelector('#weightChart');
    if (!chartContainer) return;
    
    // 销毁已有图表实例
    if (this.weightChartInstance) {
        this.weightChartInstance.dispose();
    }
    
    // 创建图表实例
    this.weightChartInstance = echarts.init(chartContainer);
    
    // 如果没有成长记录，显示提示信息
    if (!pet.growthRecords || pet.growthRecords.length === 0) {
        chartContainer.innerHTML = '<div style="text-align: center; padding: 40px 0; color: #999;">暂无体重记录</div>';
        return;
    }
    
    // 提取并排序体重数据
    const sortedRecords = [...pet.growthRecords]
        .filter(record => record.weight !== null && !isNaN(record.weight))
        .sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // 如果过滤后没有有效数据，显示提示信息
    if (sortedRecords.length === 0) {
        chartContainer.innerHTML = '<div style="text-align: center; padding: 40px 0; color: #999;">暂无有效的体重记录</div>';
        return;
    }
    
    const dates = sortedRecords.map(record => record.date);
    const weights = sortedRecords.map(record => record.weight);
    
    // 设置图表配置
    const option = {
        tooltip: {
            trigger: 'axis',
            formatter: function(params) {
                const data = params[0];
                const record = sortedRecords[data.dataIndex];
                let html = `${data.name}<br/>`;
                html += `${data.seriesName}: ${data.value}kg`;
                if (record.title) {
                    html += `<br/>事件: ${record.title}`;
                }
                if (record.content) {
                    html += `<br/>备注: ${record.content}`;
                }
                return html;
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: dates,
            axisLabel: {
                rotate: 45,
                fontSize: 12
            }
        },
        yAxis: {
            type: 'value',
            name: '体重(kg)',
            min: Math.max(0, Math.min(...weights) - 0.5),
            axisLabel: {
                formatter: '{value} kg'
            }
        },
        series: [{
            name: '体重',
            type: 'line',
            data: weights,
            smooth: true,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: {
                color: '#007bff',
                width: 2
            },
            itemStyle: {
                color: '#007bff',
                borderColor: '#fff',
                borderWidth: 2
            },
            areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(0, 123, 255, 0.3)' },
                    { offset: 1, color: 'rgba(0, 123, 255, 0.05)' }
                ])
            }
        }]
    };
    
    // 应用图表配置
    this.weightChartInstance.setOption(option);
    
    // 监听窗口大小变化，重置图表大小
    window.addEventListener('resize', () => {
        if (this.weightChartInstance) {
            this.weightChartInstance.resize();
        }
    });
}

/**
 * 渲染空状态
 * @param {string} tabId - Tab的ID
 */
PetManager.prototype.renderEmptyState = function(tabId) {
    const panel = document.querySelector(`.tab-panel[data-tab="${tabId}"]`);
    if (!panel) return;
    
    let emptyHtml = '';
    
    switch (tabId) {
        case 'profile':
            emptyHtml = '<div class="empty-state"><p>请选择一个宠物查看档案</p></div>';
            break;
        case 'growth':
            emptyHtml = '<div class="empty-state"><p>暂无成长记录</p><button id="add-growth-btn" class="btn primary-btn">添加成长记录</button></div>';
            break;
        case 'photos':
            emptyHtml = '<div class="empty-state"><p>暂无照片</p><button id="add-photo-btn" class="btn primary-btn">上传照片</button></div>';
            break;
        case 'diary':
            emptyHtml = '<div class="empty-state"><p>暂无日常记录</p><button id="add-diary-btn" class="btn primary-btn">添加日记</button></div>';
            break;
    }
    
    panel.innerHTML = emptyHtml;
    
    // 重新绑定事件
    this.bindEvents();
};

/**
 * 计算宠物年龄
 * @param {string} birthDate - 出生日期
 * @returns {string} 格式化的年龄字符串
 */
PetManager.prototype.calculatePetAge = function(birthDate) {
    if (!birthDate) return '未知';
    
    const birth = new Date(birthDate);
    const now = new Date();
    
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    
    if (months < 0) {
        years--;
        months += 12;
    }
    
    if (years === 0) {
        return `${months}个月`;
    } else if (months === 0) {
        return `${years}岁`;
    } else {
        return `${years}岁${months}个月`;
    }
};

/**
 * 渲染个性标签
 * @param {Array} personality - 性格特点数组
 * @returns {string} HTML字符串
 */
PetManager.prototype.renderPersonalityTags = function(personality) {
    if (!personality || !Array.isArray(personality) || personality.length === 0) {
        return '<span class="tag-empty">暂无个性标签</span>';
    }
    
    return personality.map(tag => `<span class="personality-tag">${tag}</span>`).join('');
};

/**
 * 初始化体重图表
 * @param {Object} pet - 宠物数据
 */
PetManager.prototype.initWeightChart = function(pet) {
    // 简单的体重图表实现
    const chartContainer = document.querySelector('#weightChart');
    if (!chartContainer || !pet.growthRecords || pet.growthRecords.length === 0) return;
    
    // 提取体重数据和日期
    const sortedRecords = [...pet.growthRecords].sort((a, b) => new Date(a.date) - new Date(b.date));
    const dates = sortedRecords.map(record => record.date);
    const weights = sortedRecords.map(record => record.weight);
    
    // 简单的图表实现
    let chartHtml = '<div class="simple-chart">';
    chartHtml += '<div class="chart-labels">' + dates.map(date => `<span>${date}</span>`).join('') + '</div>';
    chartHtml += '<div class="chart-bars">';
    
    const maxWeight = Math.max(...weights);
    weights.forEach(weight => {
        const height = (weight / maxWeight) * 100;
        chartHtml += `<div class="chart-bar" style="height: ${height}%;" title="${weight}kg"></div>`;
    });
    
    chartHtml += '</div></div>';
    chartContainer.innerHTML = chartHtml;
};

/**
 * 添加成长记录
 */
PetManager.prototype.addGrowthRecord = function() {
    if (!this.currentPetId) return;
    
    const date = prompt('请输入记录日期（YYYY-MM-DD）:', new Date().toISOString().split('T')[0]);
    if (!date) return;
    
    const title = prompt('请输入记录标题:');
    if (!title) return;
    
    const description = prompt('请输入记录内容:');
    const weight = prompt('请输入当前体重(kg):');
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet) return;
    
    // 确保成长记录数组存在
    if (!pet.growthRecords) {
        pet.growthRecords = [];
    }
    
    // 添加新记录
    const newRecord = {
        id: Date.now().toString(),
        date: date,
        title: title,
        description: description || '',
        weight: weight ? parseFloat(weight) : null
    };
    
    pet.growthRecords.push(newRecord);
    
    // 保存数据
    this.savePets();
    
    // 重新渲染成长记录Tab
    this.renderGrowthTab(pet);
    
    // 显示成功提示
    alert('成长记录添加成功');
};

/**
 * 编辑成长记录
 * @param {string} recordId - 记录ID
 */
PetManager.prototype.editGrowthRecord = function(recordId) {
    if (!this.currentPetId) return;
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet || !pet.growthRecords) return;
    
    // 查找要编辑的记录
    const recordIndex = pet.growthRecords.findIndex(r => r.id === recordId);
    if (recordIndex === -1) return;
    
    const record = pet.growthRecords[recordIndex];
    
    const date = prompt('请输入记录日期（YYYY-MM-DD）:', record.date);
    if (date === null) return;
    
    const title = prompt('请输入记录标题:', record.title);
    if (title === null) return;
    
    const description = prompt('请输入记录内容:', record.description);
    const weight = prompt('请输入当前体重(kg):', record.weight || '');
    
    // 更新记录
    record.date = date;
    record.title = title;
    record.description = description || '';
    record.weight = weight ? parseFloat(weight) : null;
    
    // 保存数据
    this.savePets();
    
    // 重新渲染成长记录Tab
    this.renderGrowthTab(pet);
    
    // 显示成功提示
    alert('成长记录编辑成功');
};

/**
 * 删除成长记录
 * @param {string} recordId - 记录ID
 */
PetManager.prototype.deleteGrowthRecord = function(recordId) {
    if (!this.currentPetId) return;
    
    // 确认删除
    if (!confirm('确定要删除这条成长记录吗？')) return;
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet || !pet.growthRecords) return;
    
    // 查找要删除的记录并移除
    const initialLength = pet.growthRecords.length;
    pet.growthRecords = pet.growthRecords.filter(r => r.id !== recordId);
    
    // 如果记录被删除了
    if (pet.growthRecords.length < initialLength) {
        // 保存数据
        this.savePets();
        
        // 重新渲染成长记录Tab
        this.renderGrowthTab(pet);
        
        // 显示成功提示
        alert('成长记录删除成功');
    }
};

/**
 * 上传照片
 * @param {Event} e - 文件输入事件
 */
PetManager.prototype.uploadPhotos = function(e) {
    if (!this.currentPetId) return;
    
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet) return;
    
    // 确保照片数组存在
    if (!pet.photos) {
        pet.photos = [];
    }
    
    // 处理上传的文件（这里使用占位图，实际项目中应该上传到服务器）
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.type.startsWith('image/')) {
            // 生成随机ID
            const photoId = Date.now().toString() + '_' + i;
            
            // 使用Picsum作为占位图
            const randomId = Math.floor(Math.random() * 1000);
            const photoUrl = `https://picsum.photos/id/${randomId}/300/300`;
            
            // 添加到照片数组
            pet.photos.push({
                id: photoId,
                url: photoUrl,
                date: new Date().toISOString().split('T')[0],
                description: '',
                likes: 0,
                liked: false
            });
        }
    }
    
    // 保存数据
    this.savePets();
    
    // 重新渲染照片合集Tab
    this.renderPhotosTab(pet);
    
    // 清空文件输入
    e.target.value = '';
    
    // 显示成功提示
    alert(`成功上传了 ${files.length} 张照片`);
};

/**
 * 按年份筛选照片
 * @param {string} year - 年份
 */
PetManager.prototype.filterPhotosByYear = function(year) {
    if (!this.currentPetId) return;
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet || !pet.photos) return;
    
    // 筛选照片
    let filteredPhotos;
    if (year === 'all') {
        filteredPhotos = pet.photos;
    } else {
        filteredPhotos = pet.photos.filter(photo => 
            new Date(photo.date).getFullYear().toString() === year
        );
    }
    
    // 更新照片展示
    const gallery = document.querySelector('#photosGallery');
    if (!gallery) return;
    
    if (filteredPhotos.length > 0) {
        let galleryHtml = '';
        filteredPhotos.forEach(photo => {
            galleryHtml += `
                <div class="photo-item" data-photo-id="${photo.id}">
                    <img src="${photo.url}" alt="宠物照片" loading="lazy">
                    <div class="photo-overlay">
                        <div class="photo-date">${photo.date}</div>
                        <div class="photo-description">${photo.description || ''}</div>
                        <button class="photo-like-btn ${photo.liked ? 'liked' : ''}" data-photo-id="${photo.id}">
                            <i class="icon-heart"></i> ${photo.likes || 0}
                        </button>
                    </div>
                </div>
            `;
        });
        gallery.innerHTML = galleryHtml;
    } else {
        gallery.innerHTML = `
            <div class="empty-state">
                <p>该年份暂无照片</p>
            </div>
        `;
    }
};

/**
 * 切换照片点赞状态
 * @param {string} photoId - 照片ID
 */
PetManager.prototype.togglePhotoLike = function(photoId) {
    if (!this.currentPetId) return;
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet || !pet.photos) return;
    
    // 查找照片
    const photo = pet.photos.find(p => p.id === photoId);
    if (!photo) return;
    
    // 切换点赞状态
    if (photo.liked) {
        photo.likes = Math.max(0, (photo.likes || 0) - 1);
        photo.liked = false;
    } else {
        photo.likes = (photo.likes || 0) + 1;
        photo.liked = true;
    }
    
    // 保存数据
    this.savePets();
    
    // 更新点赞按钮
    const likeBtn = document.querySelector(`.photo-like-btn[data-photo-id="${photoId}"]`);
    if (likeBtn) {
        likeBtn.classList.toggle('liked', photo.liked);
        likeBtn.innerHTML = `<i class="icon-heart"></i> ${photo.likes || 0}`;
    }
};

/**
 * 全屏查看照片
 * @param {string} photoId - 照片ID
 */
PetManager.prototype.viewPhotoFullscreen = function(photoId) {
    if (!this.currentPetId) return;
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet || !pet.photos) return;
    
    // 查找照片
    const photo = pet.photos.find(p => p.id === photoId);
    if (!photo) return;
    
    // 创建全屏查看器
    const fullscreenViewer = document.createElement('div');
    fullscreenViewer.className = 'photo-fullscreen';
    fullscreenViewer.innerHTML = `
        <div class="photo-fullscreen-content">
            <button class="photo-fullscreen-close">×</button>
            <img src="${photo.url}" alt="全屏照片">
            <div class="photo-fullscreen-info">
                <div class="photo-fullscreen-date">${photo.date}</div>
                <div class="photo-fullscreen-description">${photo.description || '无描述'}</div>
                <div class="photo-fullscreen-likes">
                    <button class="photo-fullscreen-like ${photo.liked ? 'liked' : ''}" data-photo-id="${photoId}">
                        <i class="icon-heart"></i> ${photo.likes || 0}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // 添加到body
    document.body.appendChild(fullscreenViewer);
    
    // 添加关闭事件
    const closeBtn = fullscreenViewer.querySelector('.photo-fullscreen-close');
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(fullscreenViewer);
    });
    
    // 添加点赞事件
    const likeBtn = fullscreenViewer.querySelector('.photo-fullscreen-like');
    likeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.togglePhotoLike(photoId);
        likeBtn.classList.toggle('liked', photo.liked);
        likeBtn.innerHTML = `<i class="icon-heart"></i> ${photo.likes || 0}`;
    });
    
    // 点击外部关闭
    fullscreenViewer.addEventListener('click', (e) => {
        if (e.target === fullscreenViewer) {
            document.body.removeChild(fullscreenViewer);
        }
    });
};

/**
 * 渲染日历
 * @param {Array} diaryEntries - 日记条目数组
 * @returns {string} HTML字符串
 */
PetManager.prototype.renderCalendar = function(diaryEntries) {
    const year = this.currentYear;
    const month = this.currentMonth;
    
    // 获取当月第一天是星期几
    const firstDay = new Date(year, month - 1, 1).getDay();
    
    // 获取当月有多少天
    const daysInMonth = new Date(year, month, 0).getDate();
    
    // 获取上个月有多少天
    const daysInPrevMonth = new Date(year, month - 1, 0).getDate();
    
    let calendarHtml = `
        <div class="calendar-header">
            <div class="calendar-weekday">日</div>
            <div class="calendar-weekday">一</div>
            <div class="calendar-weekday">二</div>
            <div class="calendar-weekday">三</div>
            <div class="calendar-weekday">四</div>
            <div class="calendar-weekday">五</div>
            <div class="calendar-weekday">六</div>
        </div>
        <div class="calendar-days">
    `;
    
    // 添加上个月的日期
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = daysInPrevMonth - i;
        calendarHtml += `<div class="calendar-day other-month" data-day="${day}">${day}</div>`;
    }
    
    // 添加当月的日期
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const hasDiary = diaryEntries && diaryEntries.some(entry => entry.date === dateStr);
        const isToday = new Date().getFullYear() === year && 
                       new Date().getMonth() + 1 === month && 
                       new Date().getDate() === day;
        
        calendarHtml += `
            <div class="calendar-day ${isToday ? 'today' : ''} ${hasDiary ? 'has-diary' : ''}" data-day="${day}">
                <span class="day-number">${day}</span>
                ${hasDiary ? '<span class="diary-indicator"></span>' : ''}
            </div>
        `;
    }
    
    // 添加下个月的日期，补齐到6行
    const totalDays = firstDay + daysInMonth;
    const remainingDays = Math.ceil(totalDays / 7) * 7 - totalDays;
    
    for (let day = 1; day <= remainingDays; day++) {
        calendarHtml += `<div class="calendar-day other-month" data-day="${day}">${day}</div>`;
    }
    
    calendarHtml += `</div>`;
    
    return calendarHtml;
};

/**
 * 切换月份
 * @param {number} direction - 方向，-1为上一月，1为下一月
 */
PetManager.prototype.navigateMonth = function(direction) {
    this.currentMonth += direction;
    
    if (this.currentMonth < 1) {
        this.currentMonth = 12;
        this.currentYear--;
    } else if (this.currentMonth > 12) {
        this.currentMonth = 1;
        this.currentYear++;
    }
    
    // 重新渲染日记Tab
    if (this.currentPetId) {
        const pet = this.pets.find(p => p.id === this.currentPetId);
        if (pet) {
            this.renderDiaryTab(pet);
        }
    }
};

/**
 * 查看特定日期的日记
 * @param {number} year - 年份
 * @param {number} month - 月份
 * @param {number} day - 日期
 */
PetManager.prototype.viewDayDiary = function(year, month, day) {
    if (!this.currentPetId) return;
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet || !pet.diary) return;
    
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    // 更新日历导航标题
    const calendarHeader = document.querySelector('.calendar-nav h3');
    if (calendarHeader) {
        calendarHeader.textContent = `${year}年${month}月`;
    }
    
    // 更新日记列表标题
    const diarySectionHeader = document.querySelector('.diary-section-header h3');
    if (diarySectionHeader) {
        diarySectionHeader.textContent = dateStr;
    }
    
    // 查找当天的日记
    const dayDiary = pet.diary.find(entry => entry.date === dateStr);
    
    // 更新日记列表
    const diaryList = document.querySelector('#diaryList');
    if (!diaryList) return;
    
    if (dayDiary) {
        diaryList.innerHTML = this.renderDiaryEntry(dayDiary);
    } else {
        diaryList.innerHTML = `
            <div id="emptyDiaryState" class="empty-state">
                <p>该日期没有日记，点击上方按钮添加日记吧！</p>
            </div>
        `;
    }
};

/**
 * 添加日记条目
 */
PetManager.prototype.addDiaryEntry = function() {
    if (!this.currentPetId) return;
    
    const date = prompt('请输入日期（YYYY-MM-DD）:', new Date().toISOString().split('T')[0]);
    if (!date) return;
    
    const title = prompt('请输入标题:');
    if (!title) return;
    
    const content = prompt('请输入内容:');
    const tagsInput = prompt('请输入标签（用逗号分隔）:');
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet) return;
    
    // 确保日记数组存在
    if (!pet.diary) {
        pet.diary = [];
    }
    
    // 解析标签
    const tags = tagsInput ? tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag) : [];
    
    // 添加新日记
    const newDiary = {
        id: Date.now().toString(),
        date: date,
        title: title,
        content: content || '',
        tags: tags
    };
    
    pet.diary.push(newDiary);
    
    // 保存数据
    this.savePets();
    
    // 重新渲染日记Tab
    this.renderDiaryTab(pet);
    
    // 切换到当天的日记
    const dateParts = date.split('-');
    this.currentYear = parseInt(dateParts[0]);
    this.currentMonth = parseInt(dateParts[1]);
    
    // 显示成功提示
    alert('日记添加成功');
};

/**
 * 编辑日记条目
 * @param {string} diaryId - 日记ID
 */
PetManager.prototype.editDiaryEntry = function(diaryId) {
    if (!this.currentPetId) return;
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet || !pet.diary) return;
    
    // 查找要编辑的日记
    const diaryIndex = pet.diary.findIndex(d => d.id === diaryId);
    if (diaryIndex === -1) return;
    
    const diary = pet.diary[diaryIndex];
    
    const date = prompt('请输入日期（YYYY-MM-DD）:', diary.date);
    if (date === null) return;
    
    const title = prompt('请输入标题:', diary.title);
    if (title === null) return;
    
    const content = prompt('请输入内容:', diary.content);
    const tagsInput = prompt('请输入标签（用逗号分隔）:', diary.tags.join(', '));
    
    // 解析标签
    const tags = tagsInput ? tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag) : [];
    
    // 更新日记
    diary.date = date;
    diary.title = title;
    diary.content = content || '';
    diary.tags = tags;
    
    // 保存数据
    this.savePets();
    
    // 重新渲染日记Tab
    this.renderDiaryTab(pet);
    
    // 切换到当天的日记
    const dateParts = date.split('-');
    this.currentYear = parseInt(dateParts[0]);
    this.currentMonth = parseInt(dateParts[1]);
    
    // 显示成功提示
    alert('日记编辑成功');
};

/**
 * 删除日记条目
 * @param {string} diaryId - 日记ID
 */
PetManager.prototype.deleteDiaryEntry = function(diaryId) {
    if (!this.currentPetId) return;
    
    // 确认删除
    if (!confirm('确定要删除这篇日记吗？')) return;
    
    // 查找当前宠物
    const pet = this.pets.find(p => p.id === this.currentPetId);
    if (!pet || !pet.diary) return;
    
    // 查找要删除的日记并移除
    const initialLength = pet.diary.length;
    pet.diary = pet.diary.filter(d => d.id !== diaryId);
    
    // 如果日记被删除了
    if (pet.diary.length < initialLength) {
        // 保存数据
        this.savePets();
        
        // 重新渲染日记Tab
        this.renderDiaryTab(pet);
        
        // 显示成功提示
        alert('日记删除成功');
    }
};

/**
 * 渲染日记条目
 * @param {Object} diary - 日记数据
 * @returns {string} HTML字符串
 */
PetManager.prototype.renderDiaryEntry = function(diary) {
    return `
        <div class="diary-item" data-diary-id="${diary.id}">
            <div class="diary-date">${diary.date}</div>
            <div class="diary-title">${diary.title}</div>
            <div class="diary-content-text">${diary.content}</div>
            <div class="diary-tags">
                ${diary.tags.map(tag => `<span class="diary-tag">${tag}</span>`).join('')}
            </div>
            <div class="diary-actions">
                <button class="btn btn-sm btn-secondary diary-edit-btn" data-diary-id="${diary.id}">编辑</button>
                <button class="btn btn-sm btn-danger diary-delete-btn" data-diary-id="${diary.id}">删除</button>
            </div>
        </div>
    `;
};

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