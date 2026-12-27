console.log("DOM is loaded");
document.addEventListener('DOMContentLoaded', function() {
    const mainElement = document.querySelector('main');
    const giftBoxElement = document.querySelector('.gift-box');
    const h1Element = document.querySelector('h1');
    const pElement = document.querySelector('p');
    const buttonElement = document.querySelector('button');
    buttonElement.addEventListener('click', function() {
        giftBoxElement.classList.add('opened');
    });
});
