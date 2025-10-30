// Navigation mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fermer le menu mobile quand on clique sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
}

// Navigation sticky avec effet de transparence
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    }
});

// Smooth scrolling pour les liens de navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Ajustement pour la navbar fixe
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Animation des éléments au scroll
if (typeof IntersectionObserver !== 'undefined') {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer les cartes et sections
    document.querySelectorAll('.objectif-card, .membre-card, .axe-card, .stat').forEach(card => {
        if (card) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        }
    });
}

// Fonction pour ouvrir le modal de don
function openDonModal() {
    try {
        const modal = document.getElementById('donModal');
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        } else {
            console.error('Modal de don non trouvé');
        }
    } catch (error) {
        console.error('Erreur lors de l\'ouverture du modal de don:', error);
    }
}

// Fonction pour fermer le modal de don
function closeDonModal() {
    const modal = document.getElementById('donModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Fonction pour ouvrir le modal de bénévolat
function openVolunteerModal() {
    const modal = document.getElementById('volunteerModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Fonction pour fermer le modal de bénévolat
function closeVolunteerModal() {
    const modal = document.getElementById('volunteerModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Fonction pour scroller vers la section contact
function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        setTimeout(() => {
            const offsetTop = contactSection.offsetTop - 70; // Ajustement pour la navbar fixe
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }, 300); // Petit délai pour permettre la fermeture de la modal
    }
}

// Fonction pour ouvrir le modal d'image
function openImageModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Fonction pour fermer le modal d'image
function closeImageModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Fonction pour afficher l'indice de zoom
function showZoomHint() {
    const hint = document.getElementById('zoomHint');
    if (hint) {
        hint.style.opacity = '1';
    }
}

// Fonction pour masquer l'indice de zoom
function hideZoomHint() {
    const hint = document.getElementById('zoomHint');
    if (hint) {
        hint.style.opacity = '0';
    }
}

// Fermer les modals en cliquant à l'extérieur
window.addEventListener('click', (event) => {
    const donModal = document.getElementById('donModal');
    const volunteerModal = document.getElementById('volunteerModal');
    const imageModal = document.getElementById('imageModal');
    
    if (event.target === donModal) {
        closeDonModal();
    }
    if (event.target === volunteerModal) {
        closeVolunteerModal();
    }
    if (event.target === imageModal) {
        closeImageModal();
    }
});

// Fermer les modals avec la touche Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeDonModal();
        closeVolunteerModal();
        closeImageModal();
    }
});

// Initialisation d'EmailJS
(function() {
    emailjs.init("7IXx9bRi41_EXiYzF");
})();

// Gestion du formulaire de contact
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupération des données du formulaire
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Validation basique
        if (!name || !email || !subject || !message) {
            showNotification('Veuillez remplir tous les champs', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Veuillez entrer une adresse email valide', 'error');
            return;
        }
        
        // Préparation des données pour EmailJS
        const templateParams = {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message
        };
        
        // Bouton de soumission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span class="loading"></span> Envoi en cours...';
        submitBtn.disabled = true;
        
        // Vérification de la disponibilité d'EmailJS
        if (typeof emailjs === 'undefined') {
            showNotification('Service d\'envoi d\'email non disponible. Veuillez réessayer plus tard.', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
        }

        // Envoi de l'email via EmailJS
        emailjs.send('service_f539mo8', 'template_diiji77', templateParams)
            .then(function(response) {
                console.log('Email envoyé avec succès!', response.status, response.text);
                showNotification('Message envoyé avec succès ! Nous vous répondrons bientôt.', 'success');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, function(error) {
                console.error('Erreur lors de l\'envoi:', error);
                console.log('Détails de l\'erreur:', JSON.stringify(error));
                
                // Message d'erreur plus informatif
                let errorMessage = 'Erreur lors de l\'envoi du message.';
                if (error.status === 400) {
                    errorMessage = 'Configuration EmailJS incorrecte. Vérifiez les IDs.';
                } else if (error.status === 401) {
                    errorMessage = 'Clé API EmailJS invalide.';
                } else if (error.status === 403) {
                    errorMessage = 'Service Gmail non autorisé. Vérifiez les permissions.';
                }
                
                showNotification(errorMessage, 'error');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
    });
}

// Gestion du formulaire de bénévolat
const volunteerForm = document.getElementById('volunteerForm');
if (volunteerForm) {
    volunteerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(volunteerForm);
        const name = formData.get('volunteerName');
        const email = formData.get('volunteerEmail');
        const message = formData.get('volunteerMessage');
        
        if (!name || !email) {
            showNotification('Veuillez remplir tous les champs obligatoires', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Veuillez entrer une adresse email valide', 'error');
            return;
        }
        
        // Préparation des données pour EmailJS
        const templateParams = {
            from_name: name,
            from_email: email,
            subject: `Candidature bénévole - ${name}`,
            message: `Candidature bénévole de: ${name}\n\nMotivation:\n${message || 'Aucune motivation fournie'}\n\nEmail: ${email}`
        };
        
        const submitBtn = volunteerForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span class="loading"></span> Envoi en cours...';
        submitBtn.disabled = true;
        
        // Envoi de l'email via EmailJS
        emailjs.send('service_f539mo8', 'template_diiji77', templateParams)
            .then(function(response) {
                console.log('Candidature envoyée avec succès!', response.status, response.text);
                showNotification('Candidature envoyée ! Merci pour votre engagement.', 'success');
                volunteerForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                closeVolunteerModal();
            }, function(error) {
                console.error('Erreur lors de l\'envoi:', error);
                showNotification('Erreur lors de l\'envoi de la candidature. Veuillez réessayer.', 'error');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
    });
}

// Fonction de validation d'email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Système de notifications
function showNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Styles pour la notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 3000;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto-suppression après 5 secondes
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Animation des statistiques au scroll
const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = counter.textContent;
        if (target && !isNaN(target)) {
            const increment = target / 50;
            let current = 0;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 30);
        }
    });
};

// Observer pour les statistiques
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.histoire-stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Effet parallaxe léger pour la section hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-placeholder');
    const heroSection = document.querySelector('.hero');
    
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
    
    // Effet parallaxe pour l'image de fond
    if (heroSection) {
        heroSection.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    }
});

// Gestion des boutons de don (sauf les liens)
document.querySelectorAll('.don-option .btn').forEach(btn => {
    // Ignorer les éléments qui sont des liens (comme Ulule)
    if (btn.tagName === 'A') {
        return; // Laisser le lien fonctionner naturellement
    }
    
    btn.addEventListener('click', function(e) {
        const option = this.closest('.don-option').querySelector('h4').textContent;
        
        // Ne pas afficher de notification pour "Don en nature" et "Ulule"
        if (option !== 'Ulule' && option !== 'Don en nature') {
            showNotification(`Redirection vers ${option}...`, 'info');
            // Simulation pour les autres options
            setTimeout(() => {
                showNotification('Fonctionnalité de don en cours de développement', 'info');
            }, 1000);
        }
    });
});

// Gestion des informations Mobile Money (copier les infos)
document.querySelectorAll('.mobile-money-info').forEach(info => {
    info.addEventListener('click', function() {
        const text = this.textContent;
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Informations copiées dans le presse-papiers', 'success');
        }).catch(() => {
            showNotification('Sélectionnez et copiez les informations manuellement', 'info');
        });
    });
});

// Animation de frappe pour le titre principal
const typeWriter = (element, text, speed = 100) => {
    let i = 0;
    element.innerHTML = '';
    const timer = setInterval(() => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, speed);
};

// Appliquer l'effet de frappe au chargement de la page
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 150);
    }
});

// Gestion du thème sombre (optionnel)
const toggleTheme = () => {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
};

// Charger le thème sauvegardé
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
}

// Ajouter des styles pour les animations CSS
const addAnimationStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 0;
            margin-left: auto;
        }
        
        .notification-close:hover {
            opacity: 0.8;
        }
        
        .dark-theme {
            background: #1a1a1a;
            color: #ffffff;
        }
        
        .dark-theme .navbar {
            background: rgba(26, 26, 26, 0.95);
        }
        
        .dark-theme .section {
            background: #1a1a1a;
        }
        
        .dark-theme .bg-light {
            background: #2d2d2d;
        }
        
        .dark-theme .objectif-card,
        .dark-theme .membre-card,
        .dark-theme .axe-card,
        .dark-theme .stat {
            background: #2d2d2d;
            color: #ffffff;
        }
    `;
    document.head.appendChild(style);
};

// Initialiser les styles d'animation
addAnimationStyles();

// Gestion de la performance - lazy loading des images
const lazyLoadImages = () => {
    try {
        // Vérifier si IntersectionObserver est disponible
        if (typeof IntersectionObserver === 'undefined') {
            console.warn('IntersectionObserver non supporté, chargement différé des images désactivé');
            return;
        }
        
        const images = document.querySelectorAll('img[data-src]');
        
        // Si aucune image avec data-src, ne rien faire
        if (images.length === 0) {
            return;
        }
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        images.forEach(img => {
            if (img) {
                imageObserver.observe(img);
            }
        });
    } catch (error) {
        console.warn('Erreur lors de l\'initialisation du lazy loading:', error);
    }
};

// Initialiser le lazy loading après le chargement du DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', lazyLoadImages);
} else {
    lazyLoadImages();
}

// Gestion des erreurs JavaScript
window.addEventListener('error', (event) => {
    // Ignorer les erreurs null ou sans message (souvent des problèmes mineurs)
    if (!event.error && !event.message) {
        return;
    }
    
    // Afficher seulement les erreurs significatives dans la console
    if (event.error) {
        console.error('Erreur JavaScript:', event.error);
    } else if (event.message) {
        console.error('Erreur JavaScript:', event.message);
    }
    
    // Ne pas afficher de notification pour les erreurs silencieuses ou mineures
    // showNotification('Une erreur est survenue. Veuillez recharger la page.', 'error');
});

// Gestion de la connexion internet
window.addEventListener('online', () => {
    showNotification('Connexion internet rétablie', 'success');
});

window.addEventListener('offline', () => {
    showNotification('Connexion internet perdue', 'error');
});

// Fonction pour partager sur les réseaux sociaux
const shareOnSocial = (platform) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent('Rayon de Vie - Association de Solidarité');
    const text = encodeURIComponent('Découvrez Rayon de Vie, une association de solidarité pour un avenir plus digne au Cameroun');
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${text} ${url}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
};

// Ajouter les boutons de partage (optionnel)
const addShareButtons = () => {
    const shareContainer = document.createElement('div');
    shareContainer.className = 'share-buttons';
    shareContainer.innerHTML = `
        <button onclick="shareOnSocial('facebook')" title="Partager sur Facebook">
            <i class="fab fa-facebook"></i>
        </button>
        <button onclick="shareOnSocial('twitter')" title="Partager sur Twitter">
            <i class="fab fa-twitter"></i>
        </button>
        <button onclick="shareOnSocial('linkedin')" title="Partager sur LinkedIn">
            <i class="fab fa-linkedin"></i>
        </button>
        <button onclick="shareOnSocial('whatsapp')" title="Partager sur WhatsApp">
            <i class="fab fa-whatsapp"></i>
        </button>
    `;
    
    // Styles pour les boutons de partage
    shareContainer.style.cssText = `
        position: fixed;
        right: 20px;
        bottom: 20px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        z-index: 1000;
    `;
    
    const shareButtons = shareContainer.querySelectorAll('button');
    shareButtons.forEach(btn => {
        btn.style.cssText = `
            width: 50px;
            height: 50px;
            border-radius: 50%;
            border: none;
            background: #e74c3c;
            color: white;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            transition: all 0.3s ease;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        `;
        
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'scale(1.1)';
            btn.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'scale(1)';
            btn.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
        });
    });
    
    document.body.appendChild(shareContainer);
};

// Initialiser les boutons de partage
// addShareButtons(); // Décommentez pour activer les boutons de partage

// S'assurer que les boutons "Faire un don" fonctionnent
document.addEventListener('DOMContentLoaded', function() {
    // Bouton "Faire un don" sur la page d'accueil
    const faireDonBtn = document.querySelector('.hero-buttons a[href="#"]');
    if (faireDonBtn) {
        faireDonBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openDonModal();
        });
    }
});

// S'assurer que les fonctions sont disponibles globalement
window.openDonModal = openDonModal;
window.closeDonModal = closeDonModal;
window.openImageModal = openImageModal;
window.closeImageModal = closeImageModal;
window.scrollToContact = scrollToContact;

console.log('Site Rayon de Vie chargé avec succès !');
