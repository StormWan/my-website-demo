/**
 * 地图修复脚本
 * 用于直接设置测试数据并更新地图
 */

// 等待DOM加载完成
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        console.log('=== 地图修复脚本启动 ===');
        
        // 检查是否有测试数据，如果没有则添加
        checkAndAddTestData();
        
        // 5秒后再次尝试更新地图（确保所有资源都已加载）
        setTimeout(function() {
            forceUpdateMap();
        }, 5000);
        
        console.log('=== 地图修复脚本完成初始化 ===');
    });
}

/**
 * 检查并添加测试数据
 */
function checkAndAddTestData() {
    try {
        console.log('检查localStorage数据...');
        
        // 检查StorageManager是否存在
        if (typeof StorageManager === 'undefined') {
            console.error('StorageManager未定义，尝试直接使用localStorage');
            
            // 直接使用localStorage
            let trips = [];
            const tripsStr = localStorage.getItem('personal_growth_trips');
            if (tripsStr) {
                try {
                    trips = JSON.parse(tripsStr);
                } catch (e) {
                    console.error('解析localStorage数据失败', e);
                }
            }
            
            // 如果没有数据，添加测试数据
            if (!trips || trips.length === 0) {
                console.log('localStorage中没有数据，添加测试数据...');
                addTestDataToLocalStorage();
            } else {
                console.log(`localStorage中有${trips.length}条数据`);
            }
            
            // 立即更新地图
            setTimeout(forceUpdateMap, 1000);
            return;
        }
        
        // 使用StorageManager获取旅程数据
        const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
        
        if (trips.length === 0) {
            console.log('没有找到旅程数据，添加测试数据...');
            addTestData();
        } else {
            console.log(`找到${trips.length}条旅程记录`);
            
            // 显示前几条记录
            const displayTrips = trips.slice(0, 3);
            displayTrips.forEach((trip, index) => {
                console.log(`${index + 1}. ${trip.province || '未知省份'} - ${trip.name || '未知名称'}`);
            });
        }
        
        // 立即尝试更新地图
        setTimeout(forceUpdateMap, 1000);
    } catch (error) {
        console.error('检查数据时出错:', error);
        
        // 尝试直接使用localStorage添加数据
        addTestDataToLocalStorage();
    }
}

/**
 * 添加测试数据到StorageManager
 */
function addTestData() {
    try {
        if (typeof StorageManager !== 'undefined') {
            const testTrips = [
                {
                    id: 'test_trip_1',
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
                    id: 'test_trip_2',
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
                },
                {
                    id: 'test_trip_3',
                    province: '四川',
                    city: '成都',
                    name: '成都测试之旅',
                    startDate: '2023-03-10',
                    endDate: '2023-03-15',
                    companions: ['家人'],
                    thoughts: '熊猫基地和火锅',
                    rating: 5,
                    photos: [],
                    createTime: new Date().toISOString(),
                    updateTime: new Date().toISOString()
                }
            ];
            
            // 保存到StorageManager
            const saveSuccess = StorageManager.setItem(StorageManager.KEYS.TRIPS, testTrips);
            
            if (saveSuccess) {
                console.log('已成功添加3条测试旅程数据');
            } else {
                console.error('保存测试数据失败');
                
                // 尝试直接保存到localStorage
                addTestDataToLocalStorage();
            }
        }
    } catch (error) {
        console.error('添加测试数据时出错:', error);
        
        // 尝试直接保存到localStorage
        addTestDataToLocalStorage();
    }
}

/**
 * 直接添加测试数据到localStorage
 */
function addTestDataToLocalStorage() {
    try {
        const testTrips = [
            {
                id: 'test_trip_1',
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
                id: 'test_trip_2',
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
        
        localStorage.setItem('personal_growth_trips', JSON.stringify(testTrips));
        console.log('已直接添加测试数据到localStorage');
        
        // 尝试通知用户
        if (typeof alert !== 'undefined') {
            alert('已添加测试旅程数据，地图应该显示福建和广东已访问');
        }
    } catch (error) {
        console.error('直接添加测试数据到localStorage时出错:', error);
    }
}

/**
 * 强制更新地图
 */
function forceUpdateMap() {
    try {
        console.log('尝试强制更新地图...');
        
        // 检查是否存在updateMapVisitedStatus函数
        if (typeof window.updateMapVisitedStatus === 'function') {
            console.log('找到updateMapVisitedStatus函数，准备调用');
            
            // 尝试从localStorage获取数据并直接传递给函数
            let trips = [];
            try {
                // 使用正确的键名获取数据
                const tripsStr = localStorage.getItem('personal_growth_trips');
                if (tripsStr) {
                    trips = JSON.parse(tripsStr);
                    console.log('从localStorage获取到旅程数据:', trips);
                } else {
                    console.log('localStorage中没有找到旅程数据');
                }
            } catch (error) {
                console.error('获取localStorage数据时出错:', error);
            }
            
            // 如果没有数据，提供默认的测试数据
            if (trips.length === 0) {
                console.log('没有找到现有数据，使用默认测试数据');
                trips = [
                    {id: 'test_trip_1', province: '福建', city: '厦门', name: '厦门测试之旅', 
                     startDate: '2023-01-15', endDate: '2023-01-20', rating: 5},
                    {id: 'test_trip_2', province: '广东', city: '广州', name: '广州测试之旅', 
                     startDate: '2023-02-01', endDate: '2023-02-07', rating: 4},
                    {id: 'test_trip_3', province: '四川', city: '成都', name: '成都测试之旅', 
                     startDate: '2023-03-10', endDate: '2023-03-15', rating: 5}
                ];
                // 保存测试数据到localStorage
                localStorage.setItem('personal_growth_trips', JSON.stringify(trips));
                console.log('已保存默认测试数据到localStorage');
            }
            
            // 调用地图更新函数
            window.updateMapVisitedStatus(trips);
            
            console.log('地图更新函数已调用');
        } else {
            console.log('未找到updateMapVisitedStatus函数');
            
            // 检查地图实例是否存在
            if (typeof window.mapChart === 'undefined' || window.mapChart === null) {
                console.error('地图实例不存在，无法更新');
                return;
            }
            
            // 获取数据
            let trips = [];
            
            // 尝试从StorageManager获取数据
            if (typeof StorageManager !== 'undefined') {
                trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
            }
            
            // 如果StorageManager没有数据，尝试直接从localStorage获取
            if (trips.length === 0) {
                try {
                    // 使用正确的键名：personal_growth_trips
                    const tripsStr = localStorage.getItem('personal_growth_trips');
                    if (tripsStr) {
                        trips = JSON.parse(tripsStr);
                    }
                } catch (e) {
                    console.error('直接从localStorage获取数据失败', e);
                }
            }
            
            // 如果仍然没有数据，使用默认数据
            if (trips.length === 0) {
                console.log('没有找到数据，使用默认测试数据更新地图');
                trips = [
                    {id: 'test_trip_1', province: '福建', city: '厦门', name: '厦门测试之旅'},
                    {id: 'test_trip_2', province: '广东', city: '广州', name: '广州测试之旅'},
                    {id: 'test_trip_3', province: '四川', city: '成都', name: '成都测试之旅'}
                ];
            }
            
            console.log(`使用${trips.length}条数据更新地图`);
            
            // 创建已访问省份的集合
            const visitedProvinces = new Set();
            trips.forEach(trip => {
                if (trip.province) {
                    visitedProvinces.add(trip.province);
                }
            });
            
            console.log(`已访问省份: ${Array.from(visitedProvinces).join(', ')}`);
            
            // 转换为地图需要的格式
            const mapData = Array.from(visitedProvinces).map(province => ({
                name: province,
                selected: true
            }));
            
            // 获取当前地图选项
            const currentOption = window.mapChart.getOption();
            console.log('当前地图选项:', currentOption);
            
            // 尝试更新地图
            console.log('准备更新地图数据...');
            window.mapChart.setOption({
                series: [{
                    data: mapData
                }]
            });
            
            console.log('地图更新命令已发送');
            
            // 再次尝试更新（有时需要多次更新才能生效）
            setTimeout(function() {
                window.mapChart.setOption({
                    series: [{
                        data: mapData
                    }]
                });
                console.log('地图再次更新命令已发送');
            }, 1000);
        }
        
    } catch (error) {
        console.error('强制更新地图时出错:', error);
    }
}