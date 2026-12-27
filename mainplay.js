console.log("DOM is loaded");

document.addEventListener('DOMContentLoaded', function() {
    const mainElement = document.querySelector('main');
    const giftBoxElement = document.querySelector('.gift-box');
    const buttonElement = document.querySelector('button');
    const bouquetElement = document.querySelector('.flower-bouquet');

    function createFlower(leftPercent, topPercent, scale, rotateDeg) {
        const flower = document.createElement('div');
        flower.classList.add('flower');
        flower.style.left = leftPercent + '%';
        flower.style.top = topPercent + '%';
        flower.style.setProperty('--flower-scale', scale);
        flower.style.setProperty('--flower-rotate', rotateDeg + 'deg');

        for (let i = 0; i < 5; i++) {
            const petal = document.createElement('div');
            petal.classList.add('petal');
            flower.appendChild(petal);
        }

        const center = document.createElement('div');
        center.classList.add('flower-center');
        flower.appendChild(center);

        return flower;
    }

    const bouquetLayout = [
        { left: 50, top: 38, scale: 0.95, rotate: 0 },
        { left: 26, top: 55, scale: 0.78, rotate: -18 },
        { left: 74, top: 55, scale: 0.78, rotate: 18 },
        { left: 37, top: 26, scale: 0.65, rotate: -32 },
        { left: 63, top: 26, scale: 0.65, rotate: 32 }
    ];

    bouquetLayout.forEach(function(item) {
        const flower = createFlower(item.left, item.top, item.scale, item.rotate);
        bouquetElement.appendChild(flower);
    });

    buttonElement.addEventListener('click', function() {
        mainElement.classList.add('opened');
        giftBoxElement.classList.add('opened');
        buttonElement.textContent = 'Happy New Year ✨';
        buttonElement.disabled = true;
    });
});
