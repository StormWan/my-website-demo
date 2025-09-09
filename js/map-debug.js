/**
 * 地图调试脚本
 * 用于检查地图数据和localStorage中的旅程数据
 */

// 等待DOM加载完成
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(function() {
            console.log('=== 地图调试信息开始 ===');
            
            // 检查localStorage中的数据
            checkLocalStorageData();
            
            // 检查地图实例
            checkMapInstance();
            
            // 检查访问过的省份
            checkVisitedProvinces();
            
            // 尝试手动更新地图
            tryUpdateMap();
            
            console.log('=== 地图调试信息结束 ===');
        }, 2000); // 延迟2秒，确保地图和数据都已加载
    });
}

/**
 * 检查localStorage中的数据
 */
function checkLocalStorageData() {
    try {
        console.log('1. 检查localStorage数据:');
        
        // 检查StorageManager是否存在
        if (typeof StorageManager !== 'undefined') {
            console.log('   StorageManager已加载');
            
            // 获取旅程数据
            const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
            console.log(`   找到${trips.length}条旅程记录`);
            
            // 打印前几条旅程记录
            if (trips.length > 0) {
                console.log('   前3条旅程记录:');
                const displayTrips = trips.slice(0, 3);
                displayTrips.forEach((trip, index) => {
                    console.log(`   ${index + 1}. ${trip.province} - ${trip.name} (${trip.startDate}至${trip.endDate})`);
                });
            } else {
                console.log('   注意：localStorage中没有旅程数据');
                
                // 如果没有数据，尝试添加一些测试数据
                console.log('   尝试添加测试数据...');
                addTestTripData();
            }
        } else {
            console.log('   错误：StorageManager未加载');
        }
    } catch (error) {
        console.error('检查localStorage数据时出错:', error);
    }
}

/**
 * 检查地图实例
 */
function checkMapInstance() {
    try {
        console.log('\n2. 检查地图实例:');
        
        // 检查echarts是否存在
        if (typeof echarts !== 'undefined') {
            console.log('   ECharts已加载');
        } else {
            console.log('   错误：ECharts未加载');
        }
        
        // 检查地图实例
        if (typeof window.mapChart !== 'undefined' && window.mapChart !== null) {
            console.log('   地图实例已创建');
            
            // 获取地图选项
            const option = window.mapChart.getOption();
            if (option && option.series && option.series.length > 0) {
                console.log(`   地图当前有${option.series[0].data ? option.series[0].data.length : 0}个选中的区域`);
            }
        } else {
            console.log('   错误：地图实例未创建');
        }
        
        // 检查地图容器
        const mapContainer = document.getElementById('china-map');
        if (mapContainer) {
            console.log(`   地图容器尺寸: ${mapContainer.offsetWidth}x${mapContainer.offsetHeight}`);
            
            // 检查容器内容
            if (mapContainer.querySelector('.map-error')) {
                console.log('   地图加载失败，显示错误信息');
            } else if (mapContainer.querySelector('.map-placeholder')) {
                console.log('   地图加载失败，显示占位符');
            } else {
                console.log('   地图容器内容正常');
            }
        }
    } catch (error) {
        console.error('检查地图实例时出错:', error);
    }
}

/**
 * 检查访问过的省份
 */
function checkVisitedProvinces() {
    try {
        console.log('\n3. 检查访问过的省份:');
        
        // 获取旅程数据
        let trips = [];
        if (typeof StorageManager !== 'undefined') {
            trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
        }
        
        // 创建已访问省份的集合
        const visitedProvinces = new Set();
        trips.forEach(trip => {
            if (trip.province) {
                visitedProvinces.add(trip.province);
            }
        });
        
        console.log(`   已访问的省份数量: ${visitedProvinces.size}`);
        if (visitedProvinces.size > 0) {
            console.log('   已访问的省份:', Array.from(visitedProvinces).join(', '));
        }
        
        // 检查省份名称是否与地图数据匹配
        const standardProvinceNames = [
            '北京', '天津', '河北', '山西', '内蒙古',
            '辽宁', '吉林', '黑龙江',
            '上海', '江苏', '浙江', '安徽', '福建', '江西', '山东',
            '河南', '湖北', '湖南',
            '广东', '广西', '海南',
            '重庆', '四川', '贵州', '云南', '西藏',
            '陕西', '甘肃', '青海', '宁夏', '新疆',
            '香港', '澳门', '台湾'
        ];
        
        // 检查是否有不匹配的省份名称
        let unmatched = false;
        visitedProvinces.forEach(province => {
            if (!standardProvinceNames.includes(province)) {
                console.log(`   警告：省份名称"${province}"可能与地图数据不匹配`);
                unmatched = true;
            }
        });
        
        if (!unmatched && visitedProvinces.size > 0) {
            console.log('   所有省份名称与地图数据匹配');
        }
    } catch (error) {
        console.error('检查访问过的省份时出错:', error);
    }
}

/**
 * 尝试手动更新地图
 */
function tryUpdateMap() {
    try {
        console.log('\n4. 尝试手动更新地图:');
        
        if (typeof window.mapChart !== 'undefined' && window.mapChart !== null) {
            // 获取旅程数据
            let trips = [];
            if (typeof StorageManager !== 'undefined') {
                trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
            }
            
            // 创建已访问省份的集合
            const visitedProvinces = new Set();
            trips.forEach(trip => {
                if (trip.province) {
                    visitedProvinces.add(trip.province);
                }
            });
            
            // 转换为地图需要的格式
            const mapData = Array.from(visitedProvinces).map(province => ({
                name: province,
                selected: true
            }));
            
            console.log(`   准备更新地图，选中${mapData.length}个省份`);
            
            // 直接设置地图选项
            window.mapChart.setOption({
                series: [{
                    data: mapData
                }]
            });
            
            console.log('   地图更新完成');
        } else {
            console.log('   无法更新地图，地图实例不存在');
        }
    } catch (error) {
        console.error('尝试更新地图时出错:', error);
    }
}

/**
 * 添加测试旅程数据
 */
function addTestTripData() {
    try {
        if (typeof StorageManager !== 'undefined') {
            // 检查是否已经有init-trip-data.js文件
            if (typeof initPresetTripData === 'function') {
                console.log('   调用initPresetTripData添加预设数据');
                initPresetTripData();
            } else {
                // 创建测试数据
                const testTrips = [
                    {
                        id: 'trip_test_1',
                        province: '福建',
                        city: '厦门',
                        name: '厦门测试之旅',
                        startDate: '2023-01-15',
                        endDate: '2023-01-20',
                        companions: ['家人'],
                        thoughts: '美丽的海滨城市',
                        rating: 5,
                        photos: [],
                        createTime: new Date().toISOString(),
                        updateTime: new Date().toISOString()
                    },
                    {
                        id: 'trip_test_2',
                        province: '广东',
                        city: '广州',
                        name: '广州测试之旅',
                        startDate: '2023-02-01',
                        endDate: '2023-02-07',
                        companions: ['朋友'],
                        thoughts: '美食之都',
                        rating: 4,
                        photos: [],
                        createTime: new Date().toISOString(),
                        updateTime: new Date().toISOString()
                    }
                ];
                
                // 保存到localStorage
                StorageManager.setItem(StorageManager.KEYS.TRIPS, testTrips);
                console.log('   已添加2条测试旅程数据');
            }
        }
    } catch (error) {
        console.error('添加测试数据时出错:', error);
    }
}