
const grid = document.getElementById("grid");
let openedCells = []
    let seconds = 0

const images = [
    'images/abacha.jpg',
    'images/akara.jpg',
    'images/amala.jpg',
    'images/asun.jpg',
    'images/beans.jpg',
    'images/breadEgg.jpg',
    'images/chinchin.jpg',
    'images/custard.jpg',
    'images/eba.jpg',
    'images/eggroll.jpg',
    'images/fish.jpg',
    'images/friedRice.jpg',
    'images/fruitSalad.jpg',
    'images/garri.jpg',
    'images/indomie.jpg',
    'images/jollof.jpg',
    'images/meatpie.jpg',
    'images/ponmo.jpg',
    'images/poundedYam.jpg',
    'images/puffPuff.jpg',
    'images/rice.jpg',
    'images/salad.jpg',
    'images/sausage.jpg',
    'images/spag.jpg',
    'images/yam.jpg'
]
let wordPairs = [...images, ...images]
wordPairs = wordPairs.sort(() => Math.random() - 0.5)
const cells = []
for (i = 0; i < 50; i++) {
    const cell = document.createElement('div')
    const word = wordPairs[i]
    cell.classList.add("cell")
    const img = document.createElement('img');
    img.src = word;
    img.alt = 'word image';
    img.classList.add('cell-image');
    cell.appendChild(img);
    grid.appendChild(cell)
    cells.push(cell)
    // const compChoice = Math.floor(Math.random() * 49);
    // const wordIndex = Math.floor(compChoice / 2);
    //cell.innerHTML = images[wordIndex]
    //cell.innerHTML = word


    cell.onclick = () => {
        if (openedCells.includes(cell) || cell.style.visibility === 'hidden') return;
        cell.classList.add('revealed');
        // cell.style.backgroundColor = 'white'
        //img.style.display = 'block' 
        openedCells.push(cell)

        if (openedCells.length === 2) {
            const [first, second] = openedCells

            grid.style.pointerEvents = 'none';
            if (first.querySelector('img').src === second.querySelector('img').src) {
                setTimeout(() => {
                    first.style.visibility = 'hidden'
                    second.style.visibility = 'hidden'

                    const allHidden = cells.every(cell => (cell.style.visibility === 'hidden'))
                    if (allHidden) {
                        document.querySelector('.congrats').style.display = 'flex'
                        clearInterval(intervalID)
                        console.log("Finished")
                        if (seconds >= 300 && seconds < 600) {
                        document.querySelector('.message').innerHTML = `Bro, you slow asf 😂. You spent ${seconds} seconds`
                        }
                        else if (seconds < 300 && seconds >= 120) {
                            
                        document.querySelector('.message').innerHTML = `Okay, you tried. You spent ${seconds} seconds`
                        }
                        else if (seconds >= 600) {
                            
                        document.querySelector('.message').innerHTML = `Nahh bro, get your mega slow ahh outta here 😭. You spent ${seconds} seconds! `
                        }
                        else if (seconds < 120 ) {
                            
                        document.querySelector('.message').innerHTML = `Wow, you just blazed through this!. You spent ${seconds} seconds!`
                        }
                    }
                    resetOpened()
                }, 500)
            } else {
                setTimeout(() => {
                    first.classList.remove('revealed');
                    second.classList.remove('revealed');
                    resetOpened()
                }, 800)
            }
        }
    }


}
function resetOpened() {
    openedCells = [];
    grid.style.pointerEvents = 'auto';
}

document.querySelector('.restart').onclick = () => {
    location.reload()
    timer()
    document.querySelector('.start').style.display = 'none'
    document.querySelector('.container').style.display = 'grid'
}
let intervalID
function timer() {
  intervalID = setInterval(() => {
        seconds++
        document.querySelector('.time').innerHTML = `Time spent: ${seconds}s`
    }, 1000)
}

document.querySelector('.start').onclick = () => {
    timer()
    document.querySelector('.start').style.display = 'none'
    document.querySelector('.restart').style.display = 'block'
    document.querySelector('.container').style.display = 'grid'
    //document.querySelector('.start').style.display = 'none'
}

window.onload = () => {
    document.querySelector('.start').style.display = 'block'
    document.querySelector('.restart').style.display = 'none'
}



