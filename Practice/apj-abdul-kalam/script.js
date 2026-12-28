const body = document.querySelector('body');
// const welcomeScreen = document.querySelector('#welcome-screen');
const mainContainer = document.querySelector('.main-container');
const progressBar = document.querySelector('.progress-bar');
const percentValue = document.querySelector('#percent-value');


// welcomeScreen.addEventListener("animationend", () => {
//     welcomeScreen.remove();
// })


const progBar = function () {
    const currScroll = window.scrollY;
    const visibleScreen = window.innerHeight;
    const totalPageHeight = document.documentElement.scrollHeight;
    const maxScroll = totalPageHeight - visibleScreen;
    const scrollPercent = (currScroll / maxScroll) * 100;

    progressBar.style.width = `${scrollPercent}%`

    if (scrollPercent >= 100) {
        progressBar.style.backgroundColor = "green";
    }
    else {
        progressBar.style.backgroundColor = 'rgb(151, 26, 26)'
    }
    percentValue.textContent = Math.trunc(scrollPercent);
}

window.addEventListener('scroll', progBar);
progBar();