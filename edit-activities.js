// Edit Activities Script
let activities = [];

// Load activities from bucket-list.js file
async function loadActivities() {
    return new Promise(async (resolve) => {
        // Always start with default activities
        activities = getDefaultActivities();
        
        // Try to load from localStorage first (user's saved edits)
        const saved = localStorage.getItem('activities_edit');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    activities = parsed;
                    console.log('Loaded', activities.length, 'activities from localStorage');
                }
            } catch (e) {
                console.error('Error parsing saved activities:', e);
            }
        }
        
        renderActivities();
        updateCount();
        resolve();
    });
}

// Get default activities (fallback)
function getDefaultActivities() {
    return [
        "Birlikte kahvaltı hazırlamak",
        "Gün batımını izlemek",
        "Gece yürüyüşüne çıkmak",
        "Birlikte film maratonu yapmak",
        "Diziye başlayıp bitirmek",
        "Piknik yapmak",
        "Yağmurda yürümek",
        "Birlikte yemek yapmak",
        "Birbirinize yemek yedirmek",
        "Kafe kafe gezmek",
        "Sokak lezzetleri denemek",
        "Birlikte kitap okumak",
        "Aynı kitabı okuyup tartışmak",
        "Birlikte müze gezmek",
        "Sergi gezmek",
        "Fotoğraf çekmeye çıkmak",
        "Birbirinizin fotoğrafını çekmek",
        "Evde mum ışığında akşam yemeği",
        "Oyun gecesi yapmak (kart, kutu oyunu)",
        "Birlikte video oyunu oynamak",
        "Birlikte spor yapmak",
        "Doğa yürüyüşüne çıkmak",
        "Kamp yapmak",
        "Yıldızları izlemek",
        "Playlist hazırlamak",
        "Birlikte şarkı söylemek",
        "Karaoke yapmak",
        "Dans etmek",
        "Evde mini parti yapmak",
        "Birlikte resim yapmak",
        "Boyama kitabı boyamak",
        "Birlikte şiir yazmak",
        "Mektup yazıp değiştirmek",
        "Birbirinize sürpriz notlar bırakmak",
        "Gelecek hayalleri kurmak",
        "Seyahat planı yapmak",
        "Günü plansız yaşamak",
        "Birlikte alışveriş yapmak",
        "Birbirinize kombin yapmak",
        "Aynı kıyafet renkleriyle giyinmek",
        "Birlikte kahve demlemek",
        "Farklı kahveler denemek",
        "Tatlı yapmak",
        "Tatlı turuna çıkmak",
        "Birlikte dondurma yemek",
        "Sokakta uzun uzun sohbet etmek",
        "Çocukluk anılarını anlatmak",
        "Birlikte podcast dinlemek",
        "Aynı anda gün doğumunu izlemek",
        "Sessizce yan yana oturmak",
        "Birlikte temizlik yapıp eğlenmek",
        "Evde battaniye kalesi kurmak",
        "Birlikte puzzle yapmak",
        "Legolarla bir şey inşa etmek",
        "Birlikte hayvan barınağına gitmek",
        "Sokak hayvanlarını beslemek",
        "Birlikte gönüllü bir işe katılmak",
        "Eski fotoğraflara bakmak",
        "Birlikte günlük tutmak",
        "Birlikte meditasyon yapmak",
        "Masaj yapmak",
        "Birlikte spa günü yapmak",
        "Birbirinize iltifat oyunu oynamak",
        "Soru-cevap oyunu oynamak",
        "\"İlklerimizi\" konuşmak",
        "Birlikte korku filmi izlemek",
        "Komedi filmiyle kahkaha atmak",
        "Aynı anda uyuyakalmak",
        "Birlikte sabah erken uyanmak",
        "Günü birlikte planlamak",
        "Birlikte yeni bir hobi denemek",
        "En sevdiğiniz anıyı canlandırmak",
        "Birlikte bisiklete binmek",
        "Sahilde yürümek",
        "Denize ayak sokmak",
        "Birlikte taş sektirmek",
        "Birbirinize lakap takmak",
        "Gelecekteki evinizi hayal etmek",
        "Birlikte \"ilk buluşmayı\" anmak",
        "Birlikte fotoğraf albümü yapmak",
        "Birlikte hedef listesi hazırlamak",
        "Hayal panosu (vision board) yapmak",
        "Birlikte yazı yazmak",
        "Aynı anda mesaj atıp okumak",
        "Birlikte sessiz bir kafede oturmak",
        "Birlikte günlüğe \"bugün\" yazmak",
        "Birlikte sokak müzisyenlerini dinlemek",
        "Birlikte tiyatroya gitmek",
        "Konser hayali kurmak",
        "Birlikte anı defteri yapmak",
        "Birlikte \"ilkler listesi\" hazırlamak",
        "Aynı şarkıyı kulaklıkla paylaşmak",
        "Birlikte ev hayvanı hayali kurmak",
        "Birlikte komik videolar izlemek",
        "Birbirinize ses kaydı bırakmak",
        "Birlikte sessiz bir yolculuk yapmak",
        "Aynı anda dilek tutmak",
        "Birlikte \"iyi ki\" listesi yapmak",
        "Birlikte yıldönümü planlamak",
        "Sadece sarılıp hiçbir şey yapmamak ❤️"
    ];
}

// Render activities list
function renderActivities() {
    const container = document.getElementById('activitiesListContainer');
    if (!container) {
        console.error('Container not found!');
        return;
    }
    
    container.innerHTML = '';
    
    if (!activities || activities.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Henüz aktivite eklenmemiş. Yukarıdan yeni aktivite ekleyebilirsiniz.</p>';
        return;
    }
    
    console.log('Rendering', activities.length, 'activities');
    
    activities.forEach((activity, index) => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.id = `activity-${index}`;
        
        item.innerHTML = `
            <div class="activity-number">${index + 1}</div>
            <div class="activity-text" id="text-${index}">${escapeHtml(activity)}</div>
            <div class="activity-actions">
                <button class="btn btn-edit" onclick="editActivity(${index})">Düzenle</button>
                <button class="btn btn-danger" onclick="deleteActivity(${index})">Sil</button>
            </div>
        `;
        
        container.appendChild(item);
    });
}

// Add new activity
function addActivity() {
    const input = document.getElementById('newActivityInput');
    const text = input.value.trim();
    
    if (text === '') {
        alert('Lütfen bir aktivite yazın!');
        return;
    }
    
    activities.push(text);
    input.value = '';
    renderActivities();
    updateCount();
    autoSave(); // Auto-save to localStorage
    showSuccess('Aktivite eklendi!');
}

// Edit activity
function editActivity(index) {
    const item = document.getElementById(`activity-${index}`);
    const textElement = document.getElementById(`text-${index}`);
    
    if (item.classList.contains('editing')) {
        // Save changes
        const input = item.querySelector('.activity-input');
        const newText = input.value.trim();
        
        if (newText === '') {
            alert('Aktivite boş olamaz!');
            return;
        }
        
        activities[index] = newText;
        item.classList.remove('editing');
        renderActivities();
        updateCount();
        autoSave(); // Auto-save to localStorage
        showSuccess('Aktivite güncellendi!');
    } else {
        // Enter edit mode
        item.classList.add('editing');
        const currentText = activities[index];
        textElement.innerHTML = `<input type="text" class="activity-input" value="${escapeHtml(currentText)}" onkeypress="if(event.key==='Enter') editActivity(${index})">`;
        const input = textElement.querySelector('.activity-input');
        input.focus();
        input.select();
    }
}

// Delete activity
function deleteActivity(index) {
    if (confirm(`"${activities[index]}" aktivitesini silmek istediğinize emin misiniz?`)) {
        activities.splice(index, 1);
        renderActivities();
        updateCount();
        autoSave(); // Auto-save to localStorage
        showSuccess('Aktivite silindi!');
    }
}

// Update activity count
function updateCount() {
    document.getElementById('activityCount').textContent = activities.length;
}

// Save to localStorage automatically
function autoSave() {
    localStorage.setItem('activities_edit', JSON.stringify(activities));
}

// Load from localStorage (kept for compatibility)
function loadFromLocalStorage() {
    const saved = localStorage.getItem('activities_edit');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                activities = parsed;
                renderActivities();
                updateCount();
                return true;
            }
        } catch (e) {
            console.error('Error loading from localStorage:', e);
        }
    }
    return false;
}

// Save all changes to bucket-list.js file
async function saveAllChanges() {
    if (activities.length === 0) {
        alert('Kaydedilecek aktivite yok!');
        return;
    }
    
    // Create the activities array string
    const activitiesString = activities.map(activity => {
        // Escape quotes and wrap in quotes
        const escaped = activity.replace(/"/g, '\\"').replace(/\n/g, '\\n');
        return `    "${escaped}"`;
    }).join(',\n');
    
    const fileContent = `// Bucket List Activities
const activities = [
${activitiesString}
];

// LocalStorage key
const STORAGE_KEY = 'bucketListCompleted';

// Initialize bucket list
function initBucketList() {
    const bucketListContainer = document.getElementById('bucketList');
    const completedCountEl = document.getElementById('completedCount');
    const totalCountEl = document.getElementById('totalCount');
    
    // Get completed activities from localStorage
    const completed = getCompletedActivities();
    
    // Update total count
    totalCountEl.textContent = activities.length;
    
    // Create activity items
    activities.forEach((activity, index) => {
        const item = createBucketItem(activity, index + 1, completed.includes(index));
        bucketListContainer.appendChild(item);
    });
    
    // Update completed count
    updateCompletedCount();
}

// Create a bucket list item
function createBucketItem(activity, number, isCompleted) {
    const item = document.createElement('div');
    item.className = \`bucket-item \${isCompleted ? 'completed' : ''}\`;
    item.dataset.index = number - 1;
    
    const checkbox = document.createElement('div');
    checkbox.className = 'bucket-checkbox';
    
    const text = document.createElement('div');
    text.className = 'bucket-item-text';
    text.textContent = activity;
    
    const numberBadge = document.createElement('div');
    numberBadge.className = 'bucket-item-number';
    numberBadge.textContent = number;
    
    item.appendChild(checkbox);
    item.appendChild(text);
    item.appendChild(numberBadge);
    
    // Add click event
    item.addEventListener('click', function() {
        toggleActivity(this.dataset.index);
    });
    
    return item;
}

// Toggle activity completion
function toggleActivity(index) {
    const completed = getCompletedActivities();
    const itemIndex = parseInt(index);
    
    if (completed.includes(itemIndex)) {
        // Remove from completed
        completed.splice(completed.indexOf(itemIndex), 1);
    } else {
        // Add to completed
        completed.push(itemIndex);
        // Create heart animation
        createCompletionHeart();
    }
    
    // Save to localStorage
    saveCompletedActivities(completed);
    
    // Update UI
    updateBucketItem(itemIndex, completed.includes(itemIndex));
    updateCompletedCount();
}

// Update bucket item UI
function updateBucketItem(index, isCompleted) {
    const items = document.querySelectorAll('.bucket-item');
    const item = items[index];
    
    if (item) {
        if (isCompleted) {
            item.classList.add('completed');
        } else {
            item.classList.remove('completed');
        }
    }
}

// Update completed count
function updateCompletedCount() {
    const completed = getCompletedActivities();
    const completedCountEl = document.getElementById('completedCount');
    completedCountEl.textContent = completed.length;
}

// Get completed activities from localStorage
function getCompletedActivities() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    return [];
}

// Save completed activities to localStorage
function saveCompletedActivities(completed) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
}

// Create completion heart animation
function createCompletionHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = '50%';
    heart.style.top = '50%';
    heart.style.transform = 'translate(-50%, -50%)';
    heart.style.fontSize = '60px';
    heart.style.zIndex = '10001';
    heart.style.pointerEvents = 'none';
    heart.style.animation = 'completionHeart 1s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// Add completion heart animation
const style = document.createElement('style');
style.textContent = \`
    @keyframes completionHeart {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(1) translateY(-100px);
            opacity: 0;
        }
    }
\`;
document.head.appendChild(style);

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('bucketList')) {
        initBucketList();
    }
});
`;

    // Show file content in a modal for easy copying
    showFileContentModal(fileContent);
    
    // Also try to download
    try {
        const blob = new Blob([fileContent], { type: 'text/javascript;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'bucket-list.js';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showSuccess('Dosya indirildi! Ayrıca kopyalama için metin kutusu açıldı.');
    } catch (error) {
        console.error('Download error:', error);
        showSuccess('Dosya indirilemedi ama kopyalama için metin kutusu açıldı.');
    }
}


// Initialize bucket list
function initBucketList() {
    const bucketListContainer = document.getElementById('bucketList');
    const completedCountEl = document.getElementById('completedCount');
    const totalCountEl = document.getElementById('totalCount');
    
    // Get completed activities from localStorage
    const completed = getCompletedActivities();
    
    // Update total count
    totalCountEl.textContent = activities.length;
    
    // Create activity items
    activities.forEach((activity, index) => {
        const item = createBucketItem(activity, index + 1, completed.includes(index));
        bucketListContainer.appendChild(item);
    });
    
    // Update completed count
    updateCompletedCount();
}

// Create a bucket list item
function createBucketItem(activity, number, isCompleted) {
    const item = document.createElement('div');
    item.className = \`bucket-item \${isCompleted ? 'completed' : ''}\`;
    item.dataset.index = number - 1;
    
    const checkbox = document.createElement('div');
    checkbox.className = 'bucket-checkbox';
    
    const text = document.createElement('div');
    text.className = 'bucket-item-text';
    text.textContent = activity;
    
    const numberBadge = document.createElement('div');
    numberBadge.className = 'bucket-item-number';
    numberBadge.textContent = number;
    
    item.appendChild(checkbox);
    item.appendChild(text);
    item.appendChild(numberBadge);
    
    // Add click event
    item.addEventListener('click', function() {
        toggleActivity(this.dataset.index);
    });
    
    return item;
}

// Toggle activity completion
function toggleActivity(index) {
    const completed = getCompletedActivities();
    const itemIndex = parseInt(index);
    
    if (completed.includes(itemIndex)) {
        // Remove from completed
        completed.splice(completed.indexOf(itemIndex), 1);
    } else {
        // Add to completed
        completed.push(itemIndex);
        // Create heart animation
        createCompletionHeart();
    }
    
    // Save to localStorage
    saveCompletedActivities(completed);
    
    // Update UI
    updateBucketItem(itemIndex, completed.includes(itemIndex));
    updateCompletedCount();
}

// Update bucket item UI
function updateBucketItem(index, isCompleted) {
    const items = document.querySelectorAll('.bucket-item');
    const item = items[index];
    
    if (item) {
        if (isCompleted) {
            item.classList.add('completed');
        } else {
            item.classList.remove('completed');
        }
    }
}

// Update completed count
function updateCompletedCount() {
    const completed = getCompletedActivities();
    const completedCountEl = document.getElementById('completedCount');
    completedCountEl.textContent = completed.length;
}

// Get completed activities from localStorage
function getCompletedActivities() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    return [];
}

// Save completed activities to localStorage
function saveCompletedActivities(completed) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
}

// Create completion heart animation
function createCompletionHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = '50%';
    heart.style.top = '50%';
    heart.style.transform = 'translate(-50%, -50%)';
    heart.style.fontSize = '60px';
    heart.style.zIndex = '10001';
    heart.style.pointerEvents = 'none';
    heart.style.animation = 'completionHeart 1s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// Add completion heart animation
const style = document.createElement('style');
style.textContent = \`
    @keyframes completionHeart {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(1) translateY(-100px);
            opacity: 0;
        }
    }
\`;
document.head.appendChild(style);

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('bucketList')) {
        initBucketList();
    }
});
`;

}

// Show file content in modal for copying (not used anymore, but kept for reference)
function showFileContentModal(content) {
    // Remove existing modal if any
    const existingModal = document.getElementById('fileContentModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.id = 'fileContentModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        padding: 30px;
        max-width: 800px;
        width: 100%;
        max-height: 90vh;
        overflow: auto;
        position: relative;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;
    
    const title = document.createElement('h2');
    title.textContent = 'bucket-list.js Dosya İçeriği';
    title.style.cssText = 'color: #667eea; margin-bottom: 15px; font-size: 1.5rem;';
    
    const instructions = document.createElement('p');
    instructions.innerHTML = '<strong>Talimatlar:</strong><br>1. Aşağıdaki tüm metni seçin (Ctrl+A)<br>2. Kopyalayın (Ctrl+C)<br>3. bucket-list.js dosyasını açın<br>4. Tüm içeriği silin ve yapıştırın (Ctrl+V)<br>5. Dosyayı kaydedin';
    instructions.style.cssText = 'color: #666; margin-bottom: 20px; line-height: 1.8; background: #f5f5f5; padding: 15px; border-radius: 10px;';
    
    const textarea = document.createElement('textarea');
    textarea.value = content;
    textarea.style.cssText = `
        width: 100%;
        height: 400px;
        padding: 15px;
        border: 2px solid #ff6b9d;
        border-radius: 10px;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        resize: vertical;
        box-sizing: border-box;
    `;
    textarea.readOnly = true;
    textarea.onclick = function() {
        this.select();
    };
    
    const buttonContainer = document.createElement('div');
    buttonContainer.style.cssText = 'display: flex; gap: 10px; margin-top: 20px;';
    
    const copyBtn = document.createElement('button');
    copyBtn.textContent = '📋 Tümünü Kopyala';
    copyBtn.className = 'btn btn-primary';
    copyBtn.onclick = function() {
        textarea.select();
        document.execCommand('copy');
        showSuccess('Kopyalandı! Şimdi bucket-list.js dosyasına yapıştırabilirsiniz.');
    };
    
    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕ Kapat';
    closeBtn.className = 'btn btn-danger';
    closeBtn.onclick = function() {
        modal.remove();
    };
    
    buttonContainer.appendChild(copyBtn);
    buttonContainer.appendChild(closeBtn);
    
    modalContent.appendChild(title);
    modalContent.appendChild(instructions);
    modalContent.appendChild(textarea);
    modalContent.appendChild(buttonContainer);
    modal.appendChild(modalContent);
    
    // Close on outside click
    modal.onclick = function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    };
    
    // Close on ESC key
    const escHandler = function(e) {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);
    
    document.body.appendChild(modal);
    textarea.focus();
    textarea.select();
}

// Show success message
function showSuccess(message) {
    const successEl = document.getElementById('successMessage');
    successEl.textContent = '✅ ' + message;
    successEl.classList.add('show');
    
    setTimeout(() => {
        successEl.classList.remove('show');
    }, 3000);
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize activities immediately (kept for compatibility)
function initializeActivities() {
    activities = getDefaultActivities();
    renderActivities();
    updateCount();
}

// Load activities when page loads - SIMPLE VERSION
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, loading activities...');
    
    // DIRECTLY load default activities
    activities = getDefaultActivities();
    console.log('Loaded', activities.length, 'default activities');
    
    // Render immediately
    setTimeout(() => {
        renderActivities();
        updateCount();
        console.log('Activities rendered!');
    }, 100);
    
    // Allow Enter key to add activity
    const input = document.getElementById('newActivityInput');
    if (input) {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addActivity();
            }
        });
    }
});

// Also try on window load as backup
window.addEventListener('load', () => {
    if (activities.length === 0) {
        console.log('Window loaded, activities still empty, loading defaults...');
        activities = getDefaultActivities();
        renderActivities();
        updateCount();
    }
});

