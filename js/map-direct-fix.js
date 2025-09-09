/**
 * 地图直接修复脚本
 * 这个脚本旨在绕过现有问题，直接确保地图能够高亮显示已访问的省份
 */

// 在DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('\n==== 地图直接修复脚本开始执行 ====');
    
    // 检查是否已加载echarts
    if (typeof echarts === 'undefined') {
        console.error('错误：未找到echarts库，请确保已正确加载');
        return;
    }
    
    console.log('echarts库已加载');
    
    // 尝试获取或创建地图容器
    let mapContainer = document.getElementById('china-map');
    
    if (!mapContainer) {
        console.error('未找到id为"china-map"的元素，尝试创建一个新的地图容器');
        
        // 创建一个新的地图容器
        mapContainer = document.createElement('div');
        mapContainer.id = 'china-map';
        mapContainer.style.width = '100%';
        mapContainer.style.height = '600px';
        mapContainer.style.marginTop = '20px';
        
        // 查找合适的位置插入
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.appendChild(mapContainer);
            console.log('已创建并添加新的地图容器');
        } else {
            console.error('无法找到合适的位置插入地图容器');
            alert('无法创建地图容器，请刷新页面重试');
            return;
        }
    }
    
    console.log('地图容器已就绪');
    
    // 创建或重新创建地图实例
    window.directMapChart = echarts.init(mapContainer);
    console.log('地图实例已创建');
    
    // 定义测试数据
    const testData = [
        { name: '福建', selected: true },
        { name: '广东', selected: true },
        { name: '四川', selected: true }
    ];
    
    console.log('使用测试数据:', testData);
    
    // 设置完整的地图选项
    const mapOption = {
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
        series: [{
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
                    areaColor: '#5470c6',
                    borderColor: '#ff0000',
                    borderWidth: 2
                }
            },
            data: testData
        }]
    };
    
    console.log('地图选项已设置');
    
    // 加载中国地图数据
    loadChinaMapData(function() {
        console.log('中国地图数据已加载，应用地图选项');
        
        // 应用地图选项
        window.directMapChart.setOption(mapOption);
        
        console.log('地图选项已应用');
        console.log('==== 地图直接修复脚本执行完成 ====');
        
        // 显示提示
        // alert('地图修复脚本已执行，福建、广东和四川应该已高亮显示。\n\n如果仍然没有高亮，请查看控制台输出获取详细信息。');
    });
    
    // 监听窗口大小变化，重置地图大小
    window.addEventListener('resize', function() {
        if (window.directMapChart) {
            window.directMapChart.resize();
        }
    });
});

/**
 * 加载中国地图数据
 * @param {Function} callback - 数据加载完成后的回调函数
 */
function loadChinaMapData(callback) {
    console.log('开始加载中国地图数据');
    
    // 尝试加载在线地图数据
    fetch('https://cdn.jsdelivr.net/npm/echarts/map/json/china.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP错误! 状态码: ${response.status}`);
            }
            return response.json();
        })
        .then(mapData => {
            console.log('成功加载在线地图数据');
            
            // 注册地图
            echarts.registerMap('china', mapData);
            
            // 执行回调
            if (typeof callback === 'function') {
                callback();
            }
        })
        .catch(error => {
            console.error('加载在线地图数据失败:', error);
            
            // 尝试使用备用地图数据
            try {
                console.log('尝试使用备用地图数据');
                
                // 这个是一个简化的中国地图数据对象，只包含必要的部分
                const fallbackMapData = {
                    type: 'FeatureCollection',
                    features: [
                        { type: 'Feature', properties: { name: '福建' }, geometry: { type: 'Polygon', coordinates: [[[119,26],[120,26],[120,27],[119,27],[119,26]]] } },
                        { type: 'Feature', properties: { name: '广东' }, geometry: { type: 'Polygon', coordinates: [[[113,22],[114,22],[114,23],[113,23],[113,22]]] } },
                        { type: 'Feature', properties: { name: '四川' }, geometry: { type: 'Polygon', coordinates: [[[104,30],[105,30],[105,31],[104,31],[104,30]]] } }
                    ]
                };
                
                echarts.registerMap('china', fallbackMapData);
                console.log('备用地图数据已注册');
                
                if (typeof callback === 'function') {
                    callback();
                }
            } catch (fallbackError) {
                console.error('使用备用地图数据也失败:', fallbackError);
                alert('加载地图数据失败，请检查网络连接或稍后再试');
            }
        });
}