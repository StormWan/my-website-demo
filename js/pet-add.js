/**
 * 宠物添加页面脚本
 * 处理宠物添加表单的交互和数据保存
 */

/**
 * 初始化添加宠物页面
 */
function initPetAddPage() {
    // 加载组件
    loadComponents();
    
    // 获取DOM元素
    const petAddForm = document.getElementById('petAddForm');
    const petAvatar = document.getElementById('petAvatar');
    const avatarPreview = document.getElementById('avatarPreview');
    const cancelAddBtn = document.getElementById('cancelAddBtn');
    
    // 绑定头像上传预览事件
    if (petAvatar && avatarPreview) {
        petAvatar.addEventListener('change', handleAvatarUpload);
    }
    
    // 绑定表单提交事件
    if (petAddForm) {
        petAddForm.addEventListener('submit', handleAddPet);
    }
    
    // 绑定取消按钮事件
    if (cancelAddBtn) {
        cancelAddBtn.addEventListener('click', () => {
            window.location.href = 'pets.html';
        });
    }
}

/**
 * 处理头像上传预览
 */
function handleAvatarUpload(event) {
    const file = event.target.files[0];
    if (file) {
        // 检查文件类型
        if (!file.type.match('image.*')) {
            alert('请选择有效的图片文件');
            return;
        }
        
        // 检查文件大小（限制10MB）
        if (file.size > 10 * 1024 * 1024) {
            alert('图片文件大小不能超过10MB');
            return;
        }
        
        // 读取文件并显示预览
        const reader = new FileReader();
        reader.onload = function(e) {
            const avatarPreview = document.getElementById('avatarPreview');
            if (avatarPreview) {
                avatarPreview.src = e.target.result;
            }
        };
        reader.readAsDataURL(file);
    }
}

/**
 * 处理添加宠物表单提交
 */
function handleAddPet(event) {
    event.preventDefault();
    
    // 获取表单数据
    const petName = document.getElementById('petName').value.trim();
    const petType = document.getElementById('petType').value;
    const petBreed = document.getElementById('petBreed').value.trim();
    const petGender = document.getElementById('petGender').value;
    const petBirthday = document.getElementById('petBirthday').value;
    const petColor = document.getElementById('petColor').value.trim();
    const petWeight = parseFloat(document.getElementById('petWeight').value);
    const petPersonality = document.getElementById('petPersonality').value;
    const avatarSrc = document.getElementById('avatarPreview').src;
    
    // 验证表单数据
    if (!petName) {
        alert('请输入宠物名称');
        document.getElementById('petName').focus();
        return;
    }
    
    if (!petBirthday) {
        alert('请选择宠物出生日期');
        document.getElementById('petBirthday').focus();
        return;
    }
    
    if (isNaN(petWeight) || petWeight <= 0) {
        alert('请输入有效的体重');
        document.getElementById('petWeight').focus();
        return;
    }
    
    // 解析性格特点
    const personalityTags = petPersonality 
        ? petPersonality.split(',').map(tag => tag.trim()).filter(tag => tag)
        : [];
    
    // 创建新宠物对象
    const newPet = {
        id: Date.now().toString(), // 生成唯一ID
        name: petName,
        type: petType,
        breed: petBreed,
        gender: petGender,
        birthday: petBirthday,
        color: petColor,
        weight: petWeight,
        personality: personalityTags,
        avatar: avatarSrc,
        growthRecords: [],
        photos: [],
        diary: []
    };
    
    // 保存宠物数据到localStorage
    savePetData(newPet);
    
    // 显示成功提示并返回宠物列表页
    alert('宠物添加成功！');
    window.location.href = 'pets.html';
}

/**
 * 保存宠物数据到localStorage
 */
function savePetData(newPet) {
    try {
        const storageKey = 'my-website-pets';
        
        // 从localStorage获取现有宠物数据
        const storedPets = localStorage.getItem(storageKey);
        const pets = storedPets ? JSON.parse(storedPets) : [];
        
        // 添加新宠物
        pets.push(newPet);
        
        // 保存更新后的数据
        localStorage.setItem(storageKey, JSON.stringify(pets));
    } catch (error) {
        console.error('保存宠物数据失败:', error);
        alert('保存宠物数据失败，请重试');
    }
}

/**
 * 加载页面组件
 */
function loadComponents() {
    // 尝试加载导航栏和页脚
    try {
        // 使用组件加载器或直接创建备用导航栏
        const navbarContainer = document.getElementById('navbar-container');
        const footerContainer = document.getElementById('footer-container');
        
        if (navbarContainer) {
            navbarContainer.innerHTML = createBackupNavbar();
        }
        
        if (footerContainer) {
            footerContainer.innerHTML = createBackupFooter();
        }
    } catch (error) {
        console.error('加载组件失败:', error);
    }
}

/**
 * 创建备用导航栏HTML
 */
function createBackupNavbar() {
    return `
    <nav class="navbar">
        <div class="container">
            <div class="navbar-brand">
                <a href="../index.html"><i class="fas fa-home"></i> 我的个人网站</a>
            </div>
            <div class="navbar-menu">
                <a href="../pages/pets.html" class="nav-item active">
                    <i class="fas fa-paw"></i> 宠物
                </a>
                <a href="../pages/books.html" class="nav-item">
                    <i class="fas fa-book"></i> 读书
                </a>
                <a href="../pages/hobbies.html" class="nav-item">
                    <i class="fas fa-paint-brush"></i> 爱好
                </a>
                <a href="../pages/journey.html" class="nav-item">
                    <i class="fas fa-map-marked-alt"></i> 旅程
                </a>
            </div>
        </div>
    </nav>
    `;
}

/**
 * 创建备用页脚HTML
 */
function createBackupFooter() {
    return `
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-info">
                    <h3>关于我</h3>
                    <p>欢迎访问我的个人网站，这里记录了我的生活点滴、兴趣爱好和旅行足迹。</p>
                </div>
                <div class="footer-links">
                    <h3>快速链接</h3>
                    <ul>
                        <li><a href="../index.html">首页</a></li>
                        <li><a href="../pages/pets.html">宠物</a></li>
                        <li><a href="../pages/books.html">读书</a></li>
                        <li><a href="../pages/hobbies.html">爱好</a></li>
                        <li><a href="../pages/journey.html">旅程</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-copyright">
                <p>&copy; ${new Date().getFullYear()} 我的个人网站. 保留所有权利.</p>
            </div>
        </div>
    </footer>
    `;
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initPetAddPage();
});