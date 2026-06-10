// --- 1. REQUIREMENT: DISPLAY CURRENT DATE & TIME CONTINUOUSLY VIA JAVASCRIPT ---
function updateAcademicClock() {
    const clockElements = document.querySelectorAll('#live-clock');
    if (clockElements.length === 0) return;

    const now = new Date();
    // Premium university localization formatting rules matching DU sample standard
    const options = { 
        year: 'numeric', month: 'short', day: 'numeric', 
        hour: '2-digit', minute: '2-digit', second: '2-digit',
        hour12: true 
    };
    const formattedDateTime = now.toLocaleDateString('en-US', options);
    
    clockElements.forEach(element => {
        element.textContent = `⏰ Portal Time: ${formattedDateTime}`;
    });
}
setInterval(updateAcademicClock, 1000);
document.addEventListener('DOMContentLoaded', updateAcademicClock);


// --- 2. REQUIREMENT: INTERACTIVE TRACK MATCHMAKER QUIZ LOGIC ---
function runCollegeMatchmaker() {
    const era = document.getElementById('era-preference').value;
    const skill = document.getElementById('skill-focus').value;
    const resource = document.getElementById('resource-style').value;
    const resultDiv = document.getElementById('quiz-result');

    if (!resultDiv) return;
    resultDiv.classList.remove('hidden', 'bg-blue-50', 'text-blue-900', 'border-blue-200');
    
    let recommendation = "";
    
    // Processing strategic diagnosis logic matrix
    if (era === "classical") {
        if (skill === "analytical") {
            recommendation = "📜 Shakespearean Hermeneutics & Philological Research Track (Seminar Intensive)";
        } else {
            recommendation = "🎭 Romanticism Poetry & Classical Drama Adaptation Production Stream";
        }
    } else {
        if (resource === "library") {
            recommendation = "🌐 Post-Colonial Diasporic Fiction & Global Comparative Monograph Studies";
        } else {
            recommendation = "✍️ Practical Rhetoric, Creative Writing, Media Communications & ELT Practicum";
        }
    }

    resultDiv.textContent = `🎯 Verified Stream Diagnosis: ${recommendation}`;
    resultDiv.classList.add('bg-blue-50', 'text-blue-900', 'border-blue-200');
}


// --- 3. REQUIREMENT: ADD TO CART WITH OPTIONAL ADD-ONS EXTENSIONS ---
function triggerAddToAcademicCart() {
    const guideAddon = document.getElementById('addon-guide')?.checked;
    const journalAddon = document.getElementById('addon-journal')?.checked;
    const popup = document.getElementById('cart-popup');
    const desc = document.getElementById('cart-item-desc');

    if (!popup) return;

    let variations = [];
    if (guideAddon) variations.push("Terminology Guide");
    if (journalAddon) variations.push("Cambridge Criticism Journal");

    let finalLog = "Assigned 1x Shakespeare Folio Pack";
    if (variations.length > 0) {
        finalLog += ` accompanied with supplemental assets: [${variations.join(' & ')}].`;
    } else {
        finalLog += " with zero supplementary items chosen.";
    }

    desc.textContent = finalLog;
    // Slide popup smoothly into focus frame layout
    popup.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
}

function closeCartPopup() {
    const popup = document.getElementById('cart-popup');
    if (popup) popup.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
}


// --- 4. REQUIREMENT: POPUP CONFIRMATION WINDOW UPON FORM SUBMISSION ---
function handleCollegeFormSubmit(event) {
    event.preventDefault(); // Halt standard structural window reload
    const modal = document.getElementById('modal-overlay');
    if (modal) modal.classList.remove('hidden');
}

function closeCollegeModal() {
    const modal = document.getElementById('modal-overlay');
    if (modal) modal.classList.add('hidden');
    document.getElementById('contact-form')?.reset(); // Clean slate flush
}


// --- 5. REQUIREMENT: LIVE CHAT WIDGET SYSTEM LOGIC ---
function toggleCollegeChatWindow() {
    const windowDiv = document.getElementById('chat-window');
    if (windowDiv) {
        windowDiv.classList.toggle('hidden');
        windowDiv.classList.toggle('flex');
    }
}

function sendCollegeChatMessage() {
    const input = document.getElementById('chat-input');
    const container = document.getElementById('chat-messages');
    
    if (!input || !container || input.value.trim() === "") return;

    // Build incoming user communication layout
    const userBubble = document.createElement('div');
    userBubble.className = "bg-blue-900 text-white p-2 rounded rounded-tr-none max-w-[85%] ml-auto text-right mb-1.5 shadow-xs";
    userBubble.textContent = input.value;
    container.appendChild(userBubble);
    
    const contextText = input.value.toLowerCase();
    input.value = ""; // Flush buffer immediately
    
    // Simulate real university network latency reaction response
    setTimeout(() => {
        const specialistBubble = document.createElement('div');
        specialistBubble.className = "bg-gray-100 text-gray-800 p-2 rounded rounded-tl-none max-w-[85%] mb-1.5 shadow-xs leading-relaxed";
        
        if (contextText.includes('exam') || contextText.includes('routine') || contextText.includes('schedule')) {
            specialistBubble.textContent = "📅 The undergraduate examination routine schedule manifests on the central bulletin board strip daily. Midterms launch next Sunday!";
        } else if (contextText.includes('book') || contextText.includes('library') || contextText.includes('reserve')) {
            specialistBubble.textContent = "📚 Present your official college barcode token to the desk to retrieve physical volumes. Or pre-reserve via the 'Seminar Library' portal module links!";
        } else {
            specialistBubble.textContent = "🏛️ Acknowledged. Your request is logged into our desk registry. We advise filing a formal ticket via the Contact Admissions Form for complex processing.";
        }
        
        container.appendChild(specialistBubble);
        container.scrollTop = container.scrollHeight; // Anchor viewing pane downwards
    }, 800);
}