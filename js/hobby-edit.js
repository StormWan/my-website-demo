/**
 * 兴趣爱好编辑页面模块
 * 提供添加和编辑兴趣爱好的功能
 */
class HobbyEditPage {
    constructor() {
        // 初始化变量
        this.hobbies = [];
        this.hobbyId = null;
        this.isEditMode = false;
        
        // DOM 元素引用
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
        this.$pageTitle = document.querySelector('#page-title');
        this.$toastNotification = document.querySelector('#toastNotification');
        
        // 数据存储键名
        this.storageKey = 'my-website-hobbies';
    }

    /**
     * 初始化页面
     */
    init() {
        // 加载数据
        this.loadHobbies();
        
        // 检查是否为编辑模式
        this.checkEditMode();
        
        // 绑定事件
        this.bindEvents();
    }

    /**
     * 加载兴趣爱好数据
     */
    loadHobbies() {
        try {
            const storedHobbies = localStorage.getItem(this.storageKey);
            this.hobbies = storedHobbies ? JSON.parse(storedHobbies) : [];
        } catch (error) {
            console.error('加载兴趣爱好数据失败:', error);
            this.hobbies = [];
        }
    }

    /**
     * 检查是否为编辑模式
     */
    checkEditMode() {
        const urlParams = new URLSearchParams(window.location.search);
        this.hobbyId = urlParams.get('id');
        this.isEditMode = !!this.hobbyId;
        
        if (this.isEditMode) {
            this.$pageTitle.textContent = '编辑兴趣爱好';
            this.loadHobbyData();
        } else {
            this.$pageTitle.textContent = '添加兴趣爱好';
            this.setDefaultValues();
        }
    }

    /**
     * 设置默认值（添加模式）
     */
    setDefaultValues() {
        // 设置默认日期为今天
        const today = new Date().toISOString().split('T')[0];
        this.$hobbyStartDate.value = today;
        
        // 设置默认图标
        this.$hobbyIconOptions.forEach(option => option.classList.remove('active'));
        const defaultIcon = this.$hobbyIconOptions[0];
        defaultIcon.classList.add('active');
        this.$hobbyIconValue.value = defaultIcon.dataset.icon;
    }

    /**
     * 加载兴趣爱好数据（编辑模式）
     */
    loadHobbyData() {
        const hobby = this.hobbies.find(h => h.id === this.hobbyId);
        if (!hobby) {
            this.showToast('未找到该兴趣爱好');
            // 延迟跳转回列表页面
            setTimeout(() => {
                window.location.href = 'hobbies.html';
            }, 2000);
            return;
        }
        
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
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // 表单提交事件
        this.$hobbyForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveHobby();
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
    }

    /**
     * 保存兴趣爱好数据
     */
    saveHobby() {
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
            image: this.$hobbyImagePreview.src
        };
        
        // 验证表单数据
        if (!hobbyData.name) {
            this.showToast('请输入兴趣名称');
            this.$hobbyName.focus();
            return;
        }
        
        if (!hobbyData.startDate) {
            this.showToast('请选择开始时间');
            this.$hobbyStartDate.focus();
            return;
        }
        
        if (this.isEditMode) {
            // 更新现有兴趣爱好
            const hobbyIndex = this.hobbies.findIndex(h => h.id === this.hobbyId);
            if (hobbyIndex !== -1) {
                // 保留现有数据中的统计信息
                hobbyData.hoursSpent = this.hobbies[hobbyIndex].hoursSpent || 0;
                hobbyData.achievements = this.hobbies[hobbyIndex].achievements || 0;
                
                // 更新兴趣爱好数据
                this.hobbies[hobbyIndex] = { ...hobbyData, id: this.hobbyId };
            }
        } else {
            // 添加新兴趣爱好
            const newHobby = {
                ...hobbyData,
                id: Date.now().toString(), // 生成唯一ID
                hoursSpent: 0,
                achievements: 0
            };
            this.hobbies.push(newHobby);
        }
        
        // 保存数据
        this.saveHobbies();
        
        // 显示成功提示
        this.showToast(this.isEditMode ? '兴趣爱好更新成功' : '兴趣爱好添加成功');
        
        // 延迟跳转回列表页面
        setTimeout(() => {
            window.location.href = 'hobbies.html';
        }, 2000);
    }

    /**
     * 保存兴趣爱好数据到本地存储
     */
    saveHobbies() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.hobbies));
        } catch (error) {
            console.error('保存兴趣爱好数据失败:', error);
            this.showToast('保存失败，请重试');
        }
    }

    /**
     * 显示Toast通知
     */
    showToast(message) {
        if (this.$toastNotification) {
            this.$toastNotification.textContent = message;
            this.$toastNotification.classList.add('show');
            
            setTimeout(() => {
                this.$toastNotification.classList.remove('show');
            }, 3000);
        } else {
            alert(message);
        }
    }
}

/**
 * 页面加载完成后初始化
 */
document.addEventListener('DOMContentLoaded', function() {
    const hobbyEditPage = new HobbyEditPage();
    hobbyEditPage.init();
    
    // 将实例挂载到window对象，方便调试
    window.hobbyEditPage = hobbyEditPage;
});