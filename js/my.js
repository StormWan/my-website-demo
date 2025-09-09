/**
 * 我的页面功能实现
 * 负责个人信息的加载、编辑、保存和统计数据的显示
 */

class UserProfile {
    constructor() {
        // DOM元素引用
        this.nicknameInput = document.getElementById('nickname');
        this.birthdayInput = document.getElementById('birthday');
        this.cityInput = document.getElementById('city');
        this.bioTextarea = document.getElementById('bio');
        this.avatarImage = document.querySelector('.avatar');
        this.avatarUpload = document.getElementById('avatarUpload');
        this.avatarUploadOverlay = document.querySelector('.avatar-upload-overlay');
        
        // 按钮元素
        this.editBtn = document.getElementById('editBtn');
        this.saveBtn = document.getElementById('saveBtn');
        this.cancelBtn = document.getElementById('cancelBtn');
        
        // 统计元素
        this.tripsCountEl = document.getElementById('tripsCount');
        this.photosCountEl = document.getElementById('photosCount');
        this.booksCountEl = document.getElementById('booksCount');
        
        // 初始化用户信息
        this.userInfo = null;
        this.originalInfo = null;
        
        // 绑定事件
        this.bindEvents();
        
        // 加载用户信息
        this.loadUserInfo();
        
        // 更新统计数据
        this.updateStats();
    }
    
    /**
     * 绑定DOM事件
     */
    bindEvents() {
        // 编辑按钮点击事件
        this.editBtn.addEventListener('click', () => this.toggleEditMode(true));
        
        // 保存按钮点击事件
        this.saveBtn.addEventListener('click', () => this.saveUserInfo());
        
        // 取消按钮点击事件
        this.cancelBtn.addEventListener('click', () => this.cancelEdit());
        
        // 头像上传事件
        this.avatarUploadOverlay.addEventListener('click', () => {
            if (this.editBtn.disabled) {
                this.avatarUpload.click();
            }
        });
        
        // 文件选择变化事件
        this.avatarUpload.addEventListener('change', (e) => this.handleAvatarUpload(e));
        
        // 输入框变化事件
        const inputs = [this.nicknameInput, this.birthdayInput, this.cityInput, this.bioTextarea];
        inputs.forEach(input => {
            input.addEventListener('input', () => this.checkChanges());
        });
    }
    
    /**
     * 加载用户信息
     */
    loadUserInfo() {
        try {
            this.userInfo = StorageManager.getItem(StorageManager.KEYS.USER_INFO, {
                nickname: '超级无敌小湾娘',
                birthday: '',
                city: '广州',
                bio: '开心最重要！',
                avatar: '../assets/images/head.jpg'
            });
            
            // 保存原始信息，用于取消编辑时恢复
            this.originalInfo = { ...this.userInfo };
            
            // 更新表单显示
            this.updateFormDisplay();
        } catch (error) {
            console.error('加载用户信息失败:', error);
        }
    }
    
    /**
     * 更新表单显示
     */
    updateFormDisplay() {
        if (!this.userInfo) return;
        
        this.nicknameInput.value = this.userInfo.nickname || '';
        this.birthdayInput.value = this.userInfo.birthday || '';
        this.cityInput.value = this.userInfo.city || '';
        this.bioTextarea.value = this.userInfo.bio || '';
        
        // 设置头像
        if (this.userInfo.avatar) {
            this.avatarImage.src = this.userInfo.avatar;
        }
        
        // 初始化时禁用输入
        this.toggleFormInputs(false);
    }
    
    /**
     * 切换编辑模式
     * @param {boolean} isEditMode - 是否进入编辑模式
     */
    toggleEditMode(isEditMode) {
        this.toggleFormInputs(isEditMode);
        
        // 更新按钮状态
        this.editBtn.disabled = isEditMode;
        this.saveBtn.disabled = true; // 初始禁用，等待输入变化
        this.cancelBtn.disabled = !isEditMode;
        
        // 更新头像上传覆盖层样式
        this.avatarUploadOverlay.style.display = isEditMode ? 'flex' : 'none';
    }
    
    /**
     * 切换表单输入框的可用状态
     * @param {boolean} isEnabled - 是否启用输入框
     */
    toggleFormInputs(isEnabled) {
        this.nicknameInput.disabled = !isEnabled;
        this.birthdayInput.disabled = !isEnabled;
        this.cityInput.disabled = !isEnabled;
        this.bioTextarea.disabled = !isEnabled;
    }
    
    /**
     * 检查表单是否有变化
     */
    checkChanges() {
        const hasChanges = 
            this.nicknameInput.value !== this.originalInfo.nickname ||
            this.birthdayInput.value !== this.originalInfo.birthday ||
            this.cityInput.value !== this.originalInfo.city ||
            this.bioTextarea.value !== this.originalInfo.bio;
        
        this.saveBtn.disabled = !hasChanges;
    }
    
    /**
     * 保存用户信息
     */
    saveUserInfo() {
        try {
            // 更新用户信息
            this.userInfo = {
                nickname: this.nicknameInput.value.trim(),
                birthday: this.birthdayInput.value,
                city: this.cityInput.value.trim(),
                bio: this.bioTextarea.value.trim(),
                avatar: this.userInfo.avatar
            };
            
            // 保存到localStorage
            const success = StorageManager.setItem(StorageManager.KEYS.USER_INFO, this.userInfo);
            
            if (success) {
                // 更新原始信息
                this.originalInfo = { ...this.userInfo };
                
                // 退出编辑模式
                this.toggleEditMode(false);
                
                // 显示成功提示
                alert('个人信息保存成功！');
            } else {
                alert('保存失败，请重试！');
            }
        } catch (error) {
            console.error('保存用户信息失败:', error);
            alert('保存失败，请重试！');
        }
    }
    
    /**
     * 取消编辑
     */
    cancelEdit() {
        // 恢复原始信息
        this.userInfo = { ...this.originalInfo };
        
        // 更新表单显示
        this.updateFormDisplay();
        
        // 退出编辑模式
        this.toggleEditMode(false);
    }
    
    /**
     * 处理头像上传
     * @param {Event} e - 文件选择事件
     */
    handleAvatarUpload(e) {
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
            // 更新头像显示
            this.avatarImage.src = event.target.result;
            
            // 更新用户信息中的头像
            this.userInfo.avatar = event.target.result;
            
            // 启用保存按钮
            this.saveBtn.disabled = false;
        };
        reader.readAsDataURL(file);
        
        // 清空文件输入，以便重复选择同一文件
        this.avatarUpload.value = '';
    }
    
    /**
     * 更新统计数据
     */
    updateStats() {
        try {
            // 获取旅行数据
            const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
            this.tripsCountEl.textContent = trips.length;
            
            // 获取照片数据
            const photos = StorageManager.getItem(StorageManager.KEYS.PHOTOS, []);
            this.photosCountEl.textContent = photos.length;
            
            // 获取读书数据
            const books = StorageManager.getItem(StorageManager.KEYS.BOOKS, []);
            this.booksCountEl.textContent = books.length;
        } catch (error) {
            console.error('更新统计数据失败:', error);
        }
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 加载导航栏和页脚组件
    ComponentLoader.loadNavbar().catch(err => console.error('加载导航栏失败:', err));
    ComponentLoader.loadFooter().catch(err => console.error('加载页脚失败:', err));
    
    // 初始化用户个人资料功能
    new UserProfile();
});