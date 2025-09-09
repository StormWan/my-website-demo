/**
 * 组件加载器
 * 用于动态加载公共组件（导航栏、页脚等）
 */

class ComponentLoader {
  /**
   * 加载导航栏组件
   * @param {string} containerId - 容器ID
   * @param {string} componentPath - 组件文件路径
   * @returns {Promise} - 加载完成的Promise
   */
  static async loadNavbar(containerId = 'nav-container', componentPath = '../components/nav-component.html') {
    return this.loadComponent(containerId, componentPath);
  }

  /**
   * 加载页脚组件
   * @param {string} containerId - 容器ID
   * @param {string} componentPath - 组件文件路径
   * @returns {Promise} - 加载完成的Promise
   */
  static async loadFooter(containerId = 'footer-container', componentPath = '../components/footer-component.html') {
    return this.loadComponent(containerId, componentPath);
  }

  /**
   * 通用组件加载方法
   * @param {string} containerId - 容器ID
   * @param {string} componentPath - 组件文件路径
   * @returns {Promise} - 加载完成的Promise
   */
  static async loadComponent(containerId, componentPath) {
    try {
      // 获取容器元素
      const container = document.getElementById(containerId);
      if (!container) {
        console.error(`未找到ID为${containerId}的容器元素`);
        return Promise.reject(new Error(`未找到ID为${containerId}的容器元素`));
      }

      // 使用fetch API加载组件
      const response = await fetch(componentPath);
      if (!response.ok) {
        throw new Error(`无法加载组件: ${response.status} ${response.statusText}`);
      }

      // 获取组件HTML内容
      const html = await response.text();
      
      // 将HTML内容插入到容器中
      container.innerHTML = html;
      
      console.log(`${containerId}组件加载成功`);
      
      // 返回加载完成的Promise
      return Promise.resolve();
    } catch (error) {
      console.error(`加载组件时出错: ${error.message}`);
      return Promise.reject(error);
    }
  }

  /**
   * 初始化导航栏高亮当前页面
   */
  static initNavbarHighlight() {
    try {
      const currentPath = window.location.pathname;
      const navLinks = document.querySelectorAll('.nav-link, .mobile-menu-link');
      
      navLinks.forEach(link => {
        // 获取链接的相对路径
        const linkPath = new URL(link.href).pathname;
        
        // 如果链接路径与当前页面路径匹配，添加active类
        if (currentPath.endsWith(linkPath)) {
          link.classList.add('active');
        }
      });
    } catch (error) {
      console.error(`初始化导航高亮时出错: ${error.message}`);
    }
  }
}

// 文档加载完成后执行
document.addEventListener('DOMContentLoaded', async function() {
  try {
    // 并行加载导航栏和页脚组件
    await Promise.all([
      ComponentLoader.loadNavbar(),
      ComponentLoader.loadFooter()
    ]);
    
    // 初始化导航栏高亮
    ComponentLoader.initNavbarHighlight();
    
    // 如果nav.js已经加载，手动调用初始化函数
    if (typeof initNavigation === 'function') {
      initNavigation();
    } else {
      console.warn('nav.js未加载或initNavigation函数未定义');
    }
    
    // 初始化数据管理功能（导入/导出）
    if (typeof initDataManagement === 'function') {
      initDataManagement();
    } else {
      console.warn('initDataManagement函数未定义');
    }
    
    // 更新数据统计显示
    if (typeof updateStats === 'function') {
      updateStats();
    } else {
      console.warn('updateStats函数未定义');
    }
    
    // 初始化键盘快捷键
    if (typeof initKeyboardShortcuts === 'function') {
      initKeyboardShortcuts();
    } else {
      console.warn('initKeyboardShortcuts函数未定义');
    }
    
    // 预加载其他页面资源（延迟执行）
    if (typeof preloadOtherPages === 'function') {
      setTimeout(preloadOtherPages, 1500);
    }
    
    // 标记组件已加载
    document.documentElement.classList.add('components-loaded');
    
    // 触发组件加载完成事件
    const componentsLoadedEvent = new Event('componentsLoaded');
    document.dispatchEvent(componentsLoadedEvent);
  } catch (error) {
    console.error(`加载公共组件时出错: ${error.message}`);
  }
});