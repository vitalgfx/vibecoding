// Language Switching Logic
const content = {
    ur: {
        title: "ایم ٹی موبائلز پارٹس اور ٹولز",
        desc: "بہترین کوالٹی کے موبائل پارٹس اور پروفیشنل ٹولز کے لیے آپ کا قابلِ اعتماد مرکز۔ ہم فراہم کرتے ہیں معیاری مصنوعات جو آپ کے کام کو بنائے آسان اور پائیدار۔"
    },
    en: {
        title: "MT Mobiles Parts & Tools",
        desc: "Your trusted center for high-quality mobile parts and professional tools. We provide premium products to make your work easier and more durable."
    }
};

function setLanguage(lang) {
    document.getElementById('hero-title').textContent = content[lang].title;
    document.getElementById('hero-desc').textContent = content[lang].desc;
    
    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if(btn.textContent.toLowerCase() === lang || (lang === 'ur' && btn.textContent === 'اردو')) {
            btn.classList.add('active');
        }
    });

    // Toggle RTL/LTR
    document.documentElement.dir = (lang === 'ur') ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
}

// Scroll Reveal Animation
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);

// Trigger reveal on load
document.addEventListener("DOMContentLoaded", () => {
    reveal();
    
    // Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Simple Form Submission Placeholder
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('آپ کا پیغام موصول ہو گیا ہے۔ ہم جلد آپ سے رابطہ کریں گے۔');
            contactForm.reset();
        });
    }
});
