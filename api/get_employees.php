<?php
header('Content-Type: application/json');
require_once '../config/database.php';

try {
    $stmt = $pdo->prepare("SELECT * FROM employees ORDER BY created_at DESC");
    $stmt->execute();
    $employees = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode($employees);
} catch (PDOException $e) {
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>