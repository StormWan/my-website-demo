/**
 * 首页交互逻辑
 * 处理动画触发和页面交互效果
 */

// 文档加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 获取页面元素
  const homeContent = document.querySelector('.home-content');
  const homeBtn = document.querySelector('.home-btn');
  
  // 添加页面加载完成的类，触发动画
  setTimeout(() => {
    homeContent.classList.add('loaded');
    
    // 创建进度指示器
    createProgressIndicator();
  }, 500);
  
  // 为进入网站按钮添加交互效果
  if (homeBtn) {
    homeBtn.addEventListener('mouseenter', function() {
      this.classList.add('animate-pulse');
    });
    
    homeBtn.addEventListener('mouseleave', function() {
      this.classList.remove('animate-pulse');
    });
    
    // 点击按钮时的动画效果
    homeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      // 添加点击效果
      this.style.transform = 'scale(0.95)';
      
      setTimeout(() => {
        // 跳转页面
        window.location.href = this.getAttribute('href');
      }, 200);
    });
  }
  
  // 添加滚动视差效果
  window.addEventListener('scroll', Utils.throttle(function() {
    const scrollY = window.pageYOffset;
    const homeHeader = document.querySelector('.home-header');
    
    if (homeHeader) {
      // 视差滚动效果
      const opacity = Math.max(0, 1 - scrollY / 500);
      const translateY = scrollY * 0.5;
      
      homeHeader.style.opacity = opacity;
      
      // 移动内容
      const content = homeHeader.querySelector('.home-container');
      if (content) {
        content.style.transform = `translateY(${translateY}px)`;
      }
    }
  }, 16));
  
  // 添加键盘导航
  document.addEventListener('keydown', function(e) {
    // 按下回车键跳转到导航页面
    if (e.key === 'Enter') {
      window.location.href = 'pages/nav.html';
    }
    // 按下ESC键可以退出（如果需要的话）
    if (e.key === 'Escape') {
      // 可以添加退出逻辑
    }
  });
  
  // 初始化页面动画
  initPageAnimations();
});

/**
 * 创建进度指示器
 */
function createProgressIndicator() {
  const indicator = document.createElement('div');
  indicator.className = 'progress-indicator';
  
  // 创建三个进度点
  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('div');
    dot.className = 'progress-dot';
    indicator.appendChild(dot);
  }
  
  document.body.appendChild(indicator);
  
  // 一段时间后移除进度指示器
  setTimeout(() => {
    indicator.style.opacity = '0';
    indicator.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
      if (document.body.contains(indicator)) {
        document.body.removeChild(indicator);
      }
    }, 500);
  }, 2000);
}

/**
 * 初始化页面动画
 */
function initPageAnimations() {
  // 检测用户是否启用了减少动画的设置
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    // 如果用户启用了减少动画，禁用所有动画
    document.documentElement.style.setProperty('--animation-duration', '0s');
    
    // 立即显示所有元素
    const animatedElements = document.querySelectorAll('.home-content > *');
    animatedElements.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }
}

/**
 * 预加载下一个页面的资源
 */
function preloadNextPage() {
  // 预加载导航页面的关键资源
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = 'pages/nav.html';
  document.head.appendChild(link);
  
  // 预加载导航页面的CSS
  const navCss = document.createElement('link');
  navCss.rel = 'prefetch';
  navCss.href = 'css/nav.css';
  document.head.appendChild(navCss);
  
  // 预加载导航页面的JS
  const navJs = document.createElement('link');
  navJs.rel = 'prefetch';
  navJs.href = 'js/nav.js';
  document.head.appendChild(navJs);
}

// 延迟预加载，避免影响当前页面的加载性能
setTimeout(preloadNextPage, 2000);