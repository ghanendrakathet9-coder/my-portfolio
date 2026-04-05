// Chess Game
 let selectedPiece =null;
const cells = document.getElementsByClassName("cell");
console.log(cells);
for (const cell of cells) {
    cell.onclick = function(){ //anonymous function
        handleClick(cell);
    };
    

}

function handleClick(cell) {
    for (const c of cells) {
        c.style.border = "";
    
    }
    if (selectedPiece != null) {
        cell.replaceChildren(selectedPiece);
        selectedPiece = null;
    }
    else if (cell.children.length > 0) {
        selectedPiece = cell.children[0];
        cell.style.border = "4px solid red";
    }
}

// bubble sort 

// Global variables
// Sorting Visualizer
const count = 50;
const array = new Array(count);
let speed = 100;

const visualizer = document.getElementById("vis-portfolio");
const slider = document.getElementById("speedRange");

const savedSpeed = localStorage.getItem("savedSpeed");
if (savedSpeed !== null) {
    speed = 510 - Number(savedSpeed);
    slider.value = savedSpeed;
} else {
    slider.value = 100;
}


for (let i = 0; i < count; i++) {
    array[i] = Math.random(); // generates numbers between 0 and 1

}


// Create bars
for (let i = 0; i < array.length; i++) {
    const bar = document.createElement("div");
    visualizer.appendChild(bar);
    bar.classList.add("bar");
    bar.style.height = array[i] * 100 + "%"; /* + here is 
        string concatenation because 
        the second item "%" is a string */
}

bubbleSort(array);

// Update bars heights
function updateBars() {
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < bars.length; i++) {
        bars[i].style.height = array[i] * 100 + "%";
    }
}
//called whenever slider moves(oniput event)
function changeSpeed(value){
    speed = 510 - Number(value);
    localStorage.setItem("savedSpeed", speed) // save speed value in browser so it persuits after
}


// Bubble sort algorithm with animation
async function bubbleSort(arr) {
    do {
        var swapped = false;
        for (let i = 1; i < arr.length; i++) {
            if (arr[i - 1] > arr[i]) {
                const aux = arr[i - 1];
                arr[i - 1] = arr[i];
                arr[i] = aux;
                swapped = true;
                updateBars();
                await new Promise(resolve => setTimeout(resolve, speed));
            }
        }
    } while (swapped);

    animateBike(); // start bike animation after sorting is complete
}
// Bike animation function
function animateBike() {
    const bars = document.querySelectorAll("#vis-portfolio .bar");
    const bike = document.getElementById("bike");
    bike.style.display = "block"; // show bike

    let i = 0;

    function move() {
        if (i < bars.length) {
            // Move bike to bar position
            bike.style.left = bars[i].offsetLeft + "px";

            // Move bike slightly above bar
            bike.style.bottom = (bars[i].offsetHeight + 5) + "px";

            i++;
            setTimeout(move, 100); // speed of bike
        }
    }

    move();
}

function resetSort() {
    for (let i = 0; i < array.length; i++) {
        array[i] = Math.random();
    }   
    updateBars();
    const bike = document.getElementById("bike");
    bike.style.display = "none"; // hide bike
    bike.style.left = "0px"; // reset bike position
    bike.style.bottom = "0px"; // reset bike position
    bubbleSort(array); // start sorting again
}

//---Animal Grid---
// ── ANIMAL GRID ──
async function loadAnimals() {
    try {
        const response = await fetch("https://radufromfinland.com/animals/");
        const data = await response.json();

        const grid = document.getElementById("animal-grid");
        grid.innerHTML = "";

        data.forEach(animal => {
            // create cell
            const cell = document.createElement("div");
            cell.classList.add("animal-cell");

            // create canvas
            const size = 80;
            let animalObj;
            if (animal.type === "DOG") {
                animalObj = new Dog(animal.name, animal.age, animal.furr, animal.eyes);
            } else {
                animalObj = new Cat(animal.name, animal.age, animal.furr, animal.eyes);
            }

            const canvas = animalObj.render(size);
            cell.appendChild(canvas);

            // name label
            const label = document.createElement("p");
            label.textContent = animal.name;
            label.classList.add("animal-label");
            cell.appendChild(label);

            // click to play sound
            cell.onclick = function() {
                animalObj.talk();
            };

            grid.appendChild(cell);
        });

    } catch (err) {
        console.error(err);
    }
}

loadAnimals();