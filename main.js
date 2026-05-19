document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark Mode Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const currentTheme = localStorage.getItem('theme') || 'light';

    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
    });

    // 2. Automatic Year in Footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 3. Image Upload Logic (LocalStorage)
    let tempImageBase64 = null;
    const imageUpload = document.getElementById('image-upload');
    const fileLabel = document.getElementById('file-label');
    
    if (imageUpload) {
        imageUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                fileLabel.textContent = file.name;
                const reader = new FileReader();
                reader.onload = function(event) {
                    tempImageBase64 = event.target.result;
                };
                reader.readAsDataURL(file);
            } else {
                fileLabel.textContent = 'اختيار صورة (اختياري)';
                tempImageBase64 = null;
            }
        });
    }

    // Intercept Add Form submission to save image to localStorage
    const addContactForm = document.getElementById('add-contact-form');
    if (addContactForm) {
        addContactForm.addEventListener('submit', function(e) {
            const nameInput = document.getElementById('contact-name-input');
            if (nameInput && tempImageBase64) {
                const name = nameInput.value.trim();
                if (name) {
                    localStorage.setItem(`contact_image_${name}`, tempImageBase64);
                }
            }
        });
    }

    // 4. Load Contact Images from LocalStorage
    const avatars = document.querySelectorAll('.contact-avatar');
    avatars.forEach(avatar => {
        const name = avatar.getAttribute('data-name');
        if (name) {
            const storedImage = localStorage.getItem(`contact_image_${name}`);
            if (storedImage) {
                const img = document.createElement('img');
                img.src = storedImage;
                img.alt = name;
                avatar.innerHTML = '';
                avatar.appendChild(img);
            }
        }
    });

    // 5. Central Notifications (Flash Messages)
    const flashData = document.getElementById('flash-data');
    if (flashData) {
        const flashItems = flashData.querySelectorAll('.flash-item');
        if (flashItems.length > 0) {
            const firstFlash = flashItems[0];
            const category = firstFlash.getAttribute('data-category');
            const message = firstFlash.textContent;
            showNotification(category, message);
        }
    }

    // 6. Modals Logic (Close buttons & Outside click)
    const modals = document.querySelectorAll('.modal');
    const closeModalBtns = document.querySelectorAll('.close-modal, .close-modal-btn');

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modals.forEach(m => m.classList.remove('active'));
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // 7. Live Search Functionality
    const searchInput = document.getElementById('search-input');
    const contactCards = document.querySelectorAll('.contact-square-card');
    const mainEmptyState = document.getElementById('main-empty-state');
    const noResultsState = document.getElementById('no-results');

    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase().trim();
            let hasVisibleCards = false;
            let totalCards = contactCards.length;

            if (totalCards === 0) return; // if no contacts at all

            contactCards.forEach(card => {
                const name = card.getAttribute('data-name-search').toLowerCase();
                const phone = card.getAttribute('data-phone-search').toLowerCase();

                if (name.includes(query) || phone.includes(query)) {
                    card.style.display = 'flex';
                    hasVisibleCards = true;
                } else {
                    card.style.display = 'none';
                }
            });

            if (hasVisibleCards) {
                noResultsState.style.display = 'none';
            } else {
                noResultsState.style.display = 'block';
            }
        });
    }
});

// Function to show central notification
function showNotification(category, message) {
    const modal = document.getElementById('notification-modal');
    if (!modal) return;
    
    const iconContainer = document.getElementById('notification-icon');
    const titleContainer = document.getElementById('notification-title');
    const msgContainer = document.getElementById('notification-message');

    iconContainer.className = 'notification-icon ' + category;
    
    let iconHtml = '<i class="fa-solid fa-circle-check"></i>';
    let titleText = 'إشعار';

    if (category === 'success') {
        if (message.includes('حذف')) {
            iconHtml = '<i class="fa-solid fa-trash-can"></i>';
            titleText = 'تم الحذف';
        } else if (message.includes('تعديل')) {
            iconHtml = '<i class="fa-solid fa-pen-to-square"></i>';
            titleText = 'تم التعديل';
        } else {
            iconHtml = '<i class="fa-solid fa-circle-check"></i>';
            titleText = 'تم بنجاح';
        }
    } else if (category === 'error') {
        iconHtml = '<i class="fa-solid fa-circle-xmark"></i>';
        titleText = 'حدث خطأ';
    }

    iconContainer.innerHTML = iconHtml;
    titleContainer.textContent = titleText;
    msgContainer.textContent = message;

    modal.classList.add('active');

    setTimeout(() => {
        modal.classList.remove('active');
    }, 3500);
}

// Open Add Modal
function openAddModal() {
    const modal = document.getElementById('addModal');
    if(modal) modal.classList.add('active');
}

// Open Edit Modal
function openEditModal(name, phone) {
    const modal = document.getElementById('editModal');
    if(!modal) return;
    
    const nameHiddenInput = document.getElementById('edit-name-hidden');
    const nameDisplayInput = document.getElementById('edit-name-display');
    const phoneInput = document.getElementById('edit-phone');

    if(nameHiddenInput) nameHiddenInput.value = name;
    if(nameDisplayInput) nameDisplayInput.value = name;
    if(phoneInput) phoneInput.value = phone;

    modal.classList.add('active');
}
