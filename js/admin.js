// Admin Dashboard JavaScript
document.addEventListener("DOMContentLoaded", function() {
    // Close modals when clicking outside
    const modals = document.querySelectorAll(".modal");
    
    window.addEventListener("click", function(event) {
        modals.forEach(modal => {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        });
    });
    
    // Close modals with close buttons
    const closeBtns = document.querySelectorAll(".close, .close-btn");
    
    closeBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            const modal = this.closest(".modal");
            if (modal) {
                modal.style.display = "none";
            }
        });
    });

    // Add post modal
    const addPostBtn = document.getElementById('addPostBtn');
    const addPostModal = document.getElementById('addPostModal');
    
    if (addPostBtn && addPostModal) {
        addPostBtn.addEventListener('click', function() {
            addPostModal.style.display = 'block';
        });
    }
    
    // Edit post modal
    const editBtns = document.querySelectorAll('.edit-btn');
    const editPostModal = document.getElementById('editPostModal');
    
    if (editBtns && editPostModal) {
        editBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const postId = this.getAttribute('data-id');
                // In a real application, you would fetch the post data via AJAX
                // For this example, we'll use the data from the table row
                document.getElementById('edit-id').value = postId;
                document.getElementById('edit-title').value = this.closest('tr').cells[0].textContent;
                document.getElementById('edit-excerpt').value = this.closest('tr').cells[1].textContent;
                const status = this.closest('tr').cells[3].textContent.trim();
                document.getElementById('edit-status').value = status;
                
                editPostModal.style.display = 'block';
            });
        });
    }
    
    // Delete post modal
    const deleteBtns = document.querySelectorAll('.delete-btn');
    const deletePostModal = document.getElementById('deletePostModal');
    
    if (deleteBtns && deletePostModal) {
        deleteBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const postId = this.getAttribute('data-id');
                document.getElementById('delete-id').value = postId;
                deletePostModal.style.display = 'block';
            });
        });
    }

    // File upload preview
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                const preview = this.closest('.form-group').querySelector('.file-preview');
                
                if (preview) {
                    reader.onload = function(e) {
                        preview.src = e.target.result;
                        preview.style.display = 'block';
                    };
                    
                    reader.readAsDataURL(file);
                }
            }
        });
    });
});