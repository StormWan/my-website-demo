/**
 * 兴趣爱好删除确认页面模块
 * 处理兴趣爱好的删除确认逻辑
 */
class HobbyDeletePage {
    constructor() {
        // 初始化变量
        this.hobbies = [];
        this.hobbyId = null;
        this.hobbyName = null;
        
        // DOM 元素引用
        this.$cancelDeleteBtn = document.querySelector('#cancel-delete-btn');
        this.$confirmDeleteBtn = document.querySelector('#confirm-delete-btn');
        this.$deleteConfirmText = document.querySelector('#delete-confirm-text');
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
            const currentHobby = this.hobbies.find(h => h.id === this.hobbyId);
            
            if (currentHobby) {
                this.hobbyName = currentHobby.name;
                // 更新确认文本，显示兴趣爱好名称
                this.updateConfirmText();
            } else {
                this.showToast('未找到该兴趣爱好');
                // 延迟跳转回列表页面
                setTimeout(() => {
                    window.location.href = 'hobbies.html';
                }, 2000);
            }
        } catch (error) {
            console.error('加载兴趣爱好数据失败:', error);
            this.showToast('加载数据失败，请重试');
        }
    }

    /**
     * 更新确认文本
     */
    updateConfirmText() {
        if (this.$deleteConfirmText && this.hobbyName) {
            this.$deleteConfirmText.textContent = 
                `您确定要删除兴趣爱好 "${this.hobbyName}" 吗？此操作无法撤销。`;
        }
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // 取消删除按钮点击事件
        if (this.$cancelDeleteBtn) {
            this.$cancelDeleteBtn.addEventListener('click', () => {
                // 检查是否有来源页面
                const urlParams = new URLSearchParams(window.location.search);
                const fromDetail = urlParams.get('fromDetail') === 'true';
                
                if (fromDetail) {
                    // 从详情页过来的，返回详情页
                    window.location.href = `hobby-detail.html?id=${this.hobbyId}`;
                } else {
                    // 从列表页过来的，返回列表页
                    window.location.href = 'hobbies.html';
                }
            });
        }
        
        // 确认删除按钮点击事件
        if (this.$confirmDeleteBtn) {
            this.$confirmDeleteBtn.addEventListener('click', () => {
                this.deleteHobby();
            });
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
    const hobbyDeletePage = new HobbyDeletePage();
    hobbyDeletePage.init();
    
    // 将实例挂载到window对象，方便调试
    window.hobbyDeletePage = hobbyDeletePage;
});