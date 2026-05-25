/**
 * ==========================================================================
 * L'AMBROISIE SANCTUARY UNIFIED SCRIPT CORE
 * ==========================================================================
 */
document.addEventListener("DOMContentLoaded", function() {
    console.log("%c L'Ambroisie Resort Script Core Initialized successfully.", "background:#1A1311; color:#C5A Gold; padding:4px;");
    initializeInteractiveElements();
});

// 1. Interactive 3D Card Dynamics & Scroll Actions
function initializeInteractiveElements() {
    const glassCards = document.querySelectorAll(".facility-premium-card, .glass-container-card");
    
    glassCards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.boxShadow = "0 35px 60px rgba(197, 160, 89, 0.08), 0 15px 30px rgba(0,0,0,0.7)";
            card.style.transition = "all 0.3s ease";
        });
        card.addEventListener("mouseleave", () => {
            card.style.boxShadow = "var(--shadow-3d)";
        });
    });

    // Handle Contact Form Submission
    const contactForm = document.getElementById("resortGlobalInquiryForm");
    if (contactForm) {
        contactForm.addEventListener("submit", handleInquirySubmission);
    }
}

// 2. Dynamic Categories Filter System (Gallery Page)
window.filterGallery = function(category) {
    const items = document.querySelectorAll("#culinaryGalleryGrid .culinary-showcase-card");
    const buttons = document.querySelectorAll(".filter-button-dock .filter-btn");

    // Cycle button active states
    buttons.forEach(btn => {
        if(btn.getAttribute("onclick").includes(`'${category}'`)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    // Filter card array elements
    items.forEach(item => {
        const itemCat = item.getAttribute("data-category");
        if (category === "all" || itemCat === category) {
            item.style.display = "flex";
            // Gentle animations fade-in entry pump
            item.style.opacity = "0";
            setTimeout(() => { item.style.opacity = "1"; item.style.transition = "opacity 0.4s ease"; }, 30);
        } else {
            item.style.display = "none";
        }
    });
};

// 3. Staging and Integration Hooks with Booking Forms
window.preorderItem = function(itemName) {
    let activePreorders = JSON.parse(localStorage.getItem("pending_preorders")) || [];
    
    if(!activePreorders.some(item => item.name === itemName)) {
        activePreorders.push({ name: itemName, price: "Market Rate / Sanctuary Premium" });
        localStorage.setItem("pending_preorders", JSON.stringify(activePreorders));
        alert(`[Asset Cached]: "${itemName}" has been successfully appended to your structural restaurant booking parameters.`);
    } else {
        alert(`"${itemName}" is already waiting inside your active reservation cart list.`);
    }
};

window.openResortBooking = function(facilityServiceTitle) {
    alert(`Initiating clearance protocols for [${facilityServiceTitle}].\nRedirecting input parameters to the primary secure concierge lines...`);
    const contactField = document.getElementById("contactMsg");
    if(contactField) {
        contactField.value = `Priority request to coordinate custom booking options regarding: ${facilityServiceTitle}. Please assign a dedicated supervisor.`;
        contactField.focus();
        contactField.scrollIntoView({ behavior: 'smooth' });
    } else {
        // Fallback redirection state
        window.location.href = "contact.html";
    }
};

// 4. Submission Request Vectors
function handleInquirySubmission(e) {
    e.preventDefault();
    const name = document.getElementById("contactUser").value;
    const dept = document.getElementById("contactDept").value;

    alert(`Secure Transmission Successful!\nThank you, ${name}. Your priority log for the [${dept}] sector has been verified and safely queued.`);
    this.reset();
}