<?php
require_once '../includes/config.php';
requireLogin();

// Handle form submissions
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    if (isset($_POST['action'])) {
        // Add new blog post
        if ($_POST['action'] == 'add') {
            $title = mysqli_real_escape_string($conn, $_POST['title']);
            $excerpt = mysqli_real_escape_string($conn, $_POST['excerpt']);
            $content = mysqli_real_escape_string($conn, $_POST['content']);
            $status = mysqli_real_escape_string($conn, $_POST['status']);
            
            $sql = "INSERT INTO blog_posts (title, excerpt, content, status) VALUES ('$title', '$excerpt', '$content', '$status')";
            mysqli_query($conn, $sql);
            
            header("Location: blog.php");
            exit;
        }
        
        // Edit blog post
        if ($_POST['action'] == 'edit' && isset($_POST['id'])) {
            $id = mysqli_real_escape_string($conn, $_POST['id']);
            $title = mysqli_real_escape_string($conn, $_POST['title']);
            $excerpt = mysqli_real_escape_string($conn, $_POST['excerpt']);
            $status = mysqli_real_escape_string($conn, $_POST['status']);
            
            $sql = "UPDATE blog_posts SET title = '$title', excerpt = '$excerpt', status = '$status' WHERE id = $id";
            mysqli_query($conn, $sql);
            
            header("Location: blog.php");
            exit;
        }
        
        // Delete blog post
        if ($_POST['action'] == 'delete' && isset($_POST['id'])) {
            $id = mysqli_real_escape_string($conn, $_POST['id']);
            
            $sql = "DELETE FROM blog_posts WHERE id = $id";
            mysqli_query($conn, $sql);
            
            header("Location: blog.php");
            exit;
        }
    }
}

// Get all blog posts
$sql = "SELECT * FROM blog_posts ORDER BY created_at DESC";
$result = mysqli_query($conn, $sql);
$posts = mysqli_fetch_all($result, MYSQLI_ASSOC);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog Posts - Lapetus Admin</title>
    <link rel="stylesheet" href="../css/styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body class="admin-body">
    <div class="admin-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <main class="admin-content">
            <div class="admin-header">
                <h1>Blog Posts</h1>
                <button class="btn btn-primary" id="addPostBtn">
                    <i class="fas fa-plus"></i> Add New Post
                </button>
            </div>
            
            <div class="table-container">
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Excerpt</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($posts as $post): ?>
                            <tr>
                                <td><?php echo $post['title']; ?></td>
                                <td><?php echo $post['excerpt']; ?></td>
                                <td><?php echo date('Y-m-d', strtotime($post['created_at'])); ?></td>
                                <td>
                                    <span class="status-badge <?php echo strtolower($post['status']); ?>">
                                        <?php echo $post['status']; ?>
                                    </span>
                                </td>
                                <td class="actions">
                                    <button class="btn-icon view-btn" data-id="<?php echo $post['id']; ?>">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                    <button class="btn-icon edit-btn" data-id="<?php echo $post['id']; ?>">
                                        <i class="fas fa-pencil-alt"></i>
                                    </button>
                                    <button class="btn-icon delete-btn" data-id="<?php echo $post['id']; ?>">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                        
                        <?php if (empty($posts)): ?>
                            <tr>
                                <td colspan="5" class="empty-table">No blog posts found.</td>
                            </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </main>
    </div>
    
    <?php include 'includes/mobile-nav.php'; ?>
    
    <!-- Add Post Modal -->
    <div id="addPostModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Add New Blog Post</h2>
                <span class="close">&times;</span>
            </div>
            <form method="post" action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]); ?>">
                <input type="hidden" name="action" value="add">
                
                <div class="form-group">
                    <label for="title">Title</label>
                    <input type="text" id="title" name="title" required>
                </div>
                
                <div class="form-group">
                    <label for="excerpt">Excerpt</label>
                    <input type="text" id="excerpt" name="excerpt" required>
                </div>
                
                <div class="form-group">
                    <label for="content">Content</label>
                    <textarea id="content" name="content" rows="8" required></textarea>
                </div>
                
                <div class="form-group">
                    <label for="status">Status</label>
                    <select id="status" name="status">
                        <option value="Draft">Draft</option>
                        <option value="Published">Published</option>
                    </select>
                </div>
                
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary close-btn">Cancel</button>
                    <button type="submit" class="btn btn-primary">Add Post</button>
                </div>
            </form>
        </div>
    </div>
    
    <!-- Edit Post Modal -->
    <div id="editPostModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Edit Blog Post</h2>
                <span class="close">&times;</span>
            </div>
            <form method="post" action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]); ?>">
                <input type="hidden" name="action" value="edit">
                <input type="hidden" name="id" id="edit-id">
                
                <div class="form-group">
                    <label for="edit-title">Title</label>
                    <input type="text" id="edit-title" name="title" required>
                </div>
                
                <div class="form-group">
                    <label for="edit-excerpt">Excerpt</label>
                    <input type="text" id="edit-excerpt" name="excerpt" required>
                </div>
                
                <div class="form-group">
                    <label for="edit-status">Status</label>
                    <select id="edit-status" name="status">
                        <option value="Draft">Draft</option>
                        <option value="Published">Published</option>
                    </select>
                </div>
                
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary close-btn">Cancel</button>
                    <button type="submit" class="btn btn-primary">Save Changes</button>
                </div>
            </form>
        </div>
    </div>
    
    <!-- Delete Post Modal -->
    <div id="deletePostModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Delete Blog Post</h2>
                <span class="close">&times;</span>
            </div>
            <form method="post" action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]); ?>">
                <input type="hidden" name="action" value="delete">
                <input type="hidden" name="id" id="delete-id">
                
                <p>Are you sure you want to delete this blog post? This action cannot be undone.</p>
                
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary close-btn">Cancel</button>
                    <button type="submit" class="btn btn-danger">Delete</button>
                </div>
            </form>
        </div>
    </div>
    
    <script src="../js/admin.js"></script>
    <script>
        // Blog post specific JavaScript
        document.addEventListener('DOMContentLoaded', function() {
            // Add post modal
            const addPostBtn = document.getElementById('addPostBtn');
            const addPostModal = document.getElementById('addPostModal');
            
            addPostBtn.addEventListener('click', function() {
                addPostModal.style.display = 'block';
            });
            
            // Edit post modal
            const editBtns = document.querySelectorAll('.edit-btn');
            const editPostModal = document.getElementById('editPostModal');
            
            editBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    const postId = this.getAttribute('data-id');
                    // In a real application, you would fetch the post data via AJAX
                    // For this example, we'll use dummy data
                    document.getElementById('edit-id').value = postId;
                    document.getElementById('edit-title').value = this.closest('tr').cells[0].textContent;
                    document.getElementById('edit-excerpt').value = this.closest('tr').cells[1].textContent;
                    const status = this.closest('tr').cells[3].textContent.trim();
                    document.getElementById('edit-status').value = status;
                    
                    editPostModal.style.display = 'block';
                });
            });
            
            // Delete post modal
            const deleteBtns = document.querySelectorAll('.delete-btn');
            const deletePostModal = document.getElementById('deletePostModal');
            
            deleteBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    const postId = this.getAttribute('data-id');
                    document.getElementById('delete-id').value = postId;
                    deletePostModal.style.display = 'block';
                });
            });
            
            // Close modals
            const closeBtns = document.querySelectorAll('.close, .close-btn');
            
            closeBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    addPostModal.style.display = 'none';
                    editPostModal.style.display = 'none';
                    deletePostModal.style.display = 'none';
                });
            });
            
            // Close modal when clicking outside
            window.addEventListener('click', function(event) {
                if (event.target == addPostModal) {
                    addPostModal.style.display = 'none';
                }
                if (event.target == editPostModal) {
                    editPostModal.style.display = 'none';
                }
                if (event.target == deletePostModal) {
                    deletePostModal.style.display = 'none';
                }
            });
        });
    </script>
</body>
</html>
