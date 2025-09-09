/**
 * 数据存储管理模块
 * 封装localStorage操作，提供统一的数据存取接口
 */
const StorageManager = {
  // 存储键名常量
  KEYS: {
    TRIPS: 'personal_growth_trips',
    PHOTOS: 'personal_growth_photos',
    BOOKS: 'personal_growth_books',
    HOBBIES: 'personal_growth_hobbies',
    PETS: 'personal_growth_pets',
    USER_INFO: 'personal_growth_user_info',
    PREFERENCES: 'personal_growth_preferences'
  },
  
  /**
   * 获取存储的数据
   * @param {string} key - 存储键名
   * @param {any} defaultValue - 默认值，当没有找到数据时返回
   * @returns {any} 解析后的数据或默认值
   */
  getItem(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`获取数据失败 [${key}]:`, error);
      return defaultValue;
    }
  },
  
  /**
   * 保存数据到localStorage
   * @param {string} key - 存储键名
   * @param {any} value - 要存储的数据
   * @returns {boolean} 是否保存成功
   */
  setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`保存数据失败 [${key}]:`, error);
      return false;
    }
  },
  
  /**
   * 删除指定键的数据
   * @param {string} key - 存储键名
   * @returns {boolean} 是否删除成功
   */
  removeItem(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`删除数据失败 [${key}]:`, error);
      return false;
    }
  },
  
  /**
   * 导出所有数据为JSON格式
   * @returns {string} 包含所有数据的JSON字符串
   */
  exportAllData() {
    try {
      const allData = {};
      
      // 导出所有预定义的数据
      Object.values(this.KEYS).forEach(key => {
        const data = this.getItem(key);
        if (data !== null) {
          allData[key] = data;
        }
      });
      
      // 添加导出时间戳
      allData.exportTime = new Date().toISOString();
      
      return JSON.stringify(allData, null, 2);
    } catch (error) {
      console.error('导出数据失败:', error);
      throw error;
    }
  },
  
  /**
   * 导入JSON数据
   * @param {string|object} jsonData - JSON字符串或对象
   * @returns {boolean} 是否导入成功
   */
  importData(jsonData) {
    try {
      const data = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
      
      // 验证数据结构
      if (!data || typeof data !== 'object') {
        throw new Error('无效的数据格式');
      }
      
      // 导入所有数据
      Object.keys(data).forEach(key => {
        // 跳过导出时间戳
        if (key !== 'exportTime') {
          this.setItem(key, data[key]);
        }
      });
      
      return true;
    } catch (error) {
      console.error('导入数据失败:', error);
      return false;
    }
  },
  
  /**
   * 清除所有数据
   * @returns {boolean} 是否清除成功
   */
  clearAll() {
    try {
      // 只清除我们定义的数据
      Object.values(this.KEYS).forEach(key => {
        this.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('清除数据失败:', error);
      return false;
    }
  },
  
  /**
   * 获取存储使用情况
   * @returns {object} 存储使用情况信息
   */
  getStorageInfo() {
    let totalSize = 0;
    const details = {};
    
    Object.values(this.KEYS).forEach(key => {
      try {
        const item = localStorage.getItem(key);
        if (item) {
          const size = new Blob([item]).size;
          totalSize += size;
          details[key] = size;
        }
      } catch (error) {
        details[key] = 'error';
      }
    });
    
    return {
      totalSize,
      details,
      formattedSize: this.formatBytes(totalSize)
    };
  },
  
  /**
   * 格式化字节数显示
   * @param {number} bytes - 字节数
   * @returns {string} 格式化后的字符串
   */
  formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
};

// 导出模块（支持浏览器全局变量和ES模块）
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = StorageManager;
} else {
  window.StorageManager = StorageManager;
}