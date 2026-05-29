let addBtn = document.getElementById("addBtn");
let itemInput = document.getElementById("item");
let list = document.getElementById("list");
let search = document.getElementById("search");

addBtn.onclick = function () {

    let li = document.createElement("li");

    li.innerText = itemInput.value;

    list.appendChild(li);

    itemInput.value = "";
};

search.onkeyup = function () {

    let text = search.value.toLowerCase();

    let items = list.getElementsByTagName("li");

    for (let i = 0; i < items.length; i++) {

        let itemText = items[i].innerText.toLowerCase();

        if (itemText.includes(text)) {
            items[i].style.display = "block";
        } else {
            items[i].style.display = "none";
        }
    }
};