let dropArea = document.getElementById("dropArea");
let fileInput = document.getElementById("fileInput");
let fileList = document.getElementById("fileList");

// Prevent default browser behavior
["dragenter", "dragover", "dragleave", "drop"].forEach(event => {
    dropArea.addEventListener(event, e => e.preventDefault());
});

// Highlight drop area
["dragenter", "dragover"].forEach(event => {
    dropArea.addEventListener(event, () => dropArea.classList.add("active"));
});

// Remove highlight
["dragleave", "drop"].forEach(event => {
    dropArea.addEventListener(event, () => dropArea.classList.remove("active"));
});

// Handle drop
dropArea.addEventListener("drop", e => {
    let files = e.dataTransfer.files;
    showFiles(files);
});

// Handle browse
fileInput.addEventListener("change", () => {
    showFiles(fileInput.files);
});

function showFiles(files) {
    for (let file of files) {
        let li = document.createElement("li");
        li.textContent = `${file.name} (${Math.round(file.size / 1024)} KB)`;
        fileList.appendChild(li);
    }
}