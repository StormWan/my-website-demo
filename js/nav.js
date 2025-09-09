/**
 * 导航页面交互逻辑
 * 处理移动端菜单、导航栏滚动效果、数据统计和导入导出功能
 */
// 注意：初始化函数现在在component-loader.js中调用，而不是在这里

/**
 * 初始化导航功能
 */
function initNavigation() {
  const mainNav = document.querySelector('.main-nav');
  const hamburgerMenu = document.getElementById('hamburgerMenu');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMenu = document.getElementById('closeMenu');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-menu-link');
  
  // 添加导航栏滚动效果
  window.addEventListener('scroll', Utils.throttle(function() {
    if (window.scrollY > 10) {
      mainNav.classList.add('scrolled');
    } else {
      mainNav.classList.remove('scrolled');
    }
  }, 16));
  
  // 初始化时检查滚动位置
  if (window.scrollY > 10) {
    mainNav.classList.add('scrolled');
  }
  
  // 移动端菜单控制
  hamburgerMenu.addEventListener('click', function() {
    mobileMenu.classList.add('open');
    createMenuOverlay();
  });
  
  closeMenu.addEventListener('click', function() {
    mobileMenu.classList.remove('open');
    removeMenuOverlay();
  });
  
  // 为导航链接添加点击事件
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // 如果是在移动端，点击后关闭菜单
      if (window.innerWidth <= 768) {
        mobileMenu.classList.remove('open');
        removeMenuOverlay();
      }
      
      // 高亮当前页面（如果需要的话）
      highlightCurrentPage();
    });
  });
  
  // 高亮当前页面
  highlightCurrentPage();
}

/**
 * 创建菜单遮罩层
 */
function createMenuOverlay() {
  let overlay = document.querySelector('.menu-overlay');
  
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);
    
    // 点击遮罩层关闭菜单
    overlay.addEventListener('click', function() {
      const mobileMenu = document.getElementById('mobileMenu');
      mobileMenu.classList.remove('open');
      removeMenuOverlay();
    });
  }
  
  overlay.classList.add('active');
}

/**
 * 移除菜单遮罩层
 */
function removeMenuOverlay() {
  const overlay = document.querySelector('.menu-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    setTimeout(() => {
      if (document.body.contains(overlay)) {
        document.body.removeChild(overlay);
      }
    }, 300);
  }
}

/**
 * 高亮当前页面的导航项
 */
function highlightCurrentPage() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link, .mobile-menu-link');
  
  navLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname;
    
    // 简单的路径匹配逻辑
    if (linkPath === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * 更新数据统计显示
 */
function updateStats() {
  // 获取数据
  const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
  const photos = StorageManager.getItem(StorageManager.KEYS.PHOTOS, []);
  const books = StorageManager.getItem(StorageManager.KEYS.BOOKS, []);
  
  // 更新计数显示
  updateCount('tripsCount', trips.length);
  updateCount('photosCount', photos.length);
  updateCount('booksCount', books.length);
}

/**
 * 数字增长动画效果
 * @param {string} elementId - 元素ID
 * @param {number} target - 目标数值
 */
function updateCount(elementId, target) {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  let current = 0;
  const duration = 1500; // 动画持续时间（毫秒）
  const frameDuration = 1000 / 60; // 每帧持续时间（60fps）
  const totalFrames = Math.round(duration / frameDuration);
  let frame = 0;
  
  // 使用requestAnimationFrame实现平滑动画
  function animate() {
    frame++;
    const progress = frame / totalFrames;
    
    // 使用缓动函数使动画更自然
    const easeOutQuad = 1 - (1 - progress) * (1 - progress);
    current = Math.round(target * easeOutQuad);
    
    element.textContent = current;
    
    if (frame < totalFrames) {
      requestAnimationFrame(animate);
    } else {
      element.textContent = target;
    }
  }
  
  // 开始动画
  requestAnimationFrame(animate);
}

/**
 * 初始化数据管理功能（导入/导出）
 */
function initDataManagement() {
  // 导出数据按钮
  const exportBtn = document.getElementById('exportData');
  if (exportBtn) {
    exportBtn.addEventListener('click', function(e) {
      e.preventDefault();
      exportUserData();
    });
  }
  
  // 导入数据文件输入
  const fileInput = document.getElementById('fileInput');
  if (fileInput) {
    fileInput.addEventListener('change', function(e) {
      importUserData(e.target.files[0]);
      // 重置文件输入，以便可以重复选择同一个文件
      e.target.value = '';
    });
  }
}

/**
 * 导出用户数据
 */
function exportUserData() {
  try {
    const dataStr = StorageManager.exportAllData();
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    // 创建下载链接
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    
    // 设置文件名，包含当前日期
    const dateStr = new Date().toISOString().split('T')[0];
    link.download = `personal_growth_backup_${dateStr}.json`;
    
    // 触发下载
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // 释放URL对象
    URL.revokeObjectURL(url);
    
    // 显示成功提示
    showNotification('数据导出成功！', 'success');
  } catch (error) {
    console.error('导出数据失败:', error);
    showNotification('数据导出失败，请重试', 'error');
  }
}

/**
 * 导入用户数据
 * @param {File} file - 要导入的JSON文件
 */
function importUserData(file) {
  if (!file) return;
  
  // 验证文件类型
  if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
    showNotification('请选择有效的JSON文件', 'error');
    return;
  }
  
  // 显示确认对话框
  if (!confirm('导入数据将覆盖现有数据，确定要继续吗？')) {
    return;
  }
  
  const reader = new FileReader();
  
  reader.onload = function(event) {
    try {
      const jsonData = event.target.result;
      const success = StorageManager.importData(jsonData);
      
      if (success) {
        showNotification('数据导入成功！', 'success');
        // 重新加载页面以更新数据显示
        setTimeout(() => {
          location.reload();
        }, 1000);
      } else {
        throw new Error('数据导入失败');
      }
    } catch (error) {
      console.error('导入数据失败:', error);
      showNotification('数据格式错误，导入失败', 'error');
    }
  };
  
  reader.onerror = function() {
    showNotification('文件读取失败，请重试', 'error');
  };
  
  reader.readAsText(file);
}

/**
 * 显示通知提示
 * @param {string} message - 通知消息
 * @param {string} type - 通知类型 (success, error, info, warning)
 */
function showNotification(message, type = 'info') {
  // 移除已有的通知
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    document.body.removeChild(existingNotification);
  }
  
  // 创建新通知元素
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  
  // 设置通知样式
  notification.style.position = 'fixed';
  notification.style.top = '20px';
  notification.style.right = '20px';
  notification.style.padding = '12px 20px';
  notification.style.borderRadius = '4px';
  notification.style.color = 'white';
  notification.style.fontWeight = 'bold';
  notification.style.zIndex = '2000';
  notification.style.opacity = '0';
  notification.style.transform = 'translateX(100%)';
  notification.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  notification.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
  
  // 根据类型设置背景色
  const colors = {
    success: 'var(--success-color)',
    error: 'var(--error-color)',
    info: 'var(--info-color)',
    warning: 'var(--warning-color)'
  };
  
  notification.style.backgroundColor = colors[type] || colors.info;
  
  // 添加到页面
  document.body.appendChild(notification);
  
  // 触发显示动画
  setTimeout(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(0)';
  }, 10);
  
  // 3秒后自动隐藏
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

/**
 * 添加键盘快捷键
 */
function initKeyboardShortcuts() {
  document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + E 导出数据
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
      e.preventDefault();
      exportUserData();
    }
    
    // Ctrl/Cmd + I 导入数据
    if ((e.ctrlKey || e.metaKey) && e.key === 'i') {
      e.preventDefault();
      document.getElementById('fileInput').click();
    }
    
    // ESC键关闭菜单（如果打开）
    if (e.key === 'Escape') {
      const mobileMenu = document.getElementById('mobileMenu');
      if (mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        removeMenuOverlay();
      }
    }
  });
}

// 初始化键盘快捷键
initKeyboardShortcuts();

/**
 * 预加载其他页面资源
 */
function preloadOtherPages() {
  const pages = ['my.html', 'journey.html', 'gallery.html', 'books.html', 'hobbies.html', 'pets.html'];
  
  pages.forEach(page => {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = page;
    document.head.appendChild(link);
  });
}

// 延迟预加载，避免影响当前页面性能
setTimeout(preloadOtherPages, 1500);