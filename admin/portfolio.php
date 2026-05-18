<?php
session_start();

// Simple authentication check
if (!isset($_SESSION['admin_logged_in'])) {
    header('Location: login.php');
    exit;
}

$data_file = 'portfolio_data.json';

// Handle form submissions
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $action = $_POST['action'] ?? null;
    $portfolio_items = json_decode(file_get_contents($data_file), true) ?? [];
    
    if ($action == 'add') {
        $new_item = [
            'id' => time(),
            'image' => $_POST['image'] ?? '',
            'title' => $_POST['title'] ?? '',
            'slogan' => $_POST['slogan'] ?? '',
            'link' => $_POST['link'] ?? ''
        ];
        $portfolio_items[] = $new_item;
        file_put_contents($data_file, json_encode($portfolio_items, JSON_PRETTY_PRINT));
    } elseif ($action == 'delete') {
        $id = $_POST['id'] ?? null;
        $portfolio_items = array_filter($portfolio_items, function($item) use ($id) {
            return $item['id'] != $id;
        });
        file_put_contents($data_file, json_encode(array_values($portfolio_items), JSON_PRETTY_PRINT));
    } elseif ($action == 'edit') {
        $id = $_POST['id'] ?? null;
        foreach ($portfolio_items as &$item) {
            if ($item['id'] == $id) {
                $item['image'] = $_POST['image'] ?? $item['image'];
                $item['title'] = $_POST['title'] ?? $item['title'];
                $item['slogan'] = $_POST['slogan'] ?? $item['slogan'];
                $item['link'] = $_POST['link'] ?? $item['link'];
                break;
            }
        }
        file_put_contents($data_file, json_encode($portfolio_items, JSON_PRETTY_PRINT));
    }
}

// Load portfolio items
$portfolio_items = json_decode(file_get_contents($data_file), true) ?? [];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portfolio Management - Lapetus Admin</title>
    <link rel="stylesheet" href="../css/styles.css">
    <style>
        .admin-container {
            max-width: 1000px;
            margin: 80px auto 40px;
            padding: 20px;
        }
        
        .admin-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid var(--crimson);
        }
        
        .add-form {
            background: var(--gray-800);
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
        }
        
        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 10px;
            background: var(--gray-900);
            border: 1px solid var(--gray-700);
            border-radius: 4px;
            color: white;
            font-family: inherit;
        }
        
        .form-group textarea {
            resize: vertical;
            min-height: 80px;
        }
        
        .btn-submit {
            background: var(--crimson);
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 500;
        }
        
        .btn-submit:hover {
            background: rgba(220, 20, 60, 0.8);
        }
        
        .portfolio-list {
            display: grid;
            gap: 20px;
        }
        
        .portfolio-card {
            background: var(--gray-800);
            padding: 15px;
            border-radius: 8px;
            display: grid;
            grid-template-columns: 150px 1fr;
            gap: 20px;
            align-items: start;
        }
        
        .portfolio-card img {
            width: 150px;
            height: 150px;
            object-fit: cover;
            border-radius: 4px;
        }
        
        .portfolio-info h3 {
            margin: 0 0 5px 0;
            color: var(--crimson);
        }
        
        .portfolio-info p {
            margin: 5px 0;
            font-size: 0.9rem;
            color: var(--soft-gray);
        }
        
        .portfolio-actions {
            display: flex;
            gap: 10px;
            margin-top: 10px;
        }
        
        .btn-delete, .btn-edit {
            padding: 8px 15px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.9rem;
        }
        
        .btn-delete {
            background: #dc143c;
            color: white;
        }
        
        .btn-edit {
            background: var(--gray-700);
            color: white;
        }
        
        .btn-delete:hover {
            background: #b8102a;
        }
        
        .btn-edit:hover {
            background: #3d3d3d;
        }
        
        .logout-btn {
            background: var(--gray-700);
            color: white;
            padding: 10px 20px;
            text-decoration: none;
            border-radius: 4px;
        }
        
        .logout-btn:hover {
            background: #3d3d3d;
        }

        .edit-form {
            display: none;
            background: var(--gray-700);
            padding: 15px;
            border-radius: 4px;
            margin-top: 10px;
        }

        .edit-form.active {
            display: block;
        }
    </style>
</head>
<body>
    <div class="admin-container">
        <div class="admin-header">
            <h1>Portfolio Management</h1>
            <a href="logout.php" class="logout-btn">Logout</a>
        </div>
        
        <div class="add-form">
            <h2>Add New Portfolio Item</h2>
            <form method="POST">
                <input type="hidden" name="action" value="add">
                
                <div class="form-group">
                    <label for="image">Image URL</label>
                    <input type="url" id="image" name="image" placeholder="https://example.com/image.jpg" required>
                </div>
                
                <div class="form-group">
                    <label for="title">Title</label>
                    <input type="text" id="title" name="title" placeholder="Project Title" required>
                </div>
                
                <div class="form-group">
                    <label for="slogan">Slogan/Description</label>
                    <textarea id="slogan" name="slogan" placeholder="Brief description of the project" required></textarea>
                </div>
                
                <div class="form-group">
                    <label for="link">Link</label>
                    <input type="url" id="link" name="link" placeholder="https://example.com" required>
                </div>
                
                <button type="submit" class="btn-submit">Add Portfolio Item</button>
            </form>
        </div>
        
        <div class="portfolio-list">
            <h2>Current Portfolio Items (<?php echo count($portfolio_items); ?>)</h2>
            <?php if (empty($portfolio_items)): ?>
                <p>No portfolio items yet. Add one above!</p>
            <?php else: ?>
                <?php foreach ($portfolio_items as $item): ?>
                    <div class="portfolio-card">
                        <img src="<?php echo htmlspecialchars($item['image']); ?>" alt="<?php echo htmlspecialchars($item['title']); ?>">
                        <div class="portfolio-info">
                            <h3><?php echo htmlspecialchars($item['title']); ?></h3>
                            <p><strong>Slogan:</strong> <?php echo htmlspecialchars($item['slogan']); ?></p>
                            <p><strong>Link:</strong> <a href="<?php echo htmlspecialchars($item['link']); ?>" target="_blank"><?php echo htmlspecialchars($item['link']); ?></a></p>
                            
                            <div class="portfolio-actions">
                                <button class="btn-edit" onclick="toggleEdit(<?php echo $item['id']; ?>)">Edit</button>
                                <form method="POST" style="display: inline;">
                                    <input type="hidden" name="action" value="delete">
                                    <input type="hidden" name="id" value="<?php echo $item['id']; ?>">
                                    <button type="submit" class="btn-delete" onclick="return confirm('Are you sure?')">Delete</button>
                                </form>
                            </div>
                            
                            <div class="edit-form" id="edit-<?php echo $item['id']; ?>">
                                <h4>Edit Item</h4>
                                <form method="POST">
                                    <input type="hidden" name="action" value="edit">
                                    <input type="hidden" name="id" value="<?php echo $item['id']; ?>">
                                    
                                    <div class="form-group">
                                        <label>Image URL</label>
                                        <input type="url" name="image" value="<?php echo htmlspecialchars($item['image']); ?>">
                                    </div>
                                    <div class="form-group">
                                        <label>Title</label>
                                        <input type="text" name="title" value="<?php echo htmlspecialchars($item['title']); ?>">
                                    </div>
                                    <div class="form-group">
                                        <label>Slogan</label>
                                        <textarea name="slogan"><?php echo htmlspecialchars($item['slogan']); ?></textarea>
                                    </div>
                                    <div class="form-group">
                                        <label>Link</label>
                                        <input type="url" name="link" value="<?php echo htmlspecialchars($item['link']); ?>">
                                    </div>
                                    
                                    <button type="submit" class="btn-submit">Save Changes</button>
                                </form>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
    
    <script>
        function toggleEdit(id) {
            const form = document.getElementById('edit-' + id);
            form.classList.toggle('active');
        }
    </script>
</body>
</html>
