<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Basic Payroll System</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="container">
        <div class="window">
            <div class="title-bar">
                <div class="title-bar-text">Basic Payroll System</div>
                <div class="title-bar-controls">
                    <button aria-label="Minimize"></button>
                    <button aria-label="Maximize"></button>
                    <button aria-label="Close"></button>
                </div>
            </div>
            
            <div class="window-body">
                <div class="tabs">
                    <button class="tab active" onclick="showTab('employees', this)">Employee Management</button>
                    <button class="tab" onclick="showTab('payroll', this)">Payroll Input</button>
                    <button class="tab" onclick="showTab('payslip', this)">Generate Payslip</button>
                </div>
                
                <!-- Employee Management Tab -->
                <div id="employees" class="tab-content active">
                    <h2>Add Employee</h2>
                    <form id="employeeForm" class="form">
                        <div class="field-row">
                            <label for="emp_id">Employee ID:</label>
                            <input type="text" id="emp_id" name="employee_id" required>
                        </div>
                        <div class="field-row">
                            <label for="emp_name">Name:</label>
                            <input type="text" id="emp_name" name="name" required>
                        </div>
                        <div class="field-row">
                            <label for="emp_position">Position:</label>
                            <input type="text" id="emp_position" name="position" required>
                        </div>
                        <div class="field-row">
                            <button type="submit" class="button">Add Employee</button>
                        </div>
                    </form>
                    
                    <div class="employee-list">
                        <h3>Employee List</h3>
                        <div id="employeeList"></div>
                    </div>
                </div>
                
                <!-- Payroll Input Tab -->
                <div id="payroll" class="tab-content">
                    <h2>Input Payroll Information</h2>
                    <form id="payrollForm" class="form">
                        <div class="field-row">
                            <label for="payroll_emp_id">Select Employee:</label>
                            <select id="payroll_emp_id" name="employee_id" required>
                                <option value="">Select an employee...</option>
                            </select>
                        </div>
                        <div class="field-row">
                            <label for="hours_worked">Hours Worked:</label>
                            <input type="number" id="hours_worked" name="hours_worked" step="0.01" min="0" required>
                        </div>
                        <div class="field-row">
                            <label for="hourly_rate">Hourly Rate:</label>
                            <input type="number" id="hourly_rate" name="hourly_rate" step="0.01" min="0" required>
                        </div>
                        <div class="field-row">
                            <button type="submit" class="button">Calculate Payroll</button>
                        </div>
                    </form>
                    
                    <div id="payrollResult" class="payroll-result" style="display: none;">
                        <h3>Payroll Calculation</h3>
                        <div class="calculation">
                            <p><strong>Gross Pay:</strong> $<span id="grossPay">0.00</span></p>
                            <p><strong>Tax Deductions (10%):</strong> $<span id="deductions">0.00</span></p>
                            <p><strong>Net Pay:</strong> $<span id="netPay">0.00</span></p>
                        </div>
                        <button id="savePayroll" class="button">Save Payroll</button>
                    </div>
                </div>
                
                <!-- Payslip Generation Tab -->
                <div id="payslip" class="tab-content">
                    <h2>Generate Payslip</h2>
                    <form id="payslipForm" class="form">
                        <div class="field-row">
                            <label for="payslip_emp_id">Select Employee:</label>
                            <select id="payslip_emp_id" name="employee_id" required>
                                <option value="">Select an employee...</option>
                            </select>
                        </div>
                        <div class="field-row">
                            <button type="submit" class="button">Generate Payslip</button>
                        </div>
                    </form>
                    
                    <div id="payslipResult" class="payslip-result" style="display: none;">
                        <div class="payslip">
                            <h3>PAYSLIP</h3>
                            <div class="payslip-content">
                                <div class="payslip-header">
                                    <p><strong>Employee ID:</strong> <span id="payslipEmpId"></span></p>
                                    <p><strong>Name:</strong> <span id="payslipName"></span></p>
                                    <p><strong>Position:</strong> <span id="payslipPosition"></span></p>
                                    <p><strong>Pay Date:</strong> <span id="payslipDate"></span></p>
                                </div>
                                <div class="payslip-details">
                                    <p><strong>Hours Worked:</strong> <span id="payslipHours"></span></p>
                                    <p><strong>Hourly Rate:</strong> $<span id="payslipRate"></span></p>
                                    <p><strong>Gross Pay:</strong> $<span id="payslipGross"></span></p>
                                    <p><strong>Deductions (10% Tax):</strong> $<span id="payslipDeductions"></span></p>
                                    <hr>
                                    <p><strong>Net Pay:</strong> $<span id="payslipNet"></span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <script src="js/script.js"></script>
</body>
</html>