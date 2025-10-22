     // Your default image URL - REPLACE THIS WITH YOUR ACTUAL IMAGE URL
const DEFAULT_PROFILE_IMAGE = "WhatsApp Image 2025-10-20 at 20.05.14_76b25fb9.jpg";

        // Load saved profile image from localStorage or use default
        function loadProfileImage() {
            const savedImage = localStorage.getItem('profileImage');
            const avatar = document.getElementById('profile-avatar');
            
            if (savedImage) {
                avatar.src = savedImage;
            } else {
                // Use your default image
                avatar.src = DEFAULT_PROFILE_IMAGE;
            }
        }

        // Save profile image to localStorage
        function saveProfileImage(imageData) {
            localStorage.setItem('profileImage', imageData);
        }

        

        // Image upload functionality
        document.getElementById('image-upload').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Check if file is an image
                if (!file.type.match('image.*')) {
                    alert('Please select an image file (JPEG, PNG, etc.)');
                    return;
                }

                // Check file size (max 5MB)
                if (file.size > 5 * 1024 * 1024) {
                    alert('Please select an image smaller than 5MB');
                    return;
                }

                const reader = new FileReader();
                reader.onload = function(e) {
                    const imageData = e.target.result;
                    document.getElementById('profile-avatar').src = imageData;
                    saveProfileImage(imageData);
                };
                reader.readAsDataURL(file);
            }
        });

        // Update current time in milliseconds
        function updateTime() {
            const timeElement = document.querySelector('[data-testid="test-user-time"]');
            const lastUpdatedElement = document.getElementById('last-updated');
            
            if (timeElement) {
                timeElement.textContent = Date.now();
            }
            
            if (lastUpdatedElement) {
                const now = new Date();
                lastUpdatedElement.textContent = now.toLocaleString();
            }
        }
        
        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            loadProfileImage();
            updateTime();
            
            // Update time every second
            setInterval(updateTime, 1000);
        });