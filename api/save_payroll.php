<?php
header('Content-Type: application/json');
require_once '../config/database.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    $employee_id = $input['employee_id'] ?? '';
    $hours_worked = $input['hours_worked'] ?? 0;
    $hourly_rate = $input['hourly_rate'] ?? 0;
    $gross_pay = $input['gross_pay'] ?? 0;
    $deductions = $input['deductions'] ?? 0;
    $net_pay = $input['net_pay'] ?? 0;
    
    if (empty($employee_id)) {
        echo json_encode(['success' => false, 'message' => 'Employee ID is required']);
        exit;
    }
    
    try {
        $stmt = $pdo->prepare("INSERT INTO payroll (employee_id, hours_worked, hourly_rate, gross_pay, deductions, net_pay) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$employee_id, $hours_worked, $hourly_rate, $gross_pay, $deductions, $net_pay]);
        
        echo json_encode(['success' => true, 'message' => 'Payroll saved successfully']);
    } catch (PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>