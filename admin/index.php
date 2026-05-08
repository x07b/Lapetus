<?php
require_once '../includes/config.php';
requireLogin();

// Get counts for dashboard stats
$blogCount = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) as count FROM blog_posts"))['count'];
$portfolioCount = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) as count FROM portfolio_projects"))['count'];
$testimonialCount = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) as count FROM testimonials"))['count'];
$contactCount = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) as count FROM contact_submissions"))['count'];
$newContactCount = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) as count FROM contact_submissions WHERE status = 'New'"))['count'];

// Get recent activities (in a real app, you would have an activities log table)
$recentActivities = [
    ["action" => "New contact form submission", "time" => "5 minutes ago"],
    ["action" => "Portfolio item 'Brand Identity' updated", "time" => "2 hours ago"],
    ["action" => "New blog post 'Design Trends 2023' published", "time" => "1 day ago"],
    ["action" => "Testimonial from Client XYZ added", "time" => "3 days ago"],
    ["action" => "Pricing updated for Pro plan", "time" => "1 week ago"]
];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - Lapetus</title>
    <link rel="stylesheet" href="../css/styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body class="admin-body">
    <div class="admin-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <main class="admin-content">
            <div class="admin-header">
                <h1>Dashboard</h1>
                <p>Welcome back, <?php echo $_SESSION['username']; ?></p>
            </div>
            
            <div class="stats-grid">
                <a href="blog.php" class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-file-alt"></i>
                    </div>
                    <div class="stat-info">
                        <p>Blog Posts</p>
                        <h2><?php echo $blogCount; ?></h2>
                    </div>
                </a>
                
                <a href="portfolio.php" class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-image"></i>
                    </div>
                    <div class="stat-info">
                        <p>Portfolio Items</p>
                        <h2><?php echo $portfolioCount; ?></h2>
                    </div>
                </a>
                
                <a href="testimonials.php" class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-comment"></i>
                    </div>
                    <div class="stat-info">
                        <p>Testimonials</p>
                        <h2><?php echo $testimonialCount; ?></h2>
                    </div>
                </a>
                
                <a href="contacts.php" class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <div class="stat-info">
                        <p>Contact Submissions</p>
                        <h2><?php echo $contactCount; ?></h2>
                    </div>
                </a>
            </div>
            
            <div class="dashboard-grid">
                <div class="dashboard-card">
                    <div class="card-header">
                        <h2>Recent Activity</h2>
                        <p>Latest updates and actions</p>
                    </div>
                    <div class="card-content">
                        <ul class="activity-list">
                            <?php foreach ($recentActivities as $activity): ?>
                                <li>
                                    <div class="activity-dot"></div>
                                    <div class="activity-details">
                                        <p><?php echo $activity['action']; ?></p>
                                        <span><?php echo $activity['time']; ?></span>
                                    </div>
                                </li>
                            <?php endforeach; ?>
                        </ul>
                    </div>
                </div>
                
                <div class="dashboard-card">
                    <div class="card-header">
                        <h2>Website Traffic</h2>
                        <p>Visitor statistics for the last 30 days</p>
                    </div>
                    <div class="card-content chart-container">
                        <p class="chart-placeholder">Traffic chart will be displayed here</p>
                    </div>
                </div>
            </div>
        </main>
    </div>
    
    <?php include 'includes/mobile-nav.php'; ?>
    
    <script src="../js/admin.js"></script>
</body>
</html>
