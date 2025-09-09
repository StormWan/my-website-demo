/**
 * 初始化旅程数据脚本
 * 设置预设的旅程数据到localStorage中
 */

/**
 * 初始化预设旅程数据
 */
function initPresetTripData() {
    try {
        // 检查是否已经有旅程数据
        let existingTrips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
        
        // 预设的旅程数据
        const presetTrips = [
            {
                id: generateUniqueId(),
                province: '福建',
                city: '厦门',
                name: '厦门鼓浪屿之旅',
                startDate: '2023-05-15',
                endDate: '2023-05-20',
                companions: ['家人'],
                thoughts: '厦门是一座美丽的海滨城市，鼓浪屿的建筑风格独特，海鲜美食令人难忘。',
                rating: 5,
                photos: [
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/xiamen1/600/400', description: '鼓浪屿海滨', date: '2023-05-16' },
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/xiamen2/600/400', description: '厦门大学', date: '2023-05-17' }
                ],
                createTime: new Date('2023-05-20').toISOString(),
                updateTime: new Date('2023-05-20').toISOString()
            },
            {
                id: generateUniqueId(),
                province: '广东',
                city: '江门',
                name: '江门开平碉楼之旅',
                startDate: '2023-07-10',
                endDate: '2023-07-13',
                companions: ['朋友'],
                thoughts: '开平碉楼展现了独特的侨乡文化，建筑风格中西合璧，非常值得一看。',
                rating: 4,
                photos: [
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/jiangmen1/600/400', description: '开平碉楼群', date: '2023-07-11' }
                ],
                createTime: new Date('2023-07-13').toISOString(),
                updateTime: new Date('2023-07-13').toISOString()
            },
            {
                id: generateUniqueId(),
                province: '湖南',
                city: '郴州',
                name: '郴州东江湖之旅',
                startDate: '2023-08-20',
                endDate: '2023-08-23',
                companions: ['家人'],
                thoughts: '东江湖的雾气缭绕，山水风光优美，高椅岭的丹霞地貌令人惊叹。',
                rating: 5,
                photos: [
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/chenzhou1/600/400', description: '东江湖晨雾', date: '2023-08-21' },
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/chenzhou2/600/400', description: '高椅岭丹霞地貌', date: '2023-08-22' }
                ],
                createTime: new Date('2023-08-23').toISOString(),
                updateTime: new Date('2023-08-23').toISOString()
            },
            {
                id: generateUniqueId(),
                province: '湖北',
                city: '恩施',
                name: '恩施大峡谷之旅',
                startDate: '2023-09-15',
                endDate: '2023-09-19',
                companions: ['朋友'],
                thoughts: '恩施大峡谷的自然风光壮观，云龙地缝和七星寨景区各具特色。',
                rating: 5,
                photos: [
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/enshi1/600/400', description: '恩施大峡谷', date: '2023-09-16' }
                ],
                createTime: new Date('2023-09-19').toISOString(),
                updateTime: new Date('2023-09-19').toISOString()
            },
            {
                id: generateUniqueId(),
                province: '四川',
                city: '成都',
                name: '成都美食之旅',
                startDate: '2023-10-01',
                endDate: '2023-10-06',
                companions: ['家人'],
                thoughts: '成都不仅有丰富的美食，还有熊猫基地和都江堰等著名景点，是一座休闲宜居的城市。',
                rating: 5,
                photos: [
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/chengdu1/600/400', description: '大熊猫基地', date: '2023-10-02' },
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/chengdu2/600/400', description: '都江堰水利工程', date: '2023-10-03' }
                ],
                createTime: new Date('2023-10-06').toISOString(),
                updateTime: new Date('2023-10-06').toISOString()
            },
            {
                id: generateUniqueId(),
                province: '重庆',
                city: '重庆',
                name: '重庆山城之旅',
                startDate: '2023-10-07',
                endDate: '2023-10-10',
                companions: ['家人'],
                thoughts: '重庆的山城地貌独特，火锅美味，洪崖洞夜景迷人。',
                rating: 4,
                photos: [
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/chongqing1/600/400', description: '洪崖洞夜景', date: '2023-10-08' }
                ],
                createTime: new Date('2023-10-10').toISOString(),
                updateTime: new Date('2023-10-10').toISOString()
            },
            {
                id: generateUniqueId(),
                province: '广东',
                city: '广州',
                name: '广州羊城之旅',
                startDate: '2023-11-12',
                endDate: '2023-11-15',
                companions: ['朋友'],
                thoughts: '广州是一座历史悠久的城市，有着丰富的岭南文化和美食。',
                rating: 4,
                photos: [
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/guangzhou1/600/400', description: '广州塔', date: '2023-11-13' },
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/guangzhou2/600/400', description: '陈家祠', date: '2023-11-14' }
                ],
                createTime: new Date('2023-11-15').toISOString(),
                updateTime: new Date('2023-11-15').toISOString()
            },
            {
                id: generateUniqueId(),
                province: '广东',
                city: '深圳',
                name: '深圳特区之旅',
                startDate: '2023-12-01',
                endDate: '2023-12-03',
                companions: ['同事'],
                thoughts: '深圳是一座现代化的城市，高楼林立，科技感十足。',
                rating: 4,
                photos: [
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/shenzhen1/600/400', description: '深圳CBD', date: '2023-12-02' }
                ],
                createTime: new Date('2023-12-03').toISOString(),
                updateTime: new Date('2023-12-03').toISOString()
            },
            {
                id: generateUniqueId(),
                province: '广东',
                city: '惠州',
                name: '惠州双月湾之旅',
                startDate: '2024-01-15',
                endDate: '2024-01-18',
                companions: ['家人'],
                thoughts: '双月湾的海滩干净美丽，是度假放松的好去处。',
                rating: 4,
                photos: [
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/huizhou1/600/400', description: '双月湾海滩', date: '2024-01-16' }
                ],
                createTime: new Date('2024-01-18').toISOString(),
                updateTime: new Date('2024-01-18').toISOString()
            },
            {
                id: generateUniqueId(),
                province: '广西',
                city: '柳州',
                name: '柳州螺蛳粉之旅',
                startDate: '2024-02-10',
                endDate: '2024-02-13',
                companions: ['朋友'],
                thoughts: '柳州的螺蛳粉名不虚传，此外柳江夜景也很美。',
                rating: 4,
                photos: [
                    { id: generateUniqueId(), url: 'https://picsum.photos/seed/liuzhou1/600/400', description: '柳江夜景', date: '2024-02-11' }
                ],
                createTime: new Date('2024-02-13').toISOString(),
                updateTime: new Date('2024-02-13').toISOString()
            }
        ];
        
        // 检查是否已经初始化过数据
        const dataInfo = StorageManager.getItem(StorageManager.KEYS.DATA_INFO, {});
        
        if (existingTrips && existingTrips.length > 0 && dataInfo.initialized) {
            console.log('数据已经初始化过，跳过重复初始化');
            return;
        }
        
        // 创建现有旅程的标识集合（用于去重）
        const existingTripKeys = new Set();
        existingTrips.forEach(trip => {
            // 使用省份和城市作为唯一标识
            const key = `${trip.province || ''}-${trip.city || ''}`;
            existingTripKeys.add(key);
        });
        
        // 添加不存在的预设旅程
        const tripsToAdd = [];
        presetTrips.forEach(presetTrip => {
            const key = `${presetTrip.province}-${presetTrip.city}`;
            if (!existingTripKeys.has(key)) {
                tripsToAdd.push(presetTrip);
            }
        });
        
        // 合并数据
        const mergedTrips = [...existingTrips, ...tripsToAdd];
        
        // 保存合并后的数据到localStorage
        StorageManager.setItem(StorageManager.KEYS.TRIPS, mergedTrips);
        
        if (tripsToAdd.length > 0) {
            console.log(`成功添加${tripsToAdd.length}个预设旅程数据`);
            
            // 设置数据版本信息
            const updatedDataInfo = {
                version: '1.0.0',
                initialized: true,
                initTime: new Date().toISOString(),
                lastUpdateTime: new Date().toISOString()
            };
            StorageManager.setItem(StorageManager.KEYS.DATA_INFO, updatedDataInfo);
        } else {
            console.log('所有预设旅程数据已存在');
        }
    } catch (error) {
        console.error('初始化预设旅程数据失败:', error);
    }
}

/**
 * 生成唯一ID
 * @returns {string} 唯一ID
 */
function generateUniqueId() {
    return 'trip_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * 在页面加载完成后初始化数据
 */
if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        // 确保StorageManager已经加载
        if (typeof StorageManager !== 'undefined') {
            initPresetTripData();
        } else {
            // 如果StorageManager尚未加载，等待一段时间后重试
            setTimeout(function() {
                if (typeof StorageManager !== 'undefined') {
                    initPresetTripData();
                } else {
                    console.error('StorageManager未加载，无法初始化数据');
                }
            }, 1000);
        }
    });
}

// 导出函数以便在其他地方调用
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {
        initPresetTripData
    };
}