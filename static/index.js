var submit = document.getElementById('submitButton');
submit.onclick = showImage;     //Submit 버튼 클릭시 이미지 보여주기

function showImage() {
    var newImage = document.getElementById('image-show').lastElementChild;
    newImage.style.visibility = "visible";
    
    //document.getElementById('image-upload').style.visibility = 'hidden';

    document.getElementById('submitButton').onclick = showImage;
    document.getElementById('submitButtonCloth').onclick = showImage;   //기존 파일 이름 지우기
}


function loadFile(input) {
    const container = input.closest('form').querySelector('.image-show');
    // Clear previous preview
    container.innerHTML = '';
    
    const newImage = document.createElement("img");
    newImage.src = URL.createObjectURL(input.files[0]);
    newImage.classList.add('preview-image');
    container.appendChild(newImage);
}