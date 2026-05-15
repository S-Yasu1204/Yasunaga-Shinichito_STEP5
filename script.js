for(let i=1;i<=5;i++){
    console.log("ループ回数："+i);
}

const inputField = document.getElementById('user-input');
const displayBtn = document.getElementById('display-btn');
const tableBody = document.getElementById('table-body');
const changeColorBtn = document.getElementById('change-color-btn');
const countDisplay = document.getElementById('count-display');
const displayGroup = document.querySelector('.display-group');

const color = ["lightblue","lightgreen","lightcoral"];
let count = 0;
let colorIndex = 0;

changeColorBtn.addEventListener('click',() => {
    document.body.style.backgroundColor = color[colorIndex];
    colorIndex++;
    if(colorIndex === 3){
        colorIndex = 0;
    }
});

displayBtn.addEventListener('click',() =>{
    const text = inputField.value;
    if(text === ""){
        alert("入力値が空です。");
    }else{
        const newRow = document.createElement('tr');
        const nameCell = document.createElement('td');
        const buttonRow = document.createElement('td');
        const buttonCell = document.createElement('button');
        displayGroup.classList.toggle('highlight');
        buttonCell.addEventListener('click',() =>{
            newRow.remove();
            count--;
            countDisplay.textContent = count;
            if(count < 3){
                displayBtn.classList.remove('hidden');
            }
        })
        nameCell.textContent = text;
        buttonCell.textContent = "削除";
        newRow.appendChild(nameCell);
        buttonRow.appendChild(buttonCell);
        newRow.appendChild(buttonRow);
        tableBody.appendChild(newRow);
        
        count++;
        countDisplay.textContent = count;
        if(count === 3){
            displayBtn.classList.add('hidden');
        }else if(count < 3){
            displayBtn.classList.remove('hidden');
        }}
})