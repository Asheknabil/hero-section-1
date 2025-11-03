(function ($) {
    "use strict";

    // wow js
    new WOW().init();

    // counter up
    $("[data-toggle='counter-up']").counterUp({
        delay: 100,
        time: 2000
    })
let cursor1 = document.querySelector('#cursor-1');
let cursor2 = document.querySelector('#cursor-2');

window.onmousemove = (e) =>{
    cursor1.style.top = e.pageY + 'px';
    cursor1.style.left = e.pagex + 'px';
     cursor2.style.top = e.pageY + 'px';
    cursor2.style.left = e.pagex + 'px';
}
