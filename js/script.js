// js/script.js
// 宠物数据 - 在实际应用中，这些数据可能来自服务器
const petsData = {
    cats: [
        {
            id: 1,
            name: "小橘",
            breed: "橘猫",
            age: "2岁",
            description: "一只活泼好动的橘猫，特别喜欢晒太阳。",
            image: "images/cats/orange-cat.jpg"
        },
        {
            id: 2,
            name: "布丁",
            breed: "英国短毛猫",
            age: "1岁",
            description: "性格温顺，喜欢被抚摸下巴。",
            image: "images/cats/british-shorthair.jpg"
        },
        {
            id: 3,
            name: "奶茶",
            breed: "布偶猫",
            age: "3岁",
            description: "优雅的布偶猫，有一双蓝色的眼睛。",
            image: "images/cats/ragdoll.jpg"
        }
    ],
    dogs: [
        {
            id: 1,
            name: "旺财",
            breed: "金毛寻回犬",
            age: "4岁",
            description: "温顺友好的金毛，喜欢玩接球游戏。",
            image: "images/dogs/golden-retriever.jpg"
        },
        {
            id: 2,
            name: "小黑",
            breed: "拉布拉多",
            age: "2岁",
            description: "活泼好动，特别喜欢游泳。",
            image: "images/dogs/labrador.jpg"
        },
        {
            id: 3,
            name: "小白",
            breed: "比熊犬",
            age: "1岁",
            description: "毛茸茸的小可爱，总是充满活力。",
            image: "images/dogs/bichon.jpg"
        }
    ],
    others: [
        {
            id: 1,
            name: "棉花糖",
            breed: "荷兰兔",
            age: "6个月",
            description: "爱吃胡萝卜的小兔子。",
            image: "images/others/rabbit.jpg"
        },
        {
            id: 2,
            name: "小灰",
            breed: "仓鼠",
            age: "3个月",
            description: "喜欢在轮子上跑步的小仓鼠。",
            image: "images/others/hamster.jpg"
        },
        {
            id: 3,
            name: "彩虹",
            breed: "虎皮鹦鹉",
            age: "1岁",
            description: "会模仿声音的聪明小鸟。",
            image: "images/others/parrot.jpg"
        }
    ]
};

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 默认显示热门宠物（猫咪）
    displayPets('cats');
    
    // 为分类卡片添加点击事件
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            displayPets(category);
            
            // 滚动到宠物展示区域
            document.getElementById('pets-display').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // CTA按钮点击事件
    document.querySelector('.cta-button').addEventListener('click', function() {
        document.getElementById('categories').scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 显示宠物卡片
function displayPets(category) {
    const petsGrid = document.getElementById('pets-grid');
    const categoryTitle = document.getElementById('category-title');
    
    // 清空当前显示的宠物
    petsGrid.innerHTML = '';
    
    // 设置分类标题
    let titleText = '';
    switch(category) {
        case 'cats':
            titleText = '可爱的猫咪们';
            break;
        case 'dogs':
            titleText = '忠诚的狗狗们';
            break;
        case 'others':
            titleText = '其他小宠物';
            break;
        default:
            titleText = '热门宠物';
    }
    categoryTitle.textContent = titleText;
    
    // 获取对应分类的宠物数据
    const pets = petsData[category];
    
    // 如果没有宠物数据，显示提示信息
    if (!pets || pets.length === 0) {
        petsGrid.innerHTML = '<p class="no-pets">暂无宠物信息，敬请期待！</p>';
        return;
    }
    
    // 创建并添加宠物卡片
    pets.forEach(pet => {
        const petCard = document.createElement('div');
        petCard.className = 'pet-card';
        
        // 在实际应用中，图片路径需要根据实际情况调整
        // 这里使用占位图片，你可以替换为实际图片
        const imageUrl = pet.image || `https://via.placeholder.com/300x200?text=${pet.name}`;
        
        petCard.innerHTML = `
            <img src="${imageUrl}" alt="${pet.name}" class="pet-image">
            <div class="pet-info">
                <h3>${pet.name}</h3>
                <p><strong>品种:</strong> ${pet.breed}</p>
                <p><strong>年龄:</strong> ${pet.age}</p>
                <p>${pet.description}</p>
            </div>
        `;
        
        petsGrid.appendChild(petCard);
    });
}