/**
 * 兴趣爱好详情页面模块
 * 显示兴趣爱好的详细信息和提供编辑、删除等操作
 */
class HobbyDetailPage {
    constructor() {
        // 初始化变量
        this.hobbies = [];
        this.hobbyId = null;
        this.currentHobby = null;
        
        // DOM 元素引用
        this.$hobbyDetailContent = document.querySelector('#hobby-detail-content');
        this.$loadingState = document.querySelector('#loading-state');
        this.$editHobbyBtn = document.querySelector('#edit-hobby-btn');
        this.$deleteHobbyBtn = document.querySelector('#delete-hobby-btn');
        this.$toastNotification = document.querySelector('#toastNotification');
        
        // 数据存储键名
        this.storageKey = 'my-website-hobbies';
    }

    /**
     * 初始化页面
     */
    init() {
        // 从URL获取兴趣爱好ID
        this.getHobbyIdFromUrl();
        
        // 加载数据
        this.loadHobbies();
        
        // 绑定事件
        this.bindEvents();
    }

    /**
     * 从URL获取兴趣爱好ID
     */
    getHobbyIdFromUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        this.hobbyId = urlParams.get('id');
        
        if (!this.hobbyId) {
            this.showToast('未找到兴趣爱好ID');
            // 延迟跳转回列表页面
            setTimeout(() => {
                window.location.href = 'hobbies.html';
            }, 2000);
        }
    }

    /**
     * 加载兴趣爱好数据
     */
    loadHobbies() {
        try {
            const storedHobbies = localStorage.getItem(this.storageKey);
            this.hobbies = storedHobbies ? JSON.parse(storedHobbies) : [];
            
            // 查找当前兴趣爱好
            this.currentHobby = this.hobbies.find(h => h.id === this.hobbyId);
            
            if (this.currentHobby) {
                // 渲染详情
                this.renderHobbyDetail();
            } else {
                this.showToast('未找到该兴趣爱好');
                this.renderNotFound();
                // 延迟跳转回列表页面
                setTimeout(() => {
                    window.location.href = 'hobbies.html';
                }, 2000);
            }
        } catch (error) {
            console.error('加载兴趣爱好数据失败:', error);
            this.showToast('加载数据失败，请重试');
            this.renderNotFound();
        } finally {
            // 隐藏加载状态
            this.hideLoading();
        }
    }

    /**
     * 渲染兴趣爱好详情
     */
    renderHobbyDetail() {
        if (!this.currentHobby) return;
        
        // 创建技能星级
        const skillStars = [];
        for (let i = 1; i <= 5; i++) {
            skillStars.push(`<i class="skill-star ${i <= this.currentHobby.skillLevel ? 'active' : ''} fas fa-star"></i>`);
        }
        
        // 渲染详情内容
        this.$hobbyDetailContent.innerHTML = `
            <div class="hobby-detail-header">
                <img src="${this.currentHobby.image}" alt="${this.currentHobby.name}" class="hobby-detail-image">
                <div class="hobby-detail-info">
                    <h2 class="hobby-detail-title">${this.currentHobby.name}</h2>
                    <div class="hobby-detail-meta">
                        <span class="hobby-category-badge">${this.currentHobby.categoryName}</span>
                        <span class="hobby-status-badge ${this.currentHobby.status}">${this.currentHobby.statusName}</span>
                    </div>
                    <div class="hobby-detail-meta">
                        <span><i class="fas fa-calendar-alt"></i> ${this.currentHobby.startDate}</span>
                    </div>
                    <div class="skill-level" style="margin-top: 10px;">
                        <span>技能水平：</span>${skillStars.join('')}
                    </div>
                </div>
            </div>
            <div class="hobby-detail-description">
                <h3>兴趣描述</h3>
                <p>${this.currentHobby.description}</p>
            </div>
            <div class="hobby-detail-stats">
                <h3>统计数据</h3>
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">${this.currentHobby.hoursSpent}</div>
                            <div class="stat-label">投入小时</div>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-trophy"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">${this.currentHobby.achievements}</div>
                            <div class="stat-label">成就次数</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="hobby-detail-actions">
                <h3>相关操作</h3>
                <div class="action-buttons">
                    <button id="record-achievement-btn" class="btn secondary-btn">
                        <i class="fas fa-trophy mr-2"></i>记录成就
                    </button>
                    <button id="update-hours-btn" class="btn secondary-btn">
                        <i class="fas fa-clock mr-2"></i>更新时长
                    </button>
                </div>
            </div>
        `;
        
        // 重新绑定新增的操作按钮事件
        this.bindDetailActions();
    }

    /**
     * 渲染未找到页面
     */
    renderNotFound() {
        this.$hobbyDetailContent.innerHTML = `
            <div class="not-found">
                <i class="fas fa-search"></i>
                <h3>未找到该兴趣爱好</h3>
                <p>可能是兴趣爱好已被删除或ID不正确</p>
            </div>
        `;
    }

    /**
     * 隐藏加载状态
     */
    hideLoading() {
        if (this.$loadingState) {
            this.$loadingState.style.display = 'none';
        }
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // 编辑按钮点击事件
        if (this.$editHobbyBtn) {
            this.$editHobbyBtn.addEventListener('click', () => {
                this.navigateToEdit();
            });
        }
        
        // 删除按钮点击事件
        if (this.$deleteHobbyBtn) {
            this.$deleteHobbyBtn.addEventListener('click', () => {
                this.confirmDelete();
            });
        }
    }

    /**
     * 绑定详情页面的操作按钮事件
     */
    bindDetailActions() {
        const recordAchievementBtn = document.querySelector('#record-achievement-btn');
        const updateHoursBtn = document.querySelector('#update-hours-btn');
        
        if (recordAchievementBtn) {
            recordAchievementBtn.addEventListener('click', () => {
                this.recordAchievement();
            });
        }
        
        if (updateHoursBtn) {
            updateHoursBtn.addEventListener('click', () => {
                this.updateHours();
            });
        }
    }

    /**
     * 导航到编辑页面
     */
    navigateToEdit() {
        window.location.href = `hobby-edit.html?id=${this.hobbyId}`;
    }

    /**
     * 确认删除
     */
    confirmDelete() {
        if (confirm('您确定要删除这个兴趣爱好吗？此操作无法撤销。')) {
            this.deleteHobby();
        }
    }

    /**
     * 删除兴趣爱好
     */
    deleteHobby() {
        try {
            // 从数组中移除兴趣爱好
            const hobbyIndex = this.hobbies.findIndex(h => h.id === this.hobbyId);
            if (hobbyIndex !== -1) {
                this.hobbies.splice(hobbyIndex, 1);
            }
            
            // 保存数据
            localStorage.setItem(this.storageKey, JSON.stringify(this.hobbies));
            
            this.showToast('兴趣爱好删除成功');
            
            // 延迟跳转回列表页面
            setTimeout(() => {
                window.location.href = 'hobbies.html';
            }, 2000);
        } catch (error) {
            console.error('删除兴趣爱好失败:', error);
            this.showToast('删除失败，请重试');
        }
    }

    /**
     * 记录成就
     */
    recordAchievement() {
        try {
            if (this.currentHobby) {
                this.currentHobby.achievements = (this.currentHobby.achievements || 0) + 1;
                
                // 更新数组中的数据
                const hobbyIndex = this.hobbies.findIndex(h => h.id === this.hobbyId);
                if (hobbyIndex !== -1) {
                    this.hobbies[hobbyIndex] = this.currentHobby;
                }
                
                // 保存数据
                localStorage.setItem(this.storageKey, JSON.stringify(this.hobbies));
                
                this.showToast('成就记录成功');
                
                // 重新渲染详情
                this.renderHobbyDetail();
            }
        } catch (error) {
            console.error('记录成就失败:', error);
            this.showToast('记录失败，请重试');
        }
    }

    /**
     * 更新时长
     */
    updateHours() {
        try {
            const hoursInput = prompt('请输入新增的投入小时数：', '1');
            if (hoursInput === null) return; // 用户取消
            
            const hours = parseFloat(hoursInput);
            if (isNaN(hours) || hours <= 0) {
                this.showToast('请输入有效的小时数');
                return;
            }
            
            if (this.currentHobby) {
                this.currentHobby.hoursSpent = (this.currentHobby.hoursSpent || 0) + hours;
                
                // 更新数组中的数据
                const hobbyIndex = this.hobbies.findIndex(h => h.id === this.hobbyId);
                if (hobbyIndex !== -1) {
                    this.hobbies[hobbyIndex] = this.currentHobby;
                }
                
                // 保存数据
                localStorage.setItem(this.storageKey, JSON.stringify(this.hobbies));
                
                this.showToast('时长更新成功');
                
                // 重新渲染详情
                this.renderHobbyDetail();
            }
        } catch (error) {
            console.error('更新时长失败:', error);
            this.showToast('更新失败，请重试');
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
    const hobbyDetailPage = new HobbyDetailPage();
    hobbyDetailPage.init();
    
    // 将实例挂载到window对象，方便调试
    window.hobbyDetailPage = hobbyDetailPage;
});