
document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    let isMenuOpen = false;
    let menuHeight = 0;

    // 初始化 nav-menu 為高度 0，避免 display:none 造成動畫無效
    navMenu.style.overflow = 'hidden';
    navMenu.style.height = '0px';
    navMenu.style.display = 'block'; // 讓它能被測量

    toggleBtn.addEventListener("click", function () {
        if (!isMenuOpen) {
            // 展開：先測量 scrollHeight
            menuHeight = navMenu.scrollHeight;
            navMenu.style.transition = "height 0.5s ease-in-out";
            navMenu.style.height = menuHeight + "px";
            isMenuOpen = true;
        } else {
            // 收合
            navMenu.style.transition = "height 0.5s ease-in-out";
            navMenu.style.height = "0px";
            isMenuOpen = false;
        }
    });

    // 當動畫結束，如果是收合狀態，可以選擇隱藏 display（可選）
    navMenu.addEventListener("transitionend", function () {
        if (!isMenuOpen) {
            navMenu.style.display = "none";
        }
    });

    // 點擊開啟時要確保 display 被重設
    toggleBtn.addEventListener("click", function () {
        if (!isMenuOpen) {
            navMenu.style.display = "block";
        }
    });
});

