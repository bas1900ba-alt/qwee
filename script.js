// JavaScript لمكتبة الموسيقى

// متغيرات لتتبع آخر الملفات المضافة
let lastAddedFiles = {
    pdf: null,
    mp3: null,
    attachment: null
};

// التعامل مع نموذج تسجيل الدخول
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        // هنا يمكن إضافة منطق التحقق من الخادم
        alert('تم تسجيل الدخول بنجاح! البريد: ' + email);
        // إعادة توجيه إلى الصفحة الرئيسية
        window.location.href = 'index.html';
    });
}

// التعامل مع نموذج نسيان كلمة المرور
const forgotForm = document.getElementById('forgotForm');
if (forgotForm) {
    forgotForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        alert('تم إرسال رابط إعادة التعيين إلى: ' + email);
    });
}

// التعامل مع نموذج تسجيل الحساب
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            alert('كلمات المرور غير متطابقة!');
            return;
        }

        // هنا يمكن إضافة منطق التحقق من الخادم
        alert('تم تسجيل الحساب بنجاح! مرحباً ' + name);
        // إعادة توجيه إلى صفحة تسجيل الدخول
        window.location.href = 'login.html';
    });
}

// التعامل مع رفع الملفات
const pdfUpload = document.getElementById('pdfUpload');
const mp3Upload = document.getElementById('mp3Upload');
const attachmentUpload = document.getElementById('attachmentUpload');
const fileList = document.getElementById('files');

function handleFileUpload(input, type) {
    if (input) {
        input.addEventListener('change', function(e) {
            const files = e.target.files;
            let targetList;

            // تحديد القائمة المناسبة حسب النوع
            if (type === 'PDF') {
                targetList = document.getElementById('pdfFileList');
            } else if (type === 'MP3') {
                targetList = document.getElementById('mp3FileList');
            } else {
                targetList = document.getElementById('attachmentFileList');
            }

            for (let file of files) {
                const li = document.createElement('li');
                li.className = 'file-item';

                const fileNameSpan = document.createElement('span');
                fileNameSpan.className = 'file-name';
                fileNameSpan.textContent = file.name;

                const actionsDiv = document.createElement('div');
                actionsDiv.className = 'file-actions';

                const viewButton = document.createElement('button');
                viewButton.className = 'view-btn';
                viewButton.textContent = 'عرض';
                viewButton.addEventListener('click', function() {
                    // إنشاء رابط لعرض الملف
                    const fileURL = URL.createObjectURL(file);
                    window.open(fileURL, '_blank');
                });

                const deleteButton = document.createElement('button');
                deleteButton.className = 'delete-btn';
                deleteButton.textContent = 'حذف';
                deleteButton.addEventListener('click', function() {
                    if (confirm('هل أنت متأكد من حذف هذا الملف؟')) {
                        li.remove();
                    }
                });

                actionsDiv.appendChild(viewButton);
                actionsDiv.appendChild(deleteButton);

                li.appendChild(fileNameSpan);
                li.appendChild(actionsDiv);
                targetList.appendChild(li);

                // تتبع آخر ملف مضاف
                if (type === 'PDF') {
                    lastAddedFiles.pdf = li;
                } else if (type === 'MP3') {
                    lastAddedFiles.mp3 = li;
                } else {
                    lastAddedFiles.attachment = li;
                }
            }
        });
    }
}

handleFileUpload(pdfUpload, 'PDF');
handleFileUpload(mp3Upload, 'MP3');
handleFileUpload(attachmentUpload, 'مرفق');

// إضافة تأثيرات بصرية بسيطة
document.addEventListener('DOMContentLoaded', function() {
    const uploadItems = document.querySelectorAll('.upload-item');
    uploadItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // التعامل مع تسجيل الخروج
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
                // هنا يمكن إضافة منطق مسح الجلسة
                alert('تم تسجيل الخروج بنجاح!');
                window.location.href = 'login.html';
            }
        });
    }

    // التعامل مع البحث
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const searchNavLink = document.getElementById('searchNavLink');
    const fileList = document.getElementById('files');

    function performSearch() {
        const query = searchInput.value.toLowerCase();

        // البحث في جميع القوائم
        const allLists = ['pdfFileList', 'mp3FileList', 'attachmentFileList'];

        allLists.forEach(listId => {
            const list = document.getElementById(listId);
            if (list) {
                const items = list.querySelectorAll('li');
                items.forEach(item => {
                    const text = item.textContent.toLowerCase();
                    if (text.includes(query)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            }
        });
    }

    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('input', performSearch);
    }

    // التعامل مع النقر على أيقونة البحث في الرأس
    if (searchNavLink) {
        searchNavLink.addEventListener('click', function(e) {
            e.preventDefault();
            const searchSection = document.querySelector('.search-section');
            if (searchSection) {
                searchSection.scrollIntoView({ behavior: 'smooth' });
                searchInput.focus();
            }
        });
    }

    // التعامل مع زر حذف جميع الملفات
    const clearAllBtn = document.getElementById('clearAllBtn');
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', function() {
            if (confirm('هل أنت متأكد من حذف جميع الملفات المضافة؟')) {
                const pdfList = document.getElementById('pdfFileList');
                const mp3List = document.getElementById('mp3FileList');
                const attachmentList = document.getElementById('attachmentFileList');

                pdfList.innerHTML = '';
                mp3List.innerHTML = '';
                attachmentList.innerHTML = '';

                // إعادة تعيين آخر الملفات المضافة
                lastAddedFiles = { pdf: null, mp3: null, attachment: null };

                // إعادة تعيين حقل البحث
                if (searchInput) {
                    searchInput.value = '';
                }
            }
        });
    }

    // التعامل مع زر التراجع
    const undoBtn = document.getElementById('undoBtn');
    if (undoBtn) {
        undoBtn.addEventListener('click', function() {
            // البحث عن آخر ملف مضاف
            let lastFile = null;
            let fileType = null;

            if (lastAddedFiles.pdf) {
                lastFile = lastAddedFiles.pdf;
                fileType = 'pdf';
            } else if (lastAddedFiles.mp3) {
                lastFile = lastAddedFiles.mp3;
                fileType = 'mp3';
            } else if (lastAddedFiles.attachment) {
                lastFile = lastAddedFiles.attachment;
                fileType = 'attachment';
            }

            if (lastFile) {
                if (confirm('هل تريد إلغاء إضافة آخر ملف؟')) {
                    lastFile.remove();
                    lastAddedFiles[fileType] = null;
                }
            } else {
                alert('لا يوجد ملفات للتراجع عنها');
            }
        });
    }

    // التعامل مع النقر على أيقونة PDF
    const pdfCategoryIcon = document.getElementById('pdfCategoryIcon');
    const pdfFiles = document.getElementById('pdfFiles');
    const pdfToggleArrow = pdfCategoryIcon ? pdfCategoryIcon.querySelector('.toggle-arrow') : null;

    if (pdfCategoryIcon && pdfFiles) {
        pdfCategoryIcon.addEventListener('click', function() {
            pdfFiles.classList.toggle('show');
            if (pdfToggleArrow) {
                pdfToggleArrow.style.transform = pdfFiles.classList.contains('show') ? 'rotate(180deg)' : 'rotate(0deg)';
            }
        });
    }

    // التعامل مع النقر على أيقونة MP3
    const mp3CategoryIcon = document.getElementById('mp3CategoryIcon');
    const mp3Files = document.getElementById('mp3Files');
    const mp3ToggleArrow = mp3CategoryIcon ? mp3CategoryIcon.querySelector('.toggle-arrow') : null;

    if (mp3CategoryIcon && mp3Files) {
        mp3CategoryIcon.addEventListener('click', function() {
            mp3Files.classList.toggle('show');
            if (mp3ToggleArrow) {
                mp3ToggleArrow.style.transform = mp3Files.classList.contains('show') ? 'rotate(180deg)' : 'rotate(0deg)';
            }
        });
    }

    // التعامل مع النقر على أيقونة المرفقات
    const attachmentCategoryIcon = document.getElementById('attachmentCategoryIcon');
    const attachmentFiles = document.getElementById('attachmentFiles');
    const attachmentToggleArrow = attachmentCategoryIcon ? attachmentCategoryIcon.querySelector('.toggle-arrow') : null;

    if (attachmentCategoryIcon && attachmentFiles) {
        attachmentCategoryIcon.addEventListener('click', function() {
            attachmentFiles.classList.toggle('show');
            if (attachmentToggleArrow) {
                attachmentToggleArrow.style.transform = attachmentFiles.classList.contains('show') ? 'rotate(180deg)' : 'rotate(0deg)';
            }
        });
    }
});