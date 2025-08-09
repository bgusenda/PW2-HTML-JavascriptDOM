/* ELEMENTS */
const elementSplashScreen = document.getElementById('splash-screen');
const elementRightBlock = document.getElementById('right-items-card');
const elementLeftBlock = document.getElementById('left-items-card');
const elementAddElementForm = document.getElementById('add-element-form');

const elementBtnToRight = document.getElementById('move-right-btn');
const elementBtnToLeft = document.getElementById('move-left-btn');
const elementBtnReset = document.getElementById('reset-btn');
const elementBtnClear = document.getElementById('clear-btn');
const elementBtnExclude = document.getElementById('exclude-btn');
const elementBtnAdd = document.getElementById('add-btn');
const elementBtnAddNewElement = document.getElementById('add-element-btn');
const elementBtnSelectAll = document.getElementById('select-all-btn');
const elementBtnSelectAllFromRight = document.getElementById('select-all-right-btn');
const elementBtnSelectAllFromLeft = document.getElementById('select-all-left-btn');

// ... (spread) make an array with the elements gotten
const arrayItemsInsideBlocks = [...document.querySelectorAll('.item-inside-card')];
const arraySelectionButtons = [...document.querySelectorAll('.card-title-btn')];



/* EVENTS LISTENERS */
// Selection Function for the items
arrayItemsInsideBlocks.map((item) => { // .map works as forEach()
    // add an event to happen when one of the items inside the card is clicked
    item.addEventListener('click', (event) => {
        const selectedItem = event.target; // element of the event target (the item selected)
        selectedItem.classList.toggle('selected'); // add/remove the class 'selected' to/from the item
    });
});

// Select All From Both Blocks
elementBtnSelectAll.addEventListener('click', () => {
    arrayItemsInsideBlocks.forEach(item => {
        item.classList.add('selected');
    });
    arraySelectionButtons.forEach(item => {
        item.classList.add('select-btn-on');
    });
    clearSelectionBtns(false);
});
// Select All From A Block
elementBtnSelectAllFromLeft.addEventListener('click', () => selectFromABlock(elementLeftBlock, elementBtnSelectAllFromLeft));
elementBtnSelectAllFromRight.addEventListener('click', () => selectFromABlock(elementRightBlock, elementBtnSelectAllFromRight));

// Move Selected Items
elementBtnToRight.addEventListener('click', () => functionMoveItems(elementRightBlock)); // () is a function without parameters
elementBtnToLeft.addEventListener('click', () => functionMoveItems(elementLeftBlock));

// Clear Selection
elementBtnClear.addEventListener('click', () => {
    const arraySelectedItems = [...document.querySelectorAll('.selected')];
    arraySelectedItems.map((item) => { item.classList.toggle('selected'); });
    clearSelectionBtns(true);
});

// Exclude Selected Elements
elementBtnExclude.addEventListener('click', () => {
    const arraySelectedItems = [...document.querySelectorAll('.selected')];
    arraySelectedItems.map((item) => {
        item.style.opacity = '0';
        setTimeout(() => {
            item.remove();
        }, 600);
    });
    clearSelectionBtns(true)
});

// Reset Items
elementBtnReset.addEventListener('click', () => {
    elementSplashScreen.style.height = '100%';

    setTimeout(() => {
        elementSplashScreen.style.height = '0';
        clearSelectionBtns(true)
    }, 600);

    setTimeout(() => {
        const defaultItems = ['home', 'clientes', 'fornecedores', 'contato'];

        const allItems = [...document.querySelectorAll('.item-inside-card')];
        allItems.forEach(item => {
            item.remove()
            arrayItemsInsideBlocks.pop();
        });

        defaultItems.forEach(text => {
            createItem(text, true, 0);
        });
    }, 300);
});

// Open Add Item Menu
elementBtnAdd.addEventListener('click', () => {
    elementAddElementForm.classList.toggle('no-opacity');
    const arraySelectedItems = [...document.querySelectorAll('.selected')];
    arraySelectedItems.map((item) => { item.classList.toggle('selected'); });
    clearSelectionBtns(true);
});
// Add new Items
elementBtnAddNewElement.addEventListener('click', () => {
    elementAddElementForm.classList.add('no-opacity');

    const text = document.getElementById('input-add-element').value;
    const blockToAdd = document.getElementById('select-block').value; // html select element
    const quantity = document.getElementById('input-quantity').value;

    let bool = true;
    if (blockToAdd == 'elementLeftBlock') { bool = true }
    else { bool = false }

    for (let i = 0; i < quantity; i++) {
        createItem(text, bool, i);
    }

    const arraySelectedItems = [...document.querySelectorAll('.selected')];
    arraySelectedItems.map((item) => { item.classList.toggle('selected'); });
    clearSelectionBtns(true);
});



/* FUNCTIONS */
function functionMoveItems(elementToMoveIn) {
    const arraySelectedItems = [...document.querySelectorAll('.selected')];

    arraySelectedItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.height = '0';
        }, index * 300);
    });

    setTimeout(() => {
        arraySelectedItems.map((item) => { elementToMoveIn.appendChild(item); });

        arraySelectedItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.height = '18%';

                setTimeout(() => { item.classList.remove('selected'); }, 100);
                setTimeout(clearSelectionBtns(true), 100)
            }, index * 300);
        });
    }, arraySelectedItems.length * 400)
};

function selectFromABlock(block, btn) {
    const arrayItemsInsideBlock = [...block.querySelectorAll('.item-inside-card')];
    const arraySelectedItems = [...document.querySelectorAll('.selected')];
    arraySelectedItems.map((item) => { item.classList.toggle('selected'); });

    arrayItemsInsideBlock.forEach(item => {
        item.classList.toggle('selected');
    });

    btn.classList.toggle('select-btn-on');

    clearSelectionBtns(false);
}

function clearSelectionBtns(bool) {
    if (bool == true) {
        arraySelectionButtons.forEach(item => {
            item.classList.remove('select-btn-on');
        });
    }
    arraySelectionButtons.map((item) => {
        if (item.classList.contains('select-btn-on')) {
            item.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free 6.5.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zM337 209L209 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L303 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>';
        } else {
            item.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free 6.5.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path d="M64 80c-8.8 0-16 7.2-16 16V416c0 8.8 7.2 16 16 16H384c8.8 0 16-7.2 16-16V96c0-8.8-7.2-16-16-16H64zM0 96C0 60.7 28.7 32 64 32H384c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V96zM337 209L209 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L303 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>';
        }
    });
}

function createItem(text, inBlock, index) {
    const newItem = document.createElement('button');
    newItem.classList.add('item-inside-card');
    newItem.innerHTML = text;
    newItem.id = arrayItemsInsideBlocks.length + 1;
    newItem.style.height = '0';
    arrayItemsInsideBlocks.push(newItem);

    newItem.addEventListener('click', () => { newItem.classList.toggle('selected'); });

    setTimeout(() => {
        if (inBlock == true) { elementLeftBlock.appendChild(newItem); }
        else { elementRightBlock.appendChild(newItem); }

        setTimeout(() => { newItem.style.height = '18%'; }, 200);
    }, 300 * index)
}