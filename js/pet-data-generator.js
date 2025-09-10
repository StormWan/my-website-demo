/**
 * 宠物数据生成器 - 完整版
 * 专为生成3只猫的丰富数据而设计，支持体重变化曲线和驱虫记录表
 */
class PetDataGenerator {
    constructor() {
        this.storageKey = 'my-website-pets';
        this.petTypes = ['猫'];
        this.catBreeds = ['英短蓝白', '美短虎斑', '橘猫'];
        this.colors = ['白色', '黑色', '棕色', '灰色', '黄色', '橘色', '花色', '蓝白相间', '虎斑纹'];
        this.personalities = ['粘人', '活泼', '聪明', '温顺', '贪吃', '独立', '调皮', '安静', '好奇', '胆小', '友善', '沉稳', '机敏', '有责任心'];
        this.genders = ['雌性', '雄性'];
        this.diaryTags = ['玩具', '开心', '洗澡', '散步', '公园', '生病', '吃饭', '睡觉', '游戏', '训练', '撒娇', '捣乱', '晒太阳', '抓老鼠', '打疫苗'];
        this.growthRecordTitles = [
            '第一次打疫苗', '生日庆祝', '学会新技能', '体检', '绝育手术', 
            '搬家', '交新朋友', '第一次洗澡', '出门旅行', '换牙', 
            '第一次抓老鼠', '第一次上沙发', '第一次生病', '第一次吃零食',
            '体内驱虫', '体外驱虫', '体内外同驱', '剪指甲', '洗澡美容'
        ];
        // 设置当前年份，用于生成最近的日期
        this.currentYear = new Date().getFullYear();
    }

    /**
     * 生成随机日期
     * @param {number} startYear - 开始年份
     * @param {number} endYear - 结束年份
     * @returns {string} 格式化的日期字符串
     */
    generateRandomDate(startYear, endYear) {
        // 使用当前年份作为结束年份，生成更接近当前的数据
        const actualEndYear = endYear || this.currentYear;
        const start = new Date(startYear, 0, 1);
        const end = new Date(actualEndYear, 11, 31);
        const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
        const year = randomDate.getFullYear();
        const month = String(randomDate.getMonth() + 1).padStart(2, '0');
        const day = String(randomDate.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    /**
     * 从数组中随机选择指定数量的元素
     * @param {Array} array - 源数组
     * @param {number} count - 选择数量
     * @returns {Array} 选择的元素数组
     */
    randomSelect(array, count) {
        const shuffled = [...array].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    /**
     * 生成随机重量
     * @param {number} min - 最小值
     * @param {number} max - 最大值
     * @returns {number} 随机重量（保留一位小数）
     */
    generateRandomWeight(min, max) {
        return Math.round((Math.random() * (max - min) + min) * 10) / 10;
    }

    /**
     * 生成宠物头像URL
     * @param {string} petType - 宠物类型
     * @returns {string} 头像URL
     */
    generateAvatar(petType) {
        // 根据宠物类型选择不同的图片ID范围
        let idRange;
        switch (petType) {
            case '猫':
                idRange = { min: 40, max: 60 };
                break;
            case '狗':
                idRange = { min: 200, max: 220 };
                break;
            case '兔子':
                idRange = { min: 300, max: 310 };
                break;
            case '仓鼠':
                idRange = { min: 400, max: 410 };
                break;
            case '鹦鹉':
                idRange = { min: 500, max: 510 };
                break;
            default:
                idRange = { min: 1, max: 100 };
        }
        const id = Math.floor(Math.random() * (idRange.max - idRange.min + 1)) + idRange.min;
        return `https://picsum.photos/id/${id}/200/200`;
    }

    /**
     * 生成照片URL
     * @param {string} petId - 宠物ID
     * @param {number} index - 照片索引
     * @returns {string} 照片URL
     */
    generatePhoto(petId, index) {
        const id = Math.floor(Math.random() * 1000) + 1;
        const date = this.generateRandomDate(2022, 2023);
        return {
            id: `${petId}-${index}`,
            url: `https://picsum.photos/id/${id}/300/300`,
            date: date
        };
    }

    /**
     * 生成成长记录
     * @param {string} petName - 宠物名字
     * @param {number} monthsOld - 宠物年龄（月）
     * @param {number} baseWeight - 基础体重
     * @returns {Object} 成长记录对象
     */
    generateGrowthRecord(petName, monthsOld, baseWeight) {
        const title = this.randomSelect(this.growthRecordTitles, 1)[0];
        
        // 根据宠物年龄生成合理的日期
        const currentDate = new Date();
        const birthYear = currentDate.getFullYear() - Math.floor(monthsOld / 12);
        const birthMonth = currentDate.getMonth() - (monthsOld % 12);
        const birthDate = new Date(birthYear, birthMonth, currentDate.getDate());
        
        // 生成一个在宠物出生后的随机日期
        const randomDays = Math.floor(Math.random() * (monthsOld * 30));
        const recordDate = new Date(birthDate);
        recordDate.setDate(recordDate.getDate() + randomDays);
        const date = this.formatDate(recordDate);
        
        // 根据宠物年龄和基础体重计算合理的体重
        let weight;
        if (monthsOld <= 6) {
            // 幼猫快速生长期
            weight = baseWeight + (Math.random() * 2 + 0.5);
        } else if (monthsOld <= 12) {
            // 青年猫生长期
            weight = baseWeight + (Math.random() * 1.5 + 0.5);
        } else {
            // 成年猫稳定期
            weight = baseWeight + (Math.random() * 1 - 0.5);
        }
        weight = Math.round(weight * 10) / 10;
        
        let content;
        const medicines = ['大宠爱', '福来恩', '拜耳', '海乐妙', '博来恩'];
        const medicine = this.randomSelect(medicines, 1)[0];
        
        // 根据标题生成对应的内容
        switch (title) {
            case '第一次打疫苗':
                content = `今天带${petName}去打第一针疫苗，一开始有点紧张，不过很快就适应了，表现得很勇敢！`;
                break;
            case '生日庆祝':
                const age = Math.floor(Math.random() * 3) + 1;
                content = `${petName}${age}岁生日，准备了它最喜欢的罐头和玩具，度过了愉快的一天。`;
                break;
            case '学会新技能':
                content = `${petName}今天学会了新技能，真是太聪明了！重复练习了几次就掌握了，让我很惊喜。`;
                break;
            case '体检':
                content = `${petName}年度体检，医生说身体很健康，各项指标都很正常，体重${weight}kg，继续保持良好的饮食和运动习惯。`;
                break;
            case '绝育手术':
                content = `${petName}今天做了绝育手术，手术很成功，现在需要好好休息恢复。`;
                break;
            case '体内驱虫':
                content = `今天给${petName}使用了${medicine}进行体内驱虫，希望能有效驱除肠道寄生虫。`;
                break;
            case '体外驱虫':
                content = `今天给${petName}使用了${medicine}进行体外驱虫，预防跳蚤和虱子。`;
                break;
            case '体内外同驱':
                content = `今天给${petName}使用了${medicine}进行体内外同驱，一次解决所有寄生虫问题。`;
                break;
            default:
                content = `今天是个特别的日子，记录下${petName}的这个难忘时刻。`;
        }
        
        // 为每条记录添加唯一ID
        return {
            id: 'record-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
            date: date,
            title: title,
            content: content,
            weight: weight
        };
    }
    
    /**
     * 格式化日期
     * @param {Date} date - 日期对象
     * @returns {string} 格式化的日期字符串 (YYYY-MM-DD)
     */
    formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    /**
     * 生成日记
     * @param {string} petId - 宠物ID
     * @param {number} index - 日记索引
     * @param {string} petName - 宠物名字
     * @returns {Object} 日记对象
     */
    generateDiary(petId, index, petName) {
        // 根据宠物年龄生成合理的日期
        const birthDate = new Date();
        birthDate.setFullYear(birthDate.getFullYear() - 2); // 最近2年内
        const randomDays = Math.floor(Math.random() * 730); // 2年内的随机天数
        const recordDate = new Date(birthDate);
        recordDate.setDate(recordDate.getDate() + randomDays);
        const date = this.formatDate(recordDate);
        
        // 日常点滴标题
        const titles = [
            `${petName}的日常`,
            `可爱的${petName}`,
            `${petName}今天`,
            `和${petName}的一天`,
            `记录${petName}`,
            `${petName}的小确幸`
        ];
        const titleIndex = Math.floor(Math.random() * titles.length);
        const title = titles[titleIndex];
        
        // 猫相关的日记内容模板
        const catDiaryContents = [
            `${petName}今天特别粘人，一直趴在我腿上睡觉，感觉心都要融化了。`,
            `今天给${petName}买了新的逗猫棒，它玩得特别开心，跑来跑去的，看来很喜欢这个新玩具。`,
            `${petName}真是个小吃货，一看到罐头就立刻跑过来，吃得特别香，生怕被抢走似的。`,
            `今天${petName}做了件特别搞笑的事情，它试图跳到书架上，结果没跳上去摔了下来，不过马上又爬起来继续尝试，真是个倔强的小家伙。`,
            `${petName}今天又在阳光下睡着了，姿势特别可爱，忍不住拍了好几张照片。`,
            `今天带${petName}去宠物医院，虽然它一开始很紧张，但是表现得很勇敢，回来后奖励了它最喜欢的零食。`,
            `${petName}最近学会了新技能，会用爪子开门了，真是个聪明的小家伙。`,
            `今天发现${petName}特别喜欢听音乐，一放音乐就会安静下来，趴在旁边听，样子特别可爱。`,
            `${petName}今天有点调皮，把我的袜子藏起来了，找了半天才找到，真是个小调皮鬼。`,
            `最近天气变凉了，${petName}特别喜欢钻到我被窝里睡觉，暖暖的特别舒服。`,
            `今天${petName}居然自己打开了猫粮袋子，偷吃了不少，看来以后要把猫粮放得更高一点了。`,
            `早晨醒来，发现${petName}正蹲在床头盯着我看，好像在说"该起床喂我了"。`,
            `${petName}今天和邻居家的小猫玩了一整天，回来后累得直接倒头就睡。`,
            `今天给${petName}买了新的猫窝，它一开始还不愿意进去，过了一会儿就躺进去不愿意出来了。`,
            `下雨了，${petName}缩在窗台上看雨，一动不动地看了好几个小时，不知道在想什么。`
        ];
        
        // 选择合适的内容
        const contentIndex = Math.floor(Math.random() * catDiaryContents.length);
        const content = catDiaryContents[contentIndex];
        
        return {
            id: `diary-${petId}-${index}`,
            date: date,
            title: title,
            content: content,
            mood: Math.floor(Math.random() * 5) + 1 // 1-5的心情指数
        };
    }

    /**
     * 生成单个宠物数据（猫）
     * @param {number} index - 宠物索引
     * @returns {Object} 宠物对象
     */
    generatePet(index) {
        // 为三只猫分别设置不同的品种和名字
        const catConfigs = [
            { id: 'cat-1', name: '花花', breed: '英短蓝白', color: '蓝白相间', gender: '雌性', baseWeight: 3.8, avatarId: 40 },
            { id: 'cat-2', name: '灰灰', breed: '美短虎斑', color: '虎斑纹', gender: '雄性', baseWeight: 4.2, avatarId: 1074 },
            { id: 'cat-3', name: '橘橘', breed: '橘猫', color: '橘色', gender: '雄性', baseWeight: 5.5, avatarId: 1084 }
        ];
        
        const config = catConfigs[index];
        const type = '猫';
        
        // 设置生日，让每只猫有不同的年龄
        const ages = [2, 1.5, 3]; // 分别是2岁、1.5岁、3岁
        const birthYear = this.currentYear - Math.floor(ages[index]);
        const birthMonth = Math.floor(Math.random() * 12);
        const birthday = `${birthYear}-${String(birthMonth + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`;
        
        // 根据猫的品种和性格特点生成合适的性格标签
        let personality;
        if (config.name === '花花') {
            personality = ['粘人', '安静', '害羞', '聪明', '贪吃'];
        } else if (config.name === '灰灰') {
            personality = ['活泼', '好奇', '机敏', '好动', '聪明'];
        } else {
            personality = ['温顺', '沉稳', '友好', '贪吃', '有责任心'];
        }
        
        // 生成头像URL
        const avatar = `https://picsum.photos/id/${config.avatarId}/200/200`;
        
        // 添加个性描述
        let description;
        if (config.name === '花花') {
            description = '粘人的英短蓝白，喜欢在阳光下睡觉，对陌生人有点害羞，但熟悉后很活泼。特别喜欢吃罐头，听到开罐头的声音就会立刻跑过来。';
        } else if (config.name === '灰灰') {
            description = '精力充沛的美短虎斑，喜欢玩逗猫棒，好奇心强，喜欢探索新环境。特别喜欢跳到高处观察周围，是个小探险家。';
        } else {
            description = '温顺的大橘猫，特别爱吃，喜欢被抚摸，性格沉稳，是家里的"老大哥"。经常充当其他猫咪的守护者，很有责任感。';
        }
        
        // 计算宠物的年龄（月）
        const birthDate = new Date(birthday);
        const currentDate = new Date();
        const monthsOld = (currentDate.getFullYear() - birthDate.getFullYear()) * 12 + 
                         (currentDate.getMonth() - birthDate.getMonth());
        
        // 为每只猫生成丰富的成长记录（10-15条）
        const growthRecordsCount = Math.floor(Math.random() * 6) + 10;
        const growthRecords = [];
        
        // 确保至少有3条驱虫记录
        let dewormingCount = 0;
        const dewormingTitles = ['体内驱虫', '体外驱虫', '体内外同驱'];
        
        for (let i = 0; i < growthRecordsCount; i++) {
            let record;
            
            // 如果驱虫记录不够，优先生成驱虫记录
            if (dewormingCount < 3 && Math.random() < 0.5) {
                const title = dewormingTitles[Math.floor(Math.random() * dewormingTitles.length)];
                
                // 根据宠物年龄生成合理的日期
                const randomDays = Math.floor(Math.random() * (monthsOld * 30));
                const recordDate = new Date(birthDate);
                recordDate.setDate(recordDate.getDate() + randomDays);
                const date = this.formatDate(recordDate);
                
                const medicines = ['大宠爱', '福来恩', '拜耳', '海乐妙', '博来恩'];
                const medicine = this.randomSelect(medicines, 1)[0];
                
                // 计算体重
                let weight = config.baseWeight + (Math.random() * 1 - 0.5);
                weight = Math.round(weight * 10) / 10;
                
                let content;
                if (title === '体内驱虫') {
                    content = `今天给${config.name}使用了${medicine}进行体内驱虫，希望能有效驱除肠道寄生虫。`;
                } else if (title === '体外驱虫') {
                    content = `今天给${config.name}使用了${medicine}进行体外驱虫，预防跳蚤和虱子。`;
                } else {
                    content = `今天给${config.name}使用了${medicine}进行体内外同驱，一次解决所有寄生虫问题。`;
                }
                
                record = {
                    id: 'record-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
                    date: date,
                    title: title,
                    content: content,
                    weight: weight
                };
                
                dewormingCount++;
            } else {
                record = this.generateGrowthRecord(config.name, monthsOld, config.baseWeight);
            }
            
            growthRecords.push(record);
        }
        
        // 按日期排序
        growthRecords.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        // 生成大量照片（15-25张），使用过去2年的日期
        const photosCount = Math.floor(Math.random() * 11) + 15;
        const photos = [];
        
        // 猫相关的照片ID
        const catPhotoIds = [40, 1074, 1084, 200, 237, 491, 577, 614, 659, 704, 777, 823, 969];
        
        // 照片类型
        const photoTypes = ['日常', '睡觉', '玩耍', '吃饭', '晒太阳', '可爱表情', '与主人互动', '特殊时刻'];
        
        for (let i = 0; i < photosCount; i++) {
            const photoIdIndex = Math.floor(Math.random() * catPhotoIds.length);
            const photoId = catPhotoIds[photoIdIndex];
            const typeIndex = Math.floor(Math.random() * photoTypes.length);
            const type = photoTypes[typeIndex];
            const likes = Math.floor(Math.random() * 50); // 0-50个点赞
            
            // 根据宠物年龄生成合理的日期
            const randomDays = Math.floor(Math.random() * (monthsOld * 30));
            const recordDate = new Date(birthDate);
            recordDate.setDate(recordDate.getDate() + randomDays);
            const date = this.formatDate(recordDate);
            
            photos.push({
                id: `photo-${config.id}-${i}`,
                url: `https://picsum.photos/id/${photoId}/500/400`,
                thumbnail: `https://picsum.photos/id/${photoId}/200/200`,
                type: type,
                date: date,
                description: `可爱的${config.name}${type === '日常' ? '的日常照片' : type}`,
                likes: likes
            });
        }
        
        // 按日期排序
        photos.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        // 生成丰富的日常日记（10-15篇），使用过去2年的日期
        const diaryCount = Math.floor(Math.random() * 6) + 10;
        const diary = [];
        
        for (let i = 0; i < diaryCount; i++) {
            const diaryEntry = this.generateDiary(config.id, i + 1, config.name);
            diary.push(diaryEntry);
        }
        
        // 按日期排序
        diary.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        return {
            id: config.id,
            name: config.name,
            type: type,
            breed: config.breed,
            gender: config.gender,
            birthday: birthday,
            color: config.color,
            weight: config.baseWeight,
            personality: personality,
            avatar: avatar,
            description: description,
            growthRecords: growthRecords,
            photos: photos,
            diary: diary
        };
    }

    /**
     * 生成猫的名字
     * @param {string} type - 宠物类型
     * @param {string} breed - 宠物品种
     * @returns {string} 宠物名字
     */
    generatePetName(type, breed) {
        const catNames = ['小白', '奶糖', '奶茶', '奥利奥', '芒果', '布丁', '奶糕', '芝士', '橙子', '汤圆', '棉花糖', '奶黄包', '小橘', '黑豆', '灰灰', '花花'];
        return this.randomSelect(catNames, 1)[0];
    }

    /**
     * 生成指定数量的宠物数据
     * @param {number} count - 宠物数量
     * @returns {Array} 宠物数组
     */
    generatePets(count) {
        const pets = [];
        for (let i = 0; i < count; i++) {
            pets.push(this.generatePet(i));
        }
        return pets;
    }

    /**
     * 生成并填充3只猫的丰富数据到localStorage
     */
    fillCatData() {
        const pets = this.generatePets(3); // 固定生成3只猫：花花、灰灰、橘橘
        try {
            localStorage.setItem('pets', JSON.stringify(pets));
            console.log('成功生成3只猫的丰富数据并保存到localStorage');
            return true;
        } catch (error) {
            console.error('保存宠物数据失败:', error);
            return false;
        }
    }
}

// 提供一个全局方法，方便直接调用
if (typeof window !== 'undefined') {
    window.fillCatData = function() {
        const generator = new PetDataGenerator();
        return generator.fillCatData();
    };
}