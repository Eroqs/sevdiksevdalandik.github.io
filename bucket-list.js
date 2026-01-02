// Bucket List Activities
const activities = [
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
    item.className = `bucket-item ${isCompleted ? 'completed' : ''}`;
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
style.textContent = `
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
`;
document.head.appendChild(style);

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('bucketList')) {
        initBucketList();
    }
});

