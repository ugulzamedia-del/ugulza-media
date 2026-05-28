document.addEventListener('DOMContentLoaded', () => {
    // If you create a Google Form for leads, paste its public URL here.
    // Example: https://docs.google.com/forms/d/e/<FORM_ID>/viewform
    const GOOGLE_FORM_URL = '';

    // 1. Intersection Observer for Scroll Reveal Animation (Professional touch)
    const revealElements = document.querySelectorAll('.reveal');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });


    // 2. Dynamic Ad Loading (Simulating API call)
    const adsContainer = document.getElementById('adsContainer');
    if (adsContainer) {
        const adData = [
            { title: "SEO-продвижение", description: "Повышение видимости в поисковиках.", link: "#" },
            { title: "Таргетированная реклама", description: "Привлечение целевой аудитории через соцсети.", link: "#" },
            { title: "Контекстная реклама", description: "Быстрый трафик по горячим запросам.", link: "#" }
        ];

        const renderAdCard = (ad) => `
            <div class="card ad-card">
                <h4>${ad.title}</h4>
                <p>${ad.description}</p>
                <a href="${ad.link}" class="btn btn-secondary" style="background-color: var(--secondary-color); color: white;">Подробнее</a>
            </div>
        `;

        adsContainer.innerHTML = adData.map(renderAdCard).join('');
    }


    // 3. Form Submission Handling (Lead Generation)
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const msg = document.getElementById('msg').value;

            // Simple client-side validation/feedback
            if (!name || !phone) {
                alert("Пожалуйста, заполните все обязательные поля (Имя и Телефон).");
                return;
            }

            const formMessage = document.getElementById('formMessage');
            if (formMessage) formMessage.textContent = '';

            // Static-hosting friendly lead capture:
            // - Preferred: send user to Google Form (reliable, no backend needed).
            // - Fallback: open a pre-filled email (mailto) to ugulzamedia@gmail.com.
            if (GOOGLE_FORM_URL) {
                window.open(GOOGLE_FORM_URL, '_blank', 'noopener,noreferrer');
                if (formMessage) {
                    formMessage.innerHTML = '<p style="color: var(--secondary-color); font-weight: 600;">Открылось окно с формой — заполните и отправьте заявку.</p>';
                }
                leadForm.reset();
                return;
            }

            const subject = encodeURIComponent('Заявка с сайта Ugulza Media');
            const body = encodeURIComponent(
                `Имя: ${name}\nТелефон: ${phone}\nСообщение: ${msg || '-'}\nСтраница: ${location.href}\n`
            );

            window.location.href = `mailto:ugulzamedia@gmail.com?subject=${subject}&body=${body}`;
            if (formMessage) {
                formMessage.innerHTML = '<p style="color: var(--secondary-color); font-weight: 600;">Открылось письмо — нажмите «Отправить».</p>';
            }
        });
    }
});
