function update(previewPic) {
    console.log("Update function triggered");

    // Kiểm tra thông tin ảnh
    console.log("Alt:", previewPic.alt);
    console.log("Source:", previewPic.src);

    // Thay đổi văn bản của phần tử có id="image"
    document.getElementById("image").innerHTML = previewPic.alt;

    // Thay đổi hình nền
    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function undo() {
    console.log("Undo function triggered");

    // Trả lại hình nền ban đầu
    document.getElementById("image").style.backgroundImage =
        "url('')";

    // Trả lại văn bản ban đầu
    document.getElementById("image").innerHTML =
        "Hover over an image below to display here.";
}