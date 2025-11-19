function changeColor() {
    const colors = ["red", "blue", "green", "pink", "yellow", "purple"];
    const random = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[random];
}
