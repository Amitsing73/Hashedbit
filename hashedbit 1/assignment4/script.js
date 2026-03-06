// 1️⃣ Dark Theme Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});


// 2️⃣ Div Creation
const createBtn = document.getElementById("createDiv");

createBtn.addEventListener("click", function () {
    const newDiv = document.createElement("div");
    newDiv.innerText = "New Div Created!";
    newDiv.classList.add("created-div");

    document.body.appendChild(newDiv);
});


// 3️⃣ Hide / Show Paragraph
const toggleBtn = document.getElementById("togglePara");
const para = document.getElementById("myPara");

toggleBtn.addEventListener("click", function () {
    if (para.style.display === "none") {
        para.style.display = "block";
    } else {
        para.style.display = "none";
    }
});


// 4️⃣ Dynamic CSS Change
const cssBtn = document.getElementById("changeStyle");
const box = document.getElementById("box");

cssBtn.addEventListener("click", function () {
    box.style.backgroundColor = "purple";
    box.style.color = "white";
    box.style.padding = "20px";
    box.style.fontSize = "18px";
    box.style.borderRadius = "10px";
});