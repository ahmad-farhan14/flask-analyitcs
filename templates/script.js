// --- View Switching Logic ---
function switchView(viewName) {
    var homeSection = document.getElementById('section-home');
    var visSection = document.getElementById('section-visualisasi');
    var expSection = document.getElementById('section-eksplorasi');

    var btnHome = document.getElementById('btn-home');
    var btnVis = document.getElementById('btn-vis');
    var btnExp = document.getElementById('btn-exp');

    // Define styles for active and inactive states
    var activeClass = "bg-white text-black shadow-lg hover:shadow-xl transform hover:scale-105";
    var inactiveClass = "bg-transparent text-white border border-white/30 hover:bg-white/10";

    // Helper functions
    function resetButton(btn) {
        if (btn) btn.className = "px-6 py-4 rounded-lg font-semibold transition-all backdrop-blur-sm " + inactiveClass;
    }
    function setActiveButton(btn) {
        if (btn) btn.className = "px-6 py-4 rounded-lg font-bold transition-all " + activeClass;
    }

    // Hide all sections first 
    homeSection.classList.add('hidden-section');
    homeSection.classList.remove('visible-section');

    visSection.classList.add('hidden-section');
    visSection.classList.remove('visible-section');

    expSection.classList.add('hidden-section');
    expSection.classList.remove('visible-section');

    // Reset all buttons
    resetButton(btnHome);
    resetButton(btnVis);
    resetButton(btnExp);

    // Logic to show selected section
    if (viewName === 'home') {
        homeSection.classList.remove('hidden-section');
        homeSection.classList.add('visible-section');
        setActiveButton(btnHome);
        // document.getElementById('data-summary').scrollIntoView({ behavior: 'smooth' });

    } else if (viewName === 'visualisasi') {
        visSection.classList.remove('hidden-section');
        visSection.classList.add('visible-section');
        setActiveButton(btnVis);

    } else if (viewName === 'eksplorasi') {
        expSection.classList.remove('hidden-section');
        expSection.classList.add('visible-section');
        setActiveButton(btnExp);
    }
}

// --- Sticky Header Scroll Effect ---
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('main-navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled');
    } else {
        navbar.classList.remove('nav-scrolled');
    }
});

// --- Scroll To Top Function ---
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
