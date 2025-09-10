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
    // 尝试加载导航栏和页脚组件
    // 添加错误处理，允许在组件加载失败时继续执行
    const loadNavbarPromise = ComponentLoader.loadNavbar().catch(error => {
      console.warn(`加载导航栏组件时出错: ${error.message}，使用备用导航`);
      // 创建简单的备用导航栏
      const navContainer = document.getElementById('nav-container');
      if (navContainer) {
        navContainer.innerHTML = `
          <nav class="navbar">
            <div class="container">
              <a href="../index.html" class="navbar-brand">个人成长空间</a>
              <div class="navbar-menu">
                <a href="../index.html" class="nav-link">首页</a>
                <a href="pets.html" class="nav-link active">宠物</a>
              </div>
            </div>
          </nav>
        `;
      }
    });
    
    const loadFooterPromise = ComponentLoader.loadFooter().catch(error => {
      console.warn(`加载页脚组件时出错: ${error.message}`);
      // 创建简单的备用页脚
      const footerContainer = document.getElementById('footer-container');
      if (footerContainer) {
        footerContainer.innerHTML = `
          <footer class="footer">
            <div class="container">
              <p>© 2023 个人成长空间 - 宠物记录</p>
            </div>
          </footer>
        `;
      }
    });
    
    await Promise.all([loadNavbarPromise, loadFooterPromise]);
    
    // 尝试初始化导航栏高亮
    try {
      ComponentLoader.initNavbarHighlight();
    } catch (error) {
      console.warn(`初始化导航高亮时出错: ${error.message}`);
    }
    
    // 尝试调用其他初始化函数，但允许它们失败
    try {
      if (typeof initNavigation === 'function') {
        initNavigation();
      }
    } catch (error) {
      console.warn(`初始化导航功能时出错: ${error.message}`);
    }
    
    try {
      if (typeof initDataManagement === 'function') {
        initDataManagement();
      }
    } catch (error) {
      console.warn(`初始化数据管理功能时出错: ${error.message}`);
    }
    
    try {
      if (typeof updateStats === 'function') {
        updateStats();
      }
    } catch (error) {
      console.warn(`更新统计信息时出错: ${error.message}`);
    }
    
    // 标记组件已加载（或尝试加载）
    document.documentElement.classList.add('components-loaded');
    
    // 触发组件加载完成事件
    const componentsLoadedEvent = new Event('componentsLoaded');
    document.dispatchEvent(componentsLoadedEvent);
  } catch (error) {
    console.error(`加载组件时出现严重错误: ${error.message}`);
    
    // 即使出现严重错误，也要确保页面基本功能可用
    document.documentElement.classList.add('components-loaded');
  }
});