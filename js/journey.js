/**
 * 旅程模块JavaScript
 * 实现中国地图页面的交互逻辑
 */

/**
 * 安全地初始化页面功能
 * 确保只在DOM元素完全加载后执行操作
 */
function safelyInitJourneyPage() {
    try {
        // 初始化地图
        if (typeof initMap === 'function') {
            initMap();
        }
        
        // 初始化省份选择下拉框
        if (typeof initProvinceSelect === 'function') {
            initProvinceSelect();
        }
        
        // 加载旅程数据
        if (typeof loadTripData === 'function') {
            loadTripData();
        }
        
        // 绑定事件监听器
        if (typeof bindEventListeners === 'function') {
            bindEventListeners();
        }
    } catch (error) {
        console.error('初始化旅程页面时出错:', error);
    }
}

/**
 * 检查组件是否已加载，如果已加载则初始化页面
 * 如果未加载，则监听组件加载完成事件
 */
function setupJourneyPage() {
    // 检查是否已有组件加载完成的标记
    if (document.documentElement.classList.contains('components-loaded')) {
        // 延迟执行，确保所有DOM元素都已准备好
        setTimeout(safelyInitJourneyPage, 200);
    } else {
        // 监听组件加载完成事件
        document.addEventListener('componentsLoaded', safelyInitJourneyPage);
        
        // 添加一个备用方案，如果1秒后组件还未加载，也尝试初始化
        setTimeout(function() {
            if (!document.documentElement.classList.contains('components-loaded')) {
                console.warn('组件加载超时，尝试强制初始化页面');
                safelyInitJourneyPage();
            }
        }, 1000);
    }
}

// 启动页面初始化流程
setupJourneyPage();

/**
 * 初始化中国地图
 */
function initMap() {
    try {
        // 创建地图实例
        const mapChart = echarts.init(document.getElementById('china-map'));
        
        // 中国省份名称数组
        const provinces = [
            '北京', '天津', '河北', '山西', '内蒙古',
            '辽宁', '吉林', '黑龙江',
            '上海', '江苏', '浙江', '安徽', '福建', '江西', '山东',
            '河南', '湖北', '湖南',
            '广东', '广西', '海南',
            '重庆', '四川', '贵州', '云南', '西藏',
            '陕西', '甘肃', '青海', '宁夏', '新疆',
            '香港', '澳门', '台湾'
        ];
        
        // 初始化地图配置选项
        const option = {
            title: {
                text: '我的旅行足迹',
                left: 'center',
                top: 0,
                textStyle: {
                    fontSize: 18,
                    fontWeight: 'normal',
                    color: '#333'
                }
            },
            tooltip: {
                trigger: 'item',
                formatter: '{b}'
            },
            series: [
                {
                    name: '旅行足迹',
                    type: 'map',
                    map: 'china',
                    roam: true,
                    selectedMode: 'multiple',
                    emphasis: {
                        label: {
                            show: true,
                            color: '#fff'
                        },
                        itemStyle: {
                            areaColor: '#91cc75'
                        }
                    },
                    select: {
                        label: {
                            show: true
                        },
                        itemStyle: {
                            areaColor: '#5470c6'
                        }
                    },
                    data: []
                }
            ]
        };
        
        // 加载地图数据
        loadMapData(mapChart, option, provinces);
        
    } catch (error) {
        console.error('初始化地图失败:', error);
        // 如果所有方案都失败，显示备用信息
        document.getElementById('china-map').innerHTML = `
            <div class="map-error">
                <h3>地图加载失败</h3>
                <p>我的旅行足迹：厦门、江门、湖南郴州、湖北恩施、成都、重庆、广州、深圳、惠州、广西柳州</p>
            </div>
        `;
    }
}

/**
 * 加载地图数据
 * @param {Object} mapChart - ECharts地图实例
 * @param {Object} option - 地图配置选项
 * @param {Array} provinces - 省份数组
 */
function loadMapData(mapChart, option, provinces) {
    try {
        // 使用在线API获取中国地图数据
        fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json')
            .then(res => res.json())
            .then(china => {
                // 注册地图数据
                echarts.registerMap('china', china);
                
                // 设置地图选项
                mapChart.setOption(option);
                
                // 监听窗口大小变化，重新调整地图大小
                window.addEventListener('resize', function() {
                    mapChart.resize();
                });
                
                // 绑定地图点击事件
                mapChart.on('click', function(params) {
                    const provinceName = params.name;
                    // 跳转到省份详情页
                    window.location.href = `province-detail.html?province=${encodeURIComponent(provinceName)}`;
                });
                
                // 存储地图实例，方便后续更新
                window.mapChart = mapChart;
                
                // 尝试立即更新地图状态（如果trips数据已加载）
                updateMapVisitedStatus();
            })
            .catch(error => {
                console.warn('在线地图数据加载失败:', error);
                showBackupMap();
            });
        
    } catch (error) {
        console.warn('使用在线地图数据失败，尝试备用方案:', error);
        showBackupMap();
    }
}

/**
 * 显示备用地图
 */
function showBackupMap() {
    try {
        // 获取已访问的省份数据
        const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
        const visitedProvinces = new Set();
        trips.forEach(trip => {
            if (trip.province) {
                visitedProvinces.add(trip.province);
            }
        });
        
        // 使用简化的替代显示
        let visitedListHTML = '';
        if (visitedProvinces.size > 0) {
            visitedProvinces.forEach(province => {
                visitedListHTML += `<div class="visited-item" data-province="${province}">${province}</div>`;
            });
        } else {
            visitedListHTML = '<p class="no-data">暂无访问记录，点击"记录新旅程"开始添加</p>';
        }
        
        document.getElementById('china-map').innerHTML = `
            <div class="map-placeholder">
                <h3>我的旅行足迹</h3>
                <p>地图加载失败，以下是我的旅行记录：</p>
                <div class="visited-list">
                    ${visitedListHTML}
                </div>
            </div>
        `;
        
        // 为访问地点列表项添加点击事件
        document.querySelectorAll('.visited-item').forEach(item => {
            item.addEventListener('click', function() {
                const province = this.getAttribute('data-province') || this.textContent;
                window.location.href = `province-detail.html?province=${encodeURIComponent(province)}`;
            });
        });
    } catch (error) {
        console.error('显示备用地图失败:', error);
    }
}

/**
 * 初始化省份选择下拉框
 */
function initProvinceSelect() {
    const provinceSelect = document.getElementById('provinceSelect');
    const provinces = [
        '北京', '天津', '河北', '山西', '内蒙古',
        '辽宁', '吉林', '黑龙江',
        '上海', '江苏', '浙江', '安徽', '福建', '江西', '山东',
        '河南', '湖北', '湖南',
        '广东', '广西', '海南',
        '重庆', '四川', '贵州', '云南', '西藏',
        '陕西', '甘肃', '青海', '宁夏', '新疆',
        '香港', '澳门', '台湾'
    ];
    
    // 生成省份选项
    provinces.forEach(province => {
        const option = document.createElement('option');
        option.value = province;
        option.textContent = province;
        provinceSelect.appendChild(option);
    });
}

/**
 * 加载旅程数据
 */
function loadTripData() {
    try {
        // 从localStorage获取旅程数据
        const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
        
        // 生成已访问省份标签
        generateProvinceTags(trips);
        
        // 更新统计数据
        updateTripStatistics(trips);
        
        // 更新地图上的访问状态
        updateMapVisitedStatus(trips);
        
        // 如果地图尚未初始化，设置一个监听器，当地图初始化后更新状态
        if (!window.mapChart) {
            const checkMapInterval = setInterval(() => {
                if (window.mapChart) {
                    updateMapVisitedStatus(trips);
                    clearInterval(checkMapInterval);
                }
            }, 100);
            
            // 设置超时，避免无限循环
            setTimeout(() => {
                clearInterval(checkMapInterval);
            }, 5000);
        }
    } catch (error) {
        console.error('加载旅程数据失败:', error);
    }
}

/**
 * 更新地图上的访问状态
 * @param {Array} trips - 可选，旅程数据数组，默认从localStorage获取
 */
function updateMapVisitedStatus(trips) {
    if (!window.mapChart) {
        console.log('地图实例未初始化，无法更新访问状态');
        return;
    }
    
    try {
        // 如果没有提供trips数据，从localStorage获取
        const tripData = trips || StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
        
        // 创建已访问省份的集合
        const visitedProvinces = new Set();
        tripData.forEach(trip => {
            if (trip.province) {
                visitedProvinces.add(trip.province);
            }
        });
        
        // 转换为地图需要的格式：{name: 省份名, selected: true/false}
        const mapData = Array.from(visitedProvinces).map(province => ({
            name: province,
            selected: true
        }));
        
        // 获取当前地图选项并更新
        const option = window.mapChart.getOption();
        if (option && option.series && option.series.length > 0) {
            option.series[0].data = mapData;
            window.mapChart.setOption(option);
        } else {
            console.warn('地图选项不完整，无法更新数据');
            // 直接设置完整的选项
            window.mapChart.setOption({
                series: [{
                    data: mapData
                }]
            });
        }
        
    } catch (error) {
        console.error('更新地图访问状态失败:', error);
    }
}

/**
 * 生成已访问省份标签
 * @param {Array} trips - 旅程数据数组
 */
function generateProvinceTags(trips) {
    const provincesList = document.getElementById('provincesList');
    provincesList.innerHTML = '';
    
    // 创建已访问省份的集合
    const visitedProvinces = new Set();
    trips.forEach(trip => {
        if (trip.province) {
            visitedProvinces.add(trip.province);
        }
    });
    
    // 生成省份标签
    visitedProvinces.forEach(province => {
        const tag = document.createElement('div');
        tag.className = 'province-tag';
        tag.innerHTML = `
            <i class="fas fa-map-marker-alt"></i>
            <span>${province}</span>
        `;
        
        // 绑定点击事件
        tag.addEventListener('click', function() {
            window.location.href = `province-detail.html?province=${encodeURIComponent(province)}`;
        });
        
        provincesList.appendChild(tag);
    });
    
    // 如果没有访问过的省份，显示提示信息
    if (visitedProvinces.size === 0) {
        provincesList.innerHTML = '<p class="no-data">暂无访问记录，点击"记录新旅程"开始添加</p>';
    }
}

/**
 * 更新行程统计数据
 * @param {Array} trips - 旅程数据数组
 */
function updateTripStatistics(trips) {
    // 创建已访问省份的集合
    const visitedProvinces = new Set();
    let totalPhotos = 0;
    
    trips.forEach(trip => {
        if (trip.province) {
            visitedProvinces.add(trip.province);
        }
        
        // 统计照片数量
        if (trip.photos && Array.isArray(trip.photos)) {
            totalPhotos += trip.photos.length;
        }
    });
    
    // 更新统计数字
    document.getElementById('visitedCount').textContent = visitedProvinces.size;
    document.getElementById('totalTrips').textContent = trips.length;
    document.getElementById('totalPhotos').textContent = totalPhotos;
}

/**
 * 绑定事件监听器
 */
function bindEventListeners() {
    // 注意：导航栏相关的事件监听器现在由nav.js和component-loader.js管理
    // 这里只保留与地图和页面内容相关的事件监听器
    // 导航栏事件监听器已移至nav.js中的initNavigation函数
    
    // 模态框控制
    const addTripBtn = document.getElementById('addTripBtn');
    const addTripModal = document.getElementById('addTripModal');
    const closeModal = document.getElementById('closeModal');
    const cancelAddTrip = document.getElementById('cancelAddTrip');
    const submitAddTrip = document.getElementById('submitAddTrip');
    
    // 确保元素存在后再添加事件监听器
    if (addTripBtn && addTripModal) {
        // 打开模态框
        addTripBtn.addEventListener('click', function() {
            addTripModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    } else {
        console.warn('模态框相关元素不存在');
    }
    
    // 关闭模态框
    function closeAddTripModal() {
        if (addTripModal) {
            addTripModal.classList.remove('active');
            document.body.style.overflow = '';
            // 重置表单
            const addTripForm = document.getElementById('addTripForm');
            if (addTripForm) {
                addTripForm.reset();
            }
        }
    }
    
    // 确保元素存在后再添加事件监听器
    if (closeModal) {
        closeModal.addEventListener('click', closeAddTripModal);
    }
    
    if (cancelAddTrip) {
        cancelAddTrip.addEventListener('click', closeAddTripModal);
    }
    
    // 点击模态框外部关闭模态框
    if (addTripModal) {
        addTripModal.addEventListener('click', function(e) {
            if (e.target === addTripModal) {
                closeAddTripModal();
            }
        });
    }
    
    // 提交表单
    if (submitAddTrip) {
        submitAddTrip.addEventListener('click', function() {
            submitTripForm();
        });
    }
    
    // 表单提交事件
    const addTripForm = document.getElementById('addTripForm');
    if (addTripForm) {
        addTripForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitTripForm();
        });
    }
}

/**
 * 提交旅程表单
 */
function submitTripForm() {
    try {
        // 获取表单数据
        const provinceSelect = document.getElementById('provinceSelect');
        const tripName = document.getElementById('tripName').value.trim();
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        const companionsInput = document.getElementById('companions').value.trim();
        const thoughts = document.getElementById('thoughts').value.trim();
        const rating = document.querySelector('input[name="rating"]:checked').value;
        
        // 表单验证
        if (!provinceSelect.value) {
            alert('请选择省份');
            return;
        }
        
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
        
        // 创建新旅程对象
        const newTrip = {
            id: generateUniqueId(),
            province: provinceSelect.value,
            name: tripName,
            startDate: startDate,
            endDate: endDate,
            companions: companions,
            thoughts: thoughts,
            rating: parseInt(rating),
            photos: [],
            createTime: new Date().toISOString(),
            updateTime: new Date().toISOString()
        };
        
        // 获取现有旅程数据
        let trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
        
        // 添加新旅程
        trips.push(newTrip);
        
        // 保存到localStorage
        const saveSuccess = StorageManager.setItem(StorageManager.KEYS.TRIPS, trips);
        
        if (saveSuccess) {
            // 刷新数据
            loadTripData();
            
            // 关闭模态框
            document.getElementById('addTripModal').classList.remove('active');
            document.body.style.overflow = '';
            
            // 重置表单
            document.getElementById('addTripForm').reset();
            
            // 提示成功
            alert('旅程添加成功！');
            
            // 跳转到详情页
            window.location.href = `province-detail.html?province=${encodeURIComponent(newTrip.province)}`;
        } else {
            alert('保存失败，请稍后重试');
        }
    } catch (error) {
        console.error('提交表单失败:', error);
        alert('提交失败，请稍后重试');
    }
}

/**
 * 生成唯一ID
 * @returns {string} 唯一ID
 */
function generateUniqueId() {
    return 'trip_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}