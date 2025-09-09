# Basic Payroll System

A web-based payroll management system built with PHP, HTML5, CSS, and JavaScript featuring a Windows 7 UI design.

## Features

### 1. Employee Management
- Add new employees with Employee ID, Name, and Position
- View list of all employees
- Unique Employee ID validation

### 2. Payroll Input
- Select employee from dropdown
- Input hours worked and hourly rate
- Automatic calculation of:
  - Gross Pay = Hours Worked × Hourly Rate
  - Tax Deductions (10%)
  - Net Pay = Gross Pay - Deductions

### 3. Payslip Generation
- Generate payslips for employees
- Display complete payroll information
- Professional payslip format

### 4. Database Storage
- MySQL database for data persistence
- Automatic table creation
- Employee and payroll data storage

## System Requirements

- PHP 7.4 or higher
- MySQL 5.7 or higher
- Web server (Apache/Nginx)
- XAMPP/WAMP/LAMP (recommended for local development)

## Installation

1. **Database Setup**
   - Create a MySQL database named `payroll_system`
   - Update database credentials in `config/database.php` if needed:
     ```php
     $host = 'localhost';
     $dbname = 'payroll_system';
     $username = 'root';
     $password = '';
     ```

2. **File Structure**
   ```
   midterm1/
   ├── config/
   │   └── database.php
   ├── api/
   │   ├── add_employee.php
   │   ├── get_employees.php
   │   ├── save_payroll.php
   │   └── get_payslip.php
   ├── css/
   │   └── style.css
   ├── js/
   │   └── script.js
   ├── index.php
   └── README.md
   ```

3. **Access the Application**
   - Place the project folder in your web server's document root
   - Access via browser: `http://localhost/midterm1/`
   - The database tables will be created automatically on first access

## Usage

### Adding Employees
1. Go to the "Employee Management" tab
2. Fill in Employee ID, Name, and Position
3. Click "Add Employee"
4. View the employee list below the form

### Processing Payroll
1. Go to the "Payroll Input" tab
2. Select an employee from the dropdown
3. Enter hours worked and hourly rate
4. Click "Calculate Payroll" to see calculations
5. Click "Save Payroll" to store the data

### Generating Payslips
1. Go to the "Generate Payslip" tab
2. Select an employee from the dropdown
3. Click "Generate Payslip" to view the formatted payslip

## Technical Details

### Database Schema

**Employees Table:**
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `employee_id` (VARCHAR(50), UNIQUE)
- `name` (VARCHAR(100))
- `position` (VARCHAR(100))
- `created_at` (TIMESTAMP)

**Payroll Table:**
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `employee_id` (VARCHAR(50), FOREIGN KEY)
- `hours_worked` (DECIMAL(5,2))
- `hourly_rate` (DECIMAL(10,2))
- `gross_pay` (DECIMAL(10,2))
- `deductions` (DECIMAL(10,2))
- `net_pay` (DECIMAL(10,2))
- `pay_date` (TIMESTAMP)

### Payroll Calculation
- **Gross Pay** = Hours Worked × Hourly Rate
- **Deductions** = Gross Pay × 0.10 (10% tax)
- **Net Pay** = Gross Pay - Deductions

## UI Design
The application features a Windows 7-inspired interface with:
- Classic window styling with title bar and controls
- Tabbed interface for different functions
- Form styling consistent with Windows 7 aesthetics
- Responsive design for different screen sizes

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Internet Explorer 11+

## Troubleshooting

1. **Database Connection Error**
   - Verify MySQL is running
   - Check database credentials in `config/database.php`
   - Ensure database `payroll_system` exists

2. **Tables Not Created**
   - Check PHP error logs
   - Verify database user has CREATE TABLE permissions
   - Ensure PDO extension is enabled

3. **JavaScript Not Working**
   - Check browser console for errors
   - Verify all files are in correct locations
   - Ensure JavaScript is enabled in browser

## License
This project is created for educational purposes.