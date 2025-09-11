// Tab switching functionality
function showTab(tabName, clickedEl) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab content
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked tab
    if (clickedEl) {
        clickedEl.classList.add('active');
    }
    
    // Load data when switching to specific tabs
    if (tabName === 'payroll' || tabName === 'payslip') {
        loadEmployees();
    }
}

// Load employees for dropdowns
function loadEmployees() {
    fetch('api/get_employees.php')
        .then(async response => {
            const contentType = response.headers.get('content-type') || '';
            if (!response.ok) {
                const text = await response.text();
                throw new Error(text || 'Failed to load employees');
            }
            if (contentType.includes('application/json')) {
                return response.json();
            }
            const text = await response.text();
            throw new Error(text || 'Unexpected response');
        })
        .then(data => {
            const payrollSelect = document.getElementById('payroll_emp_id');
            const payslipSelect = document.getElementById('payslip_emp_id');
            
            // Clear existing options
            payrollSelect.innerHTML = '<option value="">Select an employee...</option>';
            payslipSelect.innerHTML = '<option value="">Select an employee...</option>';
            
            // Add employee options
            data.forEach(employee => {
                const option1 = new Option(`${employee.employee_id} - ${employee.name}`, employee.employee_id);
                const option2 = new Option(`${employee.employee_id} - ${employee.name}`, employee.employee_id);
                payrollSelect.add(option1);
                payslipSelect.add(option2);
            });
        })
        .catch(error => console.error('Error loading employees:', error));
}

// Load employee list
function loadEmployeeList() {
    fetch('api/get_employees.php')
        .then(async response => {
            const contentType = response.headers.get('content-type') || '';
            if (!response.ok) {
                const text = await response.text();
                throw new Error(text || 'Failed to load employee list');
            }
            if (contentType.includes('application/json')) {
                return response.json();
            }
            const text = await response.text();
            throw new Error(text || 'Unexpected response');
        })
        .then(data => {
            const employeeList = document.getElementById('employeeList');
            employeeList.innerHTML = '';
            
            data.forEach(employee => {
                const employeeDiv = document.createElement('div');
                employeeDiv.className = 'employee-item';
                employeeDiv.innerHTML = `
                    <div class="employee-info">
                        <strong>ID:</strong> ${employee.employee_id} | 
                        <strong>Name:</strong> ${employee.name} | 
                        <strong>Position:</strong> ${employee.position}
                    </div>
                `;
                employeeList.appendChild(employeeDiv);
            });
        })
        .catch(error => console.error('Error loading employee list:', error));
}

// Employee form submission
document.getElementById('employeeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    
    fetch('api/add_employee.php', {
        method: 'POST',
        body: formData
    })
    .then(async response => {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
            return response.json();
        }
        const text = await response.text();
        try {
            return JSON.parse(text);
        } catch (_) {
            throw new Error(text || 'Unexpected response');
        }
    })
    .then(data => {
        if (data.success) {
            alert('Employee added successfully!');
            this.reset();
            loadEmployeeList();
            loadEmployees();
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred while adding employee.');
    });
});

// Payroll form submission
document.getElementById('payrollForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const hoursWorked = parseFloat(document.getElementById('hours_worked').value);
    const hourlyRate = parseFloat(document.getElementById('hourly_rate').value);
    
    // Calculate payroll
    const grossPay = hoursWorked * hourlyRate;
    const deductions = grossPay * 0.10; // 10% tax
    const netPay = grossPay - deductions;
    
    // Display results
    document.getElementById('grossPay').textContent = grossPay.toFixed(2);
    document.getElementById('deductions').textContent = deductions.toFixed(2);
    document.getElementById('netPay').textContent = netPay.toFixed(2);
    
    document.getElementById('payrollResult').style.display = 'block';
    
    // Store calculated values for saving
    window.currentPayroll = {
        employee_id: document.getElementById('payroll_emp_id').value,
        hours_worked: hoursWorked,
        hourly_rate: hourlyRate,
        gross_pay: grossPay,
        deductions: deductions,
        net_pay: netPay
    };
});

// Save payroll
document.getElementById('savePayroll').addEventListener('click', function() {
    if (!window.currentPayroll) {
        alert('Please calculate payroll first.');
        return;
    }
    
    fetch('api/save_payroll.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(window.currentPayroll)
    })
    .then(async response => {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
            return response.json();
        }
        const text = await response.text();
        try {
            return JSON.parse(text);
        } catch (_) {
            throw new Error(text || 'Unexpected response');
        }
    })
    .then(data => {
        if (data.success) {
            alert('Payroll saved successfully!');
            document.getElementById('payrollForm').reset();
            document.getElementById('payrollResult').style.display = 'none';
            window.currentPayroll = null;
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred while saving payroll.');
    });
});

// Payslip form submission
document.getElementById('payslipForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const employeeId = document.getElementById('payslip_emp_id').value;
    
    fetch(`api/get_payslip.php?employee_id=${employeeId}`)
        .then(async response => {
            const contentType = response.headers.get('content-type') || '';
            if (contentType.includes('application/json')) {
                return response.json();
            }
            const text = await response.text();
            try {
                return JSON.parse(text);
            } catch (_) {
                throw new Error(text || 'Unexpected response');
            }
        })
        .then(data => {
            if (data.success) {
                // Populate payslip data
                document.getElementById('payslipEmpId').textContent = data.employee.employee_id;
                document.getElementById('payslipName').textContent = data.employee.name;
                document.getElementById('payslipPosition').textContent = data.employee.position;
                document.getElementById('payslipDate').textContent = new Date(data.payroll.pay_date).toLocaleDateString();
                document.getElementById('payslipHours').textContent = data.payroll.hours_worked;
                document.getElementById('payslipRate').textContent = parseFloat(data.payroll.hourly_rate).toFixed(2);
                document.getElementById('payslipGross').textContent = parseFloat(data.payroll.gross_pay).toFixed(2);
                document.getElementById('payslipDeductions').textContent = parseFloat(data.payroll.deductions).toFixed(2);
                document.getElementById('payslipNet').textContent = parseFloat(data.payroll.net_pay).toFixed(2);
                
                document.getElementById('payslipResult').style.display = 'block';
            } else {
                alert('Error: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('An error occurred while generating payslip.');
        });
});

// Load employee list on page load
document.addEventListener('DOMContentLoaded', function() {
    loadEmployeeList();
});