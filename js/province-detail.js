/**
 * 旅程详情页JavaScript
 * 实现省份旅程的详细信息展示和管理
 */

// 当前省份名称
let currentProvince = '';
// 当前旅程数据
let currentTrip = null;
// 所有旅程数据
let allTrips = [];
// 当前照片索引（用于照片查看器）
let currentPhotoIndex = 0;

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 从URL获取省份参数
    currentProvince = getProvinceFromUrl();
    
    // 如果没有省份参数，返回旅程列表页
    if (!currentProvince) {
        window.location.href = 'journey.html';
        return;
    }
    
    // 加载旅程数据
    loadTripData();
    
    // 绑定事件监听器
    bindEventListeners();
});

/**
 * 从URL获取省份名称
 * @returns {string} 省份名称
 */
function getProvinceFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const province = urlParams.get('province');
    return province ? decodeURIComponent(province) : '';
}

/**
 * 加载旅程数据
 */
function loadTripData() {
    try {
        // 从localStorage获取所有旅程数据
        allTrips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
        
        // 查找当前省份的旅程数据
        currentTrip = allTrips.find(trip => trip.province === currentProvince);
        
        // 如果没有找到旅程数据，创建一个新的默认旅程
        if (!currentTrip) {
            createDefaultTrip();
        }
        
        // 渲染页面数据
        renderPageData();
    } catch (error) {
        console.error('加载旅程数据失败:', error);
        alert('加载数据失败，请稍后重试');
    }
}

/**
 * 创建默认旅程数据
 */
function createDefaultTrip() {
    try {
        // 创建默认旅程对象
        currentTrip = {
            id: generateUniqueId(),
            province: currentProvince,
            name: `${currentProvince}之旅`,
            startDate: new Date().toISOString().split('T')[0],
            endDate: new Date().toISOString().split('T')[0],
            companions: [],
            thoughts: '',
            rating: 5,
            photos: [],
            createTime: new Date().toISOString(),
            updateTime: new Date().toISOString()
        };
        
        // 添加到所有旅程数据中
        allTrips.push(currentTrip);
        
        // 保存到localStorage
        StorageManager.setItem(StorageManager.KEYS.TRIPS, allTrips);
    } catch (error) {
        console.error('创建默认旅程失败:', error);
    }
}

/**
 * 渲染页面数据
 */
function renderPageData() {
    if (!currentTrip) return;
    
    // 设置省份标题
    document.getElementById('provinceTitle').textContent = currentProvince;
    
    // 设置旅程名称
    document.getElementById('tripName').textContent = currentTrip.name;
    
    // 设置旅行时间范围
    const startDate = formatDate(currentTrip.startDate);
    const endDate = formatDate(currentTrip.endDate);
    document.getElementById('tripDateRange').textContent = `${startDate} 至 ${endDate}`;
    
    // 设置同行人
    const companionsText = currentTrip.companions && currentTrip.companions.length > 0 
        ? currentTrip.companions.join('、') 
        : '独自一人';
    document.getElementById('tripCompanions').textContent = companionsText;
    
    // 设置喜欢程度
    renderRatingStars(document.getElementById('tripRating'), currentTrip.rating);
    
    // 设置旅行感想
    document.getElementById('tripThoughts').textContent = currentTrip.thoughts || '暂无感想';
    
    // 渲染照片
    renderPhotos();
}

/**
 * 渲染评分星星
 * @param {HTMLElement} container - 容器元素
 * @param {number} rating - 评分（1-5）
 */
function renderRatingStars(container, rating) {
    container.innerHTML = '';
    const starsContainer = document.createElement('div');
    starsContainer.className = 'rating-stars-display';
    
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('i');
        star.className = `fas fa-star ${i <= rating ? 'text-yellow' : ''}`;
        starsContainer.appendChild(star);
    }
    
    container.appendChild(starsContainer);
}

/**
 * 格式化日期
 * @param {string} dateString - 日期字符串
 * @returns {string} 格式化后的日期
 */
function formatDate(dateString) {
    try {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    } catch (error) {
        return dateString;
    }
}

/**
 * 渲染照片
 */
function renderPhotos() {
    const photoGallery = document.getElementById('photoGallery');
    const emptyPhotosState = document.getElementById('emptyPhotosState');
    
    // 清空照片容器
    photoGallery.innerHTML = '';
    
    // 检查是否有照片
    if (!currentTrip.photos || currentTrip.photos.length === 0) {
        // 显示空状态
        emptyPhotosState.style.display = 'block';
        return;
    }
    
    // 隐藏空状态
    emptyPhotosState.style.display = 'none';
    
    // 渲染照片
    currentTrip.photos.forEach((photo, index) => {
        const photoItem = document.createElement('div');
        photoItem.className = 'photo-item';
        photoItem.innerHTML = `
            <img src="${photo.url || getPlaceholderImage(index)}" alt="旅行照片" data-index="${index}">
            <div class="photo-overlay">
                <div class="photo-description">${photo.description || '照片'}</div>
            </div>
            <div class="photo-actions">
                <button class="photo-action-btn delete-photo-btn" data-index="${index}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        // 绑定点击事件
        photoItem.addEventListener('click', function(e) {
            // 如果点击的是删除按钮，不触发查看事件
            if (e.target.closest('.delete-photo-btn')) {
                return;
            }
            
            // 显示照片查看器
            showPhotoViewer(index);
        });
        
        // 绑定删除照片事件
        const deleteBtn = photoItem.querySelector('.delete-photo-btn');
        deleteBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // 阻止事件冒泡
            deletePhoto(index);
        });
        
        photoGallery.appendChild(photoItem);
    });
}

/**
 * 获取占位图片
 * @param {number} index - 索引
 * @returns {string} 占位图片URL
 */
function getPlaceholderImage(index) {
    // 使用不同颜色的占位图
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57'];
    const color = colors[index % colors.length];
    // 使用picsum.photos作为占位图服务
    return `https://picsum.photos/seed/${currentProvince}${index}/400/300`;
}

/**
 * 显示照片查看器
 * @param {number} index - 照片索引
 */
function showPhotoViewer(index) {
    if (!currentTrip.photos || currentTrip.photos.length === 0) return;
    
    currentPhotoIndex = index;
    const photoViewModal = document.getElementById('photoViewModal');
    const currentPhoto = document.getElementById('currentPhoto');
    const currentPhotoDescription = document.getElementById('currentPhotoDescription');
    
    // 更新当前照片
    const photo = currentTrip.photos[currentPhotoIndex];
    currentPhoto.src = photo.url || getPlaceholderImage(currentPhotoIndex);
    currentPhoto.alt = photo.description || '旅行照片';
    currentPhotoDescription.textContent = photo.description || '照片';
    
    // 显示模态框
    photoViewModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * 显示编辑旅程模态框
 */
function showEditTripModal() {
    if (!currentTrip) return;
    
    const editTripModal = document.getElementById('editTripModal');
    
    // 填充表单数据
    document.getElementById('editTripName').value = currentTrip.name;
    document.getElementById('editStartDate').value = currentTrip.startDate;
    document.getElementById('editEndDate').value = currentTrip.endDate;
    document.getElementById('editCompanions').value = currentTrip.companions ? currentTrip.companions.join(', ') : '';
    document.getElementById('editThoughts').value = currentTrip.thoughts || '';
    
    // 设置评分
    const ratingInput = document.getElementById(`editRating${currentTrip.rating}`);
    if (ratingInput) {
        ratingInput.checked = true;
    }
    
    // 显示模态框
    editTripModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * 保存编辑后的旅程信息
 */
function saveEditedTrip() {
    if (!currentTrip) return;
    
    try {
        // 获取表单数据
        const tripName = document.getElementById('editTripName').value.trim();
        const startDate = document.getElementById('editStartDate').value;
        const endDate = document.getElementById('editEndDate').value;
        const companionsInput = document.getElementById('editCompanions').value.trim();
        const thoughts = document.getElementById('editThoughts').value.trim();
        const rating = document.querySelector('input[name="editRating"]:checked').value;
        
        // 表单验证
        if (!tripName) {
            alert('请输入旅程名称');
            return;
        }
        
        if (!startDate || !endDate) {
            alert('请选择开始和结束日期');
            return;
        }
        
        if (new Date(startDate) > new Date(endDate)) {
            alert('开始日期不能晚于结束日期');
            return;
        }
        
        // 处理同行人数据
        const companions = companionsInput ? companionsInput.split(',').map(name => name.trim()) : [];
        
        // 更新旅程数据
        currentTrip.name = tripName;
        currentTrip.startDate = startDate;
        currentTrip.endDate = endDate;
        currentTrip.companions = companions;
        currentTrip.thoughts = thoughts;
        currentTrip.rating = parseInt(rating);
        currentTrip.updateTime = new Date().toISOString();
        
        // 保存到localStorage
        StorageManager.setItem(StorageManager.KEYS.TRIPS, allTrips);
        
        // 刷新页面数据
        renderPageData();
        
        // 关闭模态框
        document.getElementById('editTripModal').classList.remove('active');
        document.body.style.overflow = '';
        
        // 提示成功
        alert('旅程更新成功！');
    } catch (error) {
        console.error('保存旅程失败:', error);
        alert('保存失败，请稍后重试');
    }
}

/**
 * 删除旅程
 */
function deleteTrip() {
    if (!currentTrip) return;
    
    try {
        // 从所有旅程中移除当前旅程
        allTrips = allTrips.filter(trip => trip.id !== currentTrip.id);
        
        // 保存到localStorage
        StorageManager.setItem(StorageManager.KEYS.TRIPS, allTrips);
        
        // 返回旅程列表页
        window.location.href = 'journey.html';
    } catch (error) {
        console.error('删除旅程失败:', error);
        alert('删除失败，请稍后重试');
    }
}

/**
 * 添加照片
 * @param {FileList} files - 选择的文件列表
 */
function addPhotos(files) {
    if (!files || files.length === 0) return;
    
    try {
        // 如果photos数组不存在，创建一个
        if (!currentTrip.photos) {
            currentTrip.photos = [];
        }
        
        // 处理每个文件
        Array.from(files).forEach(file => {
            // 检查文件类型
            if (!file.type.startsWith('image/')) {
                alert('请选择图片文件');
                return;
            }
            
            // 创建FileReader读取文件
            const reader = new FileReader();
            
            reader.onload = function(e) {
                // 创建照片对象
                const newPhoto = {
                    id: generateUniqueId(),
                    url: e.target.result, // 这里直接使用base64编码的图片数据
                    description: '',
                    date: new Date().toISOString()
                };
                
                // 添加到照片数组
                currentTrip.photos.push(newPhoto);
                
                // 保存到localStorage
                StorageManager.setItem(StorageManager.KEYS.TRIPS, allTrips);
                
                // 重新渲染照片
                renderPhotos();
            };
            
            reader.readAsDataURL(file); // 读取文件为base64
        });
        
        // 提示成功
        alert(`成功添加${files.length}张照片！`);
    } catch (error) {
        console.error('添加照片失败:', error);
        alert('添加照片失败，请稍后重试');
    }
}

/**
 * 删除照片
 * @param {number} index - 照片索引
 */
function deletePhoto(index) {
    if (!currentTrip.photos || index < 0 || index >= currentTrip.photos.length) return;
    
    if (confirm('确定要删除这张照片吗？')) {
        try {
            // 从数组中移除照片
            currentTrip.photos.splice(index, 1);
            
            // 保存到localStorage
            StorageManager.setItem(StorageManager.KEYS.TRIPS, allTrips);
            
            // 重新渲染照片
            renderPhotos();
        } catch (error) {
            console.error('删除照片失败:', error);
            alert('删除照片失败，请稍后重试');
        }
    }
}

/**
 * 切换到上一张照片
 */
function prevPhoto() {
    if (!currentTrip.photos || currentTrip.photos.length === 0) return;
    
    currentPhotoIndex = (currentPhotoIndex - 1 + currentTrip.photos.length) % currentTrip.photos.length;
    const photo = currentTrip.photos[currentPhotoIndex];
    
    // 更新当前照片
    document.getElementById('currentPhoto').src = photo.url || getPlaceholderImage(currentPhotoIndex);
    document.getElementById('currentPhotoDescription').textContent = photo.description || '照片';
}

/**
 * 切换到下一张照片
 */
function nextPhoto() {
    if (!currentTrip.photos || currentTrip.photos.length === 0) return;
    
    currentPhotoIndex = (currentPhotoIndex + 1) % currentTrip.photos.length;
    const photo = currentTrip.photos[currentPhotoIndex];
    
    // 更新当前照片
    document.getElementById('currentPhoto').src = photo.url || getPlaceholderImage(currentPhotoIndex);
    document.getElementById('currentPhotoDescription').textContent = photo.description || '照片';
}

/**
 * 绑定事件监听器
 */
function bindEventListeners() {
    // 返回按钮
    document.getElementById('backBtn').addEventListener('click', function() {
        window.location.href = 'journey.html';
    });
    
    // 移动端菜单控制
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenu = document.getElementById('closeMenu');
    
    hamburgerMenu.addEventListener('click', function() {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeMenu.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // 点击菜单外部关闭菜单
    mobileMenu.addEventListener('click', function(e) {
        if (e.target === mobileMenu) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // 编辑旅程模态框
    const editTripBtn = document.getElementById('editTripBtn');
    const editTripModal = document.getElementById('editTripModal');
    const closeEditModal = document.getElementById('closeEditModal');
    const cancelEditTrip = document.getElementById('cancelEditTrip');
    const submitEditTrip = document.getElementById('submitEditTrip');
    
    editTripBtn.addEventListener('click', showEditTripModal);
    
    closeEditModal.addEventListener('click', function() {
        editTripModal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    cancelEditTrip.addEventListener('click', function() {
        editTripModal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    submitEditTrip.addEventListener('click', saveEditedTrip);
    
    // 点击模态框外部关闭模态框
    editTripModal.addEventListener('click', function(e) {
        if (e.target === editTripModal) {
            editTripModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // 删除旅程模态框
    const deleteTripBtn = document.getElementById('deleteTripBtn');
    const deleteConfirmModal = document.getElementById('deleteConfirmModal');
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDelete = document.getElementById('confirmDelete');
    
    deleteTripBtn.addEventListener('click', function() {
        deleteConfirmModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    cancelDelete.addEventListener('click', function() {
        deleteConfirmModal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    confirmDelete.addEventListener('click', function() {
        deleteTrip();
    });
    
    // 点击模态框外部关闭模态框
    deleteConfirmModal.addEventListener('click', function(e) {
        if (e.target === deleteConfirmModal) {
            deleteConfirmModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // 照片添加
    const addPhotoBtn = document.getElementById('addPhotoBtn');
    const photoFileInput = document.getElementById('photoFileInput');
    
    addPhotoBtn.addEventListener('click', function() {
        photoFileInput.click();
    });
    
    photoFileInput.addEventListener('change', function() {
        addPhotos(this.files);
        // 重置input，以便可以再次选择同一个文件
        this.value = '';
    });
    
    // 照片查看模态框
    const closePhotoModal = document.getElementById('closePhotoModal');
    const prevPhotoBtn = document.getElementById('prevPhoto');
    const nextPhotoBtn = document.getElementById('nextPhoto');
    const photoViewModal = document.getElementById('photoViewModal');
    
    closePhotoModal.addEventListener('click', function() {
        photoViewModal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    prevPhotoBtn.addEventListener('click', prevPhoto);
    nextPhotoBtn.addEventListener('click', nextPhoto);
    
    // 点击模态框外部关闭模态框
    photoViewModal.addEventListener('click', function(e) {
        if (e.target === photoViewModal) {
            photoViewModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        // 退出模态框
        if ((e.key === 'Escape' || e.key === 'Esc') && (editTripModal.classList.contains('active') || deleteConfirmModal.classList.contains('active') || photoViewModal.classList.contains('active'))) {
            editTripModal.classList.remove('active');
            deleteConfirmModal.classList.remove('active');
            photoViewModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // 照片查看器的左右箭头
        if (photoViewModal.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                prevPhoto();
            } else if (e.key === 'ArrowRight') {
                nextPhoto();
            }
        }
    });
}

/**
 * 生成唯一ID
 * @returns {string} 唯一ID
 */
function generateUniqueId() {
    return 'trip_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}