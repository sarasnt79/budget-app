const income_input = document.getElementById('incomeInput');
const total_amount = document.getElementById('totalAmount');
const spent_amount = document.getElementById('spentAmount');
const remaining_amount = document.getElementById('remainingAmount');

const wallet = document.getElementById('wallet');


const expense_title = document.getElementById('expenseTitle');
const expense_input = document.getElementById('expenseInput');
let expense_items = [];




const editId = document.getElementById('editId');
const editName = document.getElementById('editName');
const editPrice = document.getElementById('editPrice');
const editDialog = document.getElementById('editDialog');
const editDialogOverlay = document.getElementById('editDialogOverlay');
const editForm = document.getElementById('editForm');

const deleteDialog = document.getElementById('deleteDialog');
const deleteDialogOverlay = document.getElementById('deleteDialogOverlay');


function addIncome() {
    wallet.innerHTML = Number(income_input.value) + Number(wallet.innerText);
    total_amount.innerHTML = Number(income_input.value) + Number(total_amount.innerText);
    remaining_amount.innerHTML = wallet.innerText;
    income_input.value = 0;
}

function addExpense() {
    if (Number(expense_input.value) <= Number(wallet.innerText)) {
        expense_items.push({ title: expense_title.value, price: Number(expense_input.value), id: expense_items.length + 1 });
        expense_title.value = '';
        expense_input.value = 0;
        // calculateAmounts(Number(expense_input.value))
        renderList();
    }
    else {
        alert('نمیتوان اضافه کرد مقدار ورودی از کیف پول بیشتر است ')
    }
}

function calculateAmounts(items) {
    return Number(items.reduce((sum, item) => sum + item.price, 0))
}

function renderList() {
    const expenses_list = document.getElementById('expensesList');
    expenses_list.innerHTML = '';
    for (let i = 0; i < expense_items.length; i++) {
        const div = document.createElement('div');
        div.className = 'w-full flex flex-row items-center justify-between p-4 px-[3rem]';
        div.innerHTML = `
            <div class="flex flex-row items-center justify-start">
                <span class="w-[2rem] h-[2rem] rounded-full bg-[#df689bc0] text-white text-center me-3">${i + 1}</span>
                <span>${expense_items[i].title}</span>
            </div>
            <div class="flex flex-row items-center justify-center gap-4">
                <span>${expense_items[i].price}</span>
                <span>تومان</span>
            </div>
            <div class="flex flex-row items-center justify-end gap-4">
                <i class="pi pi-pencil text-[#df689bc0] cursor-pointer" onclick="showEditDialog(${expense_items[i].id})"></i>
                <i class="pi pi-trash text-[#df689bc0] cursor-pointer" onclick="showDeleteDialog(${expense_items[i].id})"></i>
            </div>
        `;
        expenses_list.appendChild(div);
        const hr = document.createElement('hr');
        hr.className = 'border-dashed border-[#efd6e171] border-2 px-[1rem] w-[95%] mx-auto';
        expenses_list.appendChild(hr);
    }

    wallet.innerHTML = Number(total_amount.innerText) - calculateAmounts(expense_items);
    remaining_amount.innerHTML = wallet.innerText;
    spent_amount.innerHTML = calculateAmounts(expense_items);

}
function showEditDialog(id) {
    const item = expense_items.find(item => item.id === id);
    if (item) {
        editId.value = item.id;
        editName.value = item.title;
        editPrice.value = item.price;
        editDialog.classList.add('active');
        editDialogOverlay.classList.add('active');
    }
}

function showDeleteDialog(id) {
    const item = expense_items.find(item => item.id === id);
    if (item) {
        editId.value = item.id;
        deleteDialog.classList.add('active');
        deleteDialogOverlay.classList.add('active');
    }
}


function closeDialog() {
    editDialog.classList.remove('active');
    editDialogOverlay.classList.remove('active');
    deleteDialog.classList.remove('active');
    deleteDialogOverlay.classList.remove('active');
}

editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = Number(editId.value);
    const updatedItem = {
        id: id,
        title: editName.value,
        price: Number(editPrice.value)
    };
    const new_items = expense_items.map(item => item.id === id ? updatedItem : item)

    if (calculateAmounts(new_items) <= Number(total_amount.innerText)) {
        expense_items = new_items;
        closeDialog();
        renderList();
    }
    else {
        alert('مقدار را نمیتوان ویرایش کرد  لطفا کیف پول را افزایش دهید.')
    }
});

function deleteItem() {
    const new_items = expense_items.filter(item => item.id !== Number(editId.value));
    expense_items = new_items;
    closeDialog();
    renderList();
}
