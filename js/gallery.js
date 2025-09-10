/**
 * 相册页面简单测试版本
 */

class PhotoGallery {
    constructor() {
        console.log('相册类初始化');
        this.galleryContainer = document.getElementById('galleryContainer');
        this.photos = [];
        this.init();
    }
    
    async init() {
        console.log('初始化相册');
        // 模拟数据
        this.photos = [
            {
                id: 'test-1',
                title: '测试照片 1',
                src: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1vcGFjaXR5PSIwLjUiIHN0cm9rZT0iIzQ5NDk0OSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzQ5NDk0OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VGVzdCAxPC90ZXh0Pjwvc3ZnPg==',
                date: new Date().toISOString(),
                category: 'travel',
                likes: 0,
                userLiked: false,
                tags: ['风景', '旅行']
            },
            {
                id: 'test-2',
                title: '测试照片 2',
                src: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1vcGFjaXR5PSIwLjUiIHN0cm9rZT0iIzQ5NDk0OSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzQ5NDk0OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VGVzdCAyPC90ZXh0Pjwvc3ZnPg==',
                date: new Date().toISOString(),
                category: 'food',
                likes: 0,
                userLiked: false,
                tags: ['美食']
            }
        ];
        
        this.renderPhotos();
    }
    
    renderPhotos() {
        console.log('渲染照片');
        this.galleryContainer.innerHTML = '';
        
        this.photos.forEach(photo => {
            const photoItem = document.createElement('div');
            photoItem.className = 'gallery-item';
            photoItem.innerHTML = `
                <img src="${photo.src}" alt="${photo.title}">
                <h3>${photo.title}</h3>
                <p>分类: ${photo.category}</p>
            `;
            this.galleryContainer.appendChild(photoItem);
        });
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    console.log('页面加载完成，初始化相册');
    const photoGallery = new PhotoGallery();
});