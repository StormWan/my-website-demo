/**
 * 简单的地图测试脚本
 * 添加一个测试按钮，用于手动触发地图更新
 */

// 等待DOM加载完成
window.addEventListener('DOMContentLoaded', function() {
    console.log('map-test.js已加载');
    
    // 检查页面结构
    console.log('页面元素检查：');
    console.log('china-map元素:', document.getElementById('china-map'));
    
    // 检查echarts是否加载
    console.log('echarts是否加载:', typeof echarts !== 'undefined');
    
    // 检查mapChart实例
    console.log('mapChart实例是否存在:', typeof window.mapChart !== 'undefined');
    
    // 不再创建测试按钮，地图更新功能已集成到正常流程中
    
    // 尝试自动更新地图
    setTimeout(tryAutoUpdateMap, 2000);
    
    // 添加详细的地图状态监控
    setInterval(checkMapStatusDetailed, 3000);
});

/**
 * 创建测试按钮
 */
function createTestButton() {
    try {
        // 检查是否已存在测试按钮
        if (document.getElementById('map-test-button')) {
            return;
        }
        
        // 创建按钮容器
        const buttonContainer = document.createElement('div');
        buttonContainer.style.position = 'fixed';
        buttonContainer.style.top = '20px';
        buttonContainer.style.right = '20px';
        buttonContainer.style.zIndex = '1000';
        
        // 创建测试按钮
        const testButton = document.createElement('button');
        testButton.id = 'map-test-button';
        testButton.innerText = '测试地图更新';
        testButton.style.padding = '10px 20px';
        testButton.style.backgroundColor = '#007bff';
        testButton.style.color = 'white';
        testButton.style.border = 'none';
        testButton.style.borderRadius = '5px';
        testButton.style.cursor = 'pointer';
        testButton.style.fontSize = '14px';
        
        // 添加点击事件
        testButton.addEventListener('click', function() {
            testMapUpdate();
        });
        
        // 添加到页面
        buttonContainer.appendChild(testButton);
        document.body.appendChild(buttonContainer);
        
        console.log('测试按钮已添加到页面右上角');
    } catch (error) {
        console.error('创建测试按钮时出错:', error);
    }
}

/**
 * 测试地图更新
 */
function testMapUpdate() {
    try {
        console.log('\n==== 开始测试地图更新 ====');
        
        // 检查并准备测试数据
        const testData = [
            { name: '福建', selected: true },
            { name: '广东', selected: true },
            { name: '四川', selected: true }
        ];
        
        console.log('使用测试数据:', testData);
        
        // 检查地图实例
        if (!window.mapChart) {
            console.error('未找到地图实例，尝试创建新实例...');
            
            tryCreateMapInstance();
            
            // 等待地图实例创建完成
            setTimeout(() => {
                if (window.mapChart) {
                    console.log('地图实例已创建，尝试再次更新');
                    testMapUpdateWithData(testData);
                } else {
                    console.error('仍然无法创建地图实例');
                    alert('无法创建地图实例，请检查echarts库是否正确加载');
                }
            }, 2000);
            
            return;
        }
        
        // 尝试多种方式更新地图
        console.log('尝试方式1: 直接更新series.data');
        try {
            window.mapChart.setOption({
                series: [{
                    data: testData
                }]
            });
            console.log('方式1更新命令已发送');
        } catch (e1) {
            console.error('方式1更新失败:', e1);
        }
        
        // 方式2：更新完整的series配置
        setTimeout(() => {
            console.log('尝试方式2: 更新完整的series配置');
            try {
                window.mapChart.setOption({
                    series: [{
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
                        data: testData
                    }]
                });
                console.log('方式2更新命令已发送');
            } catch (e2) {
                console.error('方式2更新失败:', e2);
            }
        }, 1000);
        
        // 方式3：更新整个选项对象
        setTimeout(() => {
            console.log('尝试方式3: 更新整个选项对象');
            try {
                const fullOption = {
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
                                areaColor: '#5470c6'
                            }
                        },
                        data: testData
                    }]
                };
                
                window.mapChart.setOption(fullOption, true); // 使用true强制替换
                console.log('方式3更新命令已发送');
            } catch (e3) {
                console.error('方式3更新失败:', e3);
            }
        }, 2000);
        
        // 显示结果和状态
        setTimeout(() => {
            console.log('==== 地图更新测试完成 ====');
            
            // 显示当前地图状态信息
            showMapStatus();
            
            // 提示用户
            alert('地图更新测试已完成，请查看控制台输出获取详细信息。\n\n如果地图仍然没有高亮显示，很可能是地图数据加载问题或echarts库的兼容性问题。');
            
        }, 3000);
        
    } catch (error) {
        console.error('测试地图更新时出错:', error);
        alert('测试地图更新失败：' + error.message);
    }
}

/**
 * 使用指定数据更新地图
 * @param {Array} data - 地图数据
 */
function testMapUpdateWithData(data) {
    try {
        if (!window.mapChart) {
            console.error('无法更新地图：未找到地图实例');
            return;
        }
        
        console.log('使用指定数据更新地图:', data);
        
        // 直接更新地图
        window.mapChart.setOption({
            series: [{
                data: data
            }]
        });
        
        console.log('地图更新命令已发送');
        
    } catch (error) {
        console.error('使用指定数据更新地图时出错:', error);
    }
}

/**
 * 尝试自动更新地图
 */
function tryAutoUpdateMap() {
    try {
        console.log('尝试自动更新地图...');
        
        // 检查地图实例
        if (!window.mapChart) {
            console.log('未找到地图实例，无法自动更新');
            return;
        }
        
        // 准备测试数据
        const testData = [
            { name: '福建', selected: true },
            { name: '广东', selected: true }
        ];
        
        console.log('自动更新地图数据:', testData);
        
        // 直接更新地图
        window.mapChart.setOption({
            series: [{
                data: testData
            }]
        });
        
        console.log('自动更新地图命令已发送');
        
    } catch (error) {
        console.error('自动更新地图时出错:', error);
    }
}

/**
 * 检查地图状态详细信息
 */
function checkMapStatusDetailed() {
    console.log('\n==== 地图状态详细检查 ====');
    
    // 检查地图容器
    const mapContainer = document.getElementById('china-map');
    if (mapContainer) {
        console.log('地图容器尺寸:', mapContainer.offsetWidth, 'x', mapContainer.offsetHeight);
        console.log('地图容器内容:', mapContainer.innerHTML.substring(0, 100) + (mapContainer.innerHTML.length > 100 ? '...' : ''));
    } else {
        console.error('地图容器不存在');
        return;
    }
    
    // 检查echarts
    if (typeof echarts === 'undefined') {
        console.error('echarts库未加载');
        return;
    }
    
    // 检查mapChart实例
    if (!window.mapChart) {
        console.warn('mapChart实例不存在');
        // 尝试重新创建地图实例
        tryCreateMapInstance();
        return;
    }
    
    // 检查地图实例类型
    console.log('mapChart实例类型:', window.mapChart.constructor.name);
    
    // 检查地图是否有getOption方法
    console.log('mapChart.has getOption:', typeof window.mapChart.getOption === 'function');
    
    // 获取并检查当前地图选项
    try {
        const currentOption = window.mapChart.getOption();
        console.log('当前地图选项是否存在:', !!currentOption);
        
        if (currentOption) {
            console.log('地图series数量:', currentOption.series ? currentOption.series.length : 0);
            
            if (currentOption.series && currentOption.series[0]) {
                const series0 = currentOption.series[0];
                console.log('第一个series类型:', series0.type);
                console.log('第一个series地图类型:', series0.map);
                console.log('第一个series数据数量:', series0.data ? series0.data.length : 0);
                
                // 检查已选择的省份
                if (series0.data) {
                    const selectedProvinces = series0.data
                        .filter(item => item.selected)
                        .map(item => item.name);
                    
                    console.log('当前已选择的省份数量:', selectedProvinces.length);
                    if (selectedProvinces.length > 0) {
                        console.log('当前已选择的省份:', selectedProvinces);
                    }
                }
            }
        }
    } catch (error) {
        console.error('获取地图选项时出错:', error);
    }
    
    // 检查地图是否渲染完成
    try {
        const isRendered = window.mapChart.isDisposed() === false;
        console.log('地图是否已渲染:', isRendered);
    } catch (error) {
        console.error('检查地图渲染状态时出错:', error);
    }
    
    console.log('========================');
}

/**
 * 尝试重新创建地图实例
 */
function tryCreateMapInstance() {
    try {
        console.log('尝试重新创建地图实例...');
        
        const mapContainer = document.getElementById('china-map');
        if (!mapContainer) {
            console.error('无法创建地图实例：地图容器不存在');
            return;
        }
        
        // 清除容器内容
        mapContainer.innerHTML = '';
        
        // 重新创建地图实例
        const newMapChart = echarts.init(mapContainer);
        
        // 存储到全局
        window.mapChart = newMapChart;
        
        console.log('地图实例已重新创建');
        
        // 尝试加载地图数据
        loadBasicMapData(newMapChart);
        
    } catch (error) {
        console.error('重新创建地图实例失败:', error);
    }
}

/**
 * 加载基本地图数据
 * @param {Object} mapChart - ECharts地图实例
 */
function loadBasicMapData(mapChart) {
    try {
        console.log('尝试加载基本地图数据...');
        
        // 初始化地图配置选项
        const basicOption = {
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
                        areaColor: '#5470c6'
                    }
                },
                data: []
            }]
        };
        
        // 设置基本选项
        mapChart.setOption(basicOption);
        
        // 尝试使用在线地图数据
        fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json')
            .then(res => res.json())
            .then(china => {
                console.log('在线地图数据加载成功，尝试注册地图');
                echarts.registerMap('china', china);
                
                // 重新设置选项
                mapChart.setOption(basicOption);
                
                console.log('地图数据注册成功');
                
                // 尝试更新地图状态
                setTimeout(() => {
                    if (window.updateMapVisitedStatus) {
                        window.updateMapVisitedStatus();
                    } else {
                        console.log('未找到updateMapVisitedStatus函数，尝试使用测试数据更新');
                        testMapUpdate();
                    }
                }, 1000);
            })
            .catch(error => {
                console.warn('在线地图数据加载失败:', error);
                
                // 尝试使用内置的简单地图数据
                try {
                    console.log('尝试使用备用地图数据');
                    // 这里只是为了测试，实际项目中应该有备用的地图数据
                    mapChart.setOption({
                        series: [{
                            data: [
                                {name: '福建', selected: true},
                                {name: '广东', selected: true},
                                {name: '四川', selected: true}
                            ]
                        }]
                    });
                } catch (err) {
                    console.error('使用备用地图数据失败:', err);
                }
            });
        
    } catch (error) {
        console.error('加载基本地图数据时出错:', error);
    }
}

/**
 * 显示地图状态信息
 */
function showMapStatus() {
    try {
        if (!window.mapChart) {
            console.log('未找到地图实例');
            return;
        }
        
        // 获取当前地图选项
        const currentOption = window.mapChart.getOption();
        console.log('当前地图选项:', currentOption);
        
        // 显示已选择的省份
        if (currentOption && currentOption.series && currentOption.series[0] && currentOption.series[0].data) {
            const selectedProvinces = currentOption.series[0].data
                .filter(item => item.selected)
                .map(item => item.name);
            
            console.log('当前已选择的省份:', selectedProvinces);
        } else {
            console.log('未找到地图数据');
        }
        
    } catch (error) {
        console.error('获取地图状态时出错:', error);
    }
}

/**
 * 手动设置测试数据到localStorage
 */
function setTestDataToStorage() {
    try {
        const testTrips = [
            {
                id: 'test_trip_1',
                province: '福建',
                city: '厦门',
                name: '厦门测试之旅',
                startDate: '2023-01-15',
                endDate: '2023-01-20',
                rating: 5
            },
            {
                id: 'test_trip_2',
                province: '广东',
                city: '广州',
                name: '广州测试之旅',
                startDate: '2023-02-01',
                endDate: '2023-02-07',
                rating: 4
            },
            {
                id: 'test_trip_3',
                province: '四川',
                city: '成都',
                name: '成都测试之旅',
                startDate: '2023-03-10',
                endDate: '2023-03-15',
                rating: 5
            }
        ];
        
        // 保存到localStorage
        localStorage.setItem('personal_growth_trips', JSON.stringify(testTrips));
        console.log('已保存测试数据到localStorage');
        
        // 如果有updateMapVisitedStatus函数，调用它
        if (typeof window.updateMapVisitedStatus === 'function') {
            window.updateMapVisitedStatus(testTrips);
        }
        
        return true;
    } catch (error) {
        console.error('保存测试数据到localStorage时出错:', error);
        return false;
    }
}

// 暴露函数到全局，方便手动调用
window.testMapUpdate = testMapUpdate;
window.setTestDataToStorage = setTestDataToStorage;
window.showMapStatus = showMapStatus;