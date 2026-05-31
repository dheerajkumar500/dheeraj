const images = [
"pic1.jpg",
"pic2.jpg",
"pic3.jpg",
"pic4.jpg",
"pic5.jpg",
"pic6.jpg",
"pic7.jpg",
"pic8.jpg",
"pic9.jpg",
"pic10.jpg",
"pic11.jpg",
"pic12.jpg",
"pic13.jpg"
];

let index = 0;
const slide = document.getElementById("slide");

setInterval(() => {
    index++;
    if(index >= images.length){
        index = 0;
    }
    slide.src = images[index];
}, 5000); // 5000 ms = 5 seconds
