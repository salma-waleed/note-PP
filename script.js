let createBtn = document.getElementById("create-btn");
let box = document.getElementById("data-box");



let noteList = JSON.parse(localStorage.getItem("notes")) || [];


// display
function display(){
    box.innerHTML = '';
    noteList.forEach((element , index) => {
        box.innerHTML += `
            <div class="text">
                <span>${element.date}</span>
                <p contenteditable="true" class="editable" data-index= ${index}> ${element.txt}</p>
                <i class="fa-solid fa-trash delete deleted" data-index= ${index}></i>
            </div>
        `
    });


    // updating txt in the local storage
    let txts = document.querySelectorAll(".editable")
    txts.forEach(txt => {
        txt.addEventListener("input" , e => {
            let i = e.target.dataset.index;
            noteList[i].txt = e.target.innerText;
            localStorage.setItem("notes" , JSON.stringify(noteList));
        });
    });


    // delete
    let dels = document.querySelectorAll(".deleted")
    dels.forEach(del => {
        del.addEventListener("click" , e => {
            let i = e.target.dataset.index;
            noteList.splice(i , 1)
            localStorage.setItem("notes" , JSON.stringify(noteList));
            display();
        });
    });


}
display();


// create
createBtn.addEventListener("click" , () => {
    let date = new Date();
    let now = date.getDate() + '/' + (date.getMonth()+1) + '/' + date.getFullYear() + ' ' +
            date.getHours() + ':' + date.getMinutes(); ;

    let newNote = {
        date : now,
        txt : '',
        remove: false
    };

    noteList.unshift(newNote);
    localStorage.setItem("notes" , JSON.stringify(noteList));

    display();


    let firstEditable = document.querySelector(".editable");
    firstEditable.focus();
})






// localStorage.removeItem("notes");


