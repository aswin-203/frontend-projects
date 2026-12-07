document.addEventListener("DOMContentLoaded",()=>{
    const submitBtn = document.getElementById("submit-btn");
    const expenseName = document.getElementById("expense-name");
    const expensePrice = document.getElementById("expense-price");


    const expenseList = document.getElementById("expenseList");
    const highExpense = document.getElementById("high-expense");

    let expenses = [];


    submitBtn.addEventListener("click",(e)=>{
        e.preventDefault();
        let name = expenseName.value.trim();
        let price = expensePrice.value.trim();

        let newExpense = {
            id:Date.now(),
            name: name,
            price: price
        }
        expenses.push(newExpense)
        renderExpense(expenses)
        highExpenses(expenses)
    })


    function renderExpense(expenses){
        
        let str = ''
        for (const expense of expenses) {
           str += ` <li data-id="${expense.id}" > ${expense.name}  -  price : ${expense.price} </li>`
        }
        expenseList.innerHTML = str;
       
            
        
    }


    // Find highest expense
    function highExpenses(expenses) {

        if (expenses.length === 0) {
            highExpense.innerHTML = "";
            return;
        }

        let highest = expenses[0];

        for (const expense of expenses) {

            if (expense.price > highest.price) {
                highest = expense;
            }
        }

        highExpense.innerHTML = `
            <p>
                Expense name: ${highest.name}
                <br>
                Expense price: ${highest.price}
            </p>
        `;
    }
})