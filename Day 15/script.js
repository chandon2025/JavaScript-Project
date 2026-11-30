// Initialize state from localStorage or default sample data
let accounts = JSON.parse(localStorage.getItem('bank_accounts')) || [
    { accNumber: 'ACC-1001', name: 'Alice Johnson', type: 'Savings', balance: 2500.00 },
    { accNumber: 'ACC-1002', name: 'Bob Smith', type: 'Checking', balance: 1450.50 }
];

let transactions = JSON.parse(localStorage.getItem('bank_transactions')) || [
    { date: new Date().toLocaleString(), type: 'Deposit', details: 'Initial deposit to ACC-1001', amount: 2500.00 },
    { date: new Date().toLocaleString(), type: 'Deposit', details: 'Initial deposit to ACC-1002', amount: 1450.50 }
];

// DOM Elements
const createForm = document.getElementById('create-account-form');
const txForm = document.getElementById('transaction-form');
const txTypeSelect = document.getElementById('tx-type');
const sourceAccSelect = document.getElementById('source-account');
const targetAccGroup = document.getElementById('target-account-group');
const targetAccSelect = document.getElementById('target-account');
const accountsTableBody = document.getElementById('accounts-table-body');
const transactionsTableBody = document.getElementById('transactions-table-body');
const searchInput = document.getElementById('search-input');
const messageBox = document.getElementById('message-box');

// Save data to localStorage
function saveData() {
    localStorage.setItem('bank_accounts', JSON.stringify(accounts));
    localStorage.setItem('bank_transactions', JSON.stringify(transactions));
}

// Generate unique account number
function generateAccountNumber() {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const accNum = `ACC-${randomNum}`;
    return accounts.some(acc => acc.accNumber === accNum) ? generateAccountNumber() : accNum;
}

// Display feedback message
function showMessage(text, isError = false) {
    messageBox.textContent = text;
    messageBox.className = isError ? 'message msg-error' : 'message msg-success';
    setTimeout(() => { messageBox.textContent = ''; }, 4000);
}

// Format currency
function formatCurrency(amount) {
    return '$' + Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Update Dashboard Stats
function updateStats() {
    document.getElementById('total-accounts').textContent = accounts.length;
    const totalReserves = accounts.reduce((sum, acc) => sum + acc.balance, 0);
    document.getElementById('total-balance').textContent = formatCurrency(totalReserves);
    document.getElementById('total-transactions').textContent = transactions.length;
}

// Populate Account Dropdowns
function updateDropdowns() {
    sourceAccSelect.innerHTML = '';
    targetAccSelect.innerHTML = '';

    if (accounts.length === 0) {
        sourceAccSelect.innerHTML = '<option value="">No accounts available</option>';
        return;
    }

    accounts.forEach(acc => {
        const optionText = `${acc.accNumber} - ${acc.name} (${formatCurrency(acc.balance)})`;
        sourceAccSelect.add(new Option(optionText, acc.accNumber));
        targetAccSelect.add(new Option(optionText, acc.accNumber));
    });
}

// Render Accounts Table
function renderAccounts(filter = '') {
    accountsTableBody.innerHTML = '';
    const filtered = accounts.filter(acc =>
        acc.name.toLowerCase().includes(filter.toLowerCase()) ||
        acc.accNumber.toLowerCase().includes(filter.toLowerCase())
    );

    if (filtered.length === 0) {
        accountsTableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No matching accounts found.</td></tr>';
        return;
    }

    filtered.forEach(acc => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${acc.accNumber}</strong></td>
            <td>${acc.name}</td>
            <td>${acc.type}</td>
            <td><strong>${formatCurrency(acc.balance)}</strong></td>
            <td>
                <button class="btn-delete" onclick="deleteAccount('${acc.accNumber}')">Close Account</button>
            </td>
        `;
        accountsTableBody.appendChild(row);
    });
}

// Render Transaction History
function renderTransactions() {
    transactionsTableBody.innerHTML = '';
    transactions.slice().reverse().forEach(tx => {
        const badgeClass = `badge-${tx.type.toLowerCase()}`;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${tx.date}</td>
            <td><span class="badge ${badgeClass}">${tx.type}</span></td>
            <td>${tx.details}</td>
            <td><strong>${formatCurrency(tx.amount)}</strong></td>
        `;
        transactionsTableBody.appendChild(row);
    });
}

// Refresh Entire UI
function refreshUI() {
    saveData();
    updateStats();
    updateDropdowns();
    renderAccounts(searchInput.value);
    renderTransactions();
}

// Event: Create New Account
createForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('holder-name').value.trim();
    const type = document.getElementById('account-type').value;
    const deposit = parseFloat(document.getElementById('initial-deposit').value);

    if (!name || isNaN(deposit) || deposit < 0) return;

    const newAccNumber = generateAccountNumber();
    accounts.push({
        accNumber: newAccNumber,
        name: name,
        type: type,
        balance: deposit
    });

    if (deposit > 0) {
        transactions.push({
            date: new Date().toLocaleString(),
            type: 'Deposit',
            details: `Account opened (${newAccNumber} - ${name})`,
            amount: deposit
        });
    }

    createForm.reset();
    refreshUI();
});

// Event: Toggle Recipient Field on Transfer
txTypeSelect.addEventListener('change', () => {
    if (txTypeSelect.value === 'transfer') {
        targetAccGroup.classList.remove('hidden');
    } else {
        targetAccGroup.classList.add('hidden');
    }
});

// Event: Execute Transaction
txForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = txTypeSelect.value;
    const sourceNum = sourceAccSelect.value;
    const targetNum = targetAccSelect.value;
    const amount = parseFloat(document.getElementById('tx-amount').value);

    const sourceAcc = accounts.find(a => a.accNumber === sourceNum);
    if (!sourceAcc || isNaN(amount) || amount <= 0) {
        showMessage('Invalid account or amount.', true);
        return;
    }

    if (type === 'deposit') {
        sourceAcc.balance += amount;
        transactions.push({
            date: new Date().toLocaleString(),
            type: 'Deposit',
            details: `Deposited to ${sourceAcc.accNumber} (${sourceAcc.name})`,
            amount: amount
        });
        showMessage(`Successfully deposited ${formatCurrency(amount)}.`);

    } else if (type === 'withdraw') {
        if (sourceAcc.balance < amount) {
            showMessage('Insufficient balance for withdrawal!', true);
            return;
        }
        sourceAcc.balance -= amount;
        transactions.push({
            date: new Date().toLocaleString(),
            type: 'Withdraw',
            details: `Withdrawn from ${sourceAcc.accNumber} (${sourceAcc.name})`,
            amount: amount
        });
        showMessage(`Successfully withdrew ${formatCurrency(amount)}.`);

    } else if (type === 'transfer') {
        if (sourceNum === targetNum) {
            showMessage('Cannot transfer to the same account!', true);
            return;
        }
        const targetAcc = accounts.find(a => a.accNumber === targetNum);
        if (!targetAcc) {
            showMessage('Recipient account not found.', true);
            return;
        }
        if (sourceAcc.balance < amount) {
            showMessage('Insufficient balance for transfer!', true);
            return;
        }

        sourceAcc.balance -= amount;
        targetAcc.balance += amount;
        transactions.push({
            date: new Date().toLocaleString(),
            type: 'Transfer',
            details: `${sourceAcc.accNumber} ➔ ${targetAcc.accNumber}`,
            amount: amount
        });
        showMessage(`Transferred ${formatCurrency(amount)} to ${targetAcc.name}.`);
    }

    document.getElementById('tx-amount').value = '';
    refreshUI();
});

// Delete / Close Account
window.deleteAccount = function(accNumber) {
    const acc = accounts.find(a => a.accNumber === accNumber);
    if (acc && confirm(`Are you sure you want to close ${acc.name}'s account (${accNumber})?`)) {
        accounts = accounts.filter(a => a.accNumber !== accNumber);
        refreshUI();
    }
};

// Search Filter
searchInput.addEventListener('input', (e) => {
    renderAccounts(e.target.value);
});

// Initial Load
refreshUI();