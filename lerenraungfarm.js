     const defaultConfig = {
      background_color: "#fffbeb",
      surface_color: "#ffffff",
      text_color: "#5a4a3a",
      primary_color: "#b1a07a",
      secondary_color: "#8b7a5a",
      font_family: "Inter",
      font_size: 16,
      farm_name: "Lereng Raung Farm",
      tagline: "Peternakan Kambing Berkualitas",
      hero_title: "Kambing Sehat dari Lereng Gunung Raung",
      hero_description: "Kami menyediakan kambing berkualitas tinggi dengan perawatan terbaik dan pakan organik alami dari lereng Gunung Raung",
      cta_button: "Hubungi Kami",
      feature1_title: "Pakan Organik",
      feature1_desc: "Kambing kami diberi pakan organik alami dari pegunungan",
      feature2_title: "Perawatan Terbaik",
      feature2_desc: "Tim ahli yang berpengalaman merawat setiap kambing dengan penuh kasih sayang",
      feature3_title: "Terverifikasi",
      feature3_desc: "Peternakan kami telah Terverifikasi halal dan memenuhi standar kesehatan",
      footer_text: "© 2024 Lereng Raung Farm. Semua hak cipta dilindungi."
    };

    async function onConfigChange(config) {
      const baseSize = config.font_size || defaultConfig.font_size;
      const customFont = config.font_family || defaultConfig.font_family;
      const baseFontStack = 'system-ui, -apple-system, sans-serif';
      const fontStack = `${customFont}, ${baseFontStack}`;

      // Apply colors
      const backgroundColor = config.background_color || defaultConfig.background_color;
      const surfaceColor = config.surface_color || defaultConfig.surface_color;
      const textColor = config.text_color || defaultConfig.text_color;
      const primaryColor = config.primary_color || defaultConfig.primary_color;
      const secondaryColor = config.secondary_color || defaultConfig.secondary_color;
      
      // Services section styling
      document.getElementById('services').style.background = backgroundColor;
      const serviceCards = document.querySelectorAll('#services > div > div > div');
      serviceCards.forEach(card => {
        card.style.background = surfaceColor;
        card.style.color = textColor;
      });
      document.querySelectorAll('#services i').forEach(icon => {
        icon.style.color = primaryColor;
      });
      
      // Style service buttons
      document.querySelectorAll('#services button').forEach(btn => {
        btn.style.background = primaryColor;
        btn.style.color = '#ffffff';
      });
      
      // Style modal backgrounds
      document.querySelectorAll('#aqiqah-modal > div, #order-modal > div, #chat-modal > div').forEach(modal => {
        modal.style.background = surfaceColor;
        modal.style.color = textColor;
      });
      
      // Style form elements in modals
      document.querySelectorAll('#aqiqah-form input, #aqiqah-form select, #aqiqah-form textarea, #order-form input, #order-form select, #order-form textarea, #chat-form input, #chat-form textarea').forEach(input => {
        input.style.borderColor = primaryColor;
        input.style.color = textColor;
        input.style.background = backgroundColor;
      });
      
      // Style form submit buttons
      document.querySelectorAll('#aqiqah-form button[type="submit"], #order-form button[type="submit"]').forEach(btn => {
        btn.style.background = primaryColor;
        btn.style.color = '#ffffff';
      });
      
      // Style close buttons in modals
      document.querySelectorAll('#aqiqah-modal h3, #order-modal h3, #chat-modal h3').forEach(heading => {
        heading.style.color = textColor;
      });
      
      document.querySelectorAll('#aqiqah-modal h3 i, #order-modal h3 i').forEach(icon => {
        icon.style.color = primaryColor;
      });

      // Style chat modal preview text
      const chatPreviewText = document.querySelector('#chat-modal .opacity-70');
      if (chatPreviewText) {
        chatPreviewText.style.color = textColor;
      }
      
      // Style mobile menu
      document.getElementById('mobile-menu').style.background = surfaceColor;
      document.getElementById('mobile-menu').style.color = textColor;
      document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.style.color = textColor;
      });
      document.querySelectorAll('#mobile-menu i').forEach(icon => {
        icon.style.color = primaryColor;
      });
      document.querySelectorAll('#mobile-menu .border-t').forEach(border => {
        border.style.borderColor = `${textColor}20`;
      });
      
      // Style hamburger
      document.querySelectorAll('.hamburger span').forEach(span => {
        span.style.background = textColor;
      });

      document.body.style.background = backgroundColor;
      document.body.style.color = textColor;
      document.body.style.fontFamily = fontStack;

      // Navbar
      document.getElementById('navbar').style.background = surfaceColor;
      document.getElementById('navbar').style.color = textColor;
      document.querySelector('nav i').style.color = primaryColor;

      // Hero section
      document.querySelector('#home').style.background = `linear-gradient(135deg, ${backgroundColor} 0%, ${surfaceColor} 100%)`;
      document.querySelector('#home i').style.color = primaryColor;
      
      const ctaButton = document.getElementById('cta-button');
      ctaButton.style.background = primaryColor;
      ctaButton.style.color = '#ffffff';

      // Features section
      document.getElementById('features').style.background = surfaceColor;
      const featureCards = document.querySelectorAll('#features .stat-card');
      featureCards.forEach(card => {
        card.style.background = backgroundColor;
        card.style.color = textColor;
      });
      document.querySelectorAll('#features i').forEach(icon => {
        icon.style.color = primaryColor;
      });

      // Testimonial section
      document.getElementById('stats').style.background = backgroundColor;
      const testimonialCards = document.querySelectorAll('#stats .shadow-xl');
      testimonialCards.forEach(card => {
        card.style.background = surfaceColor;
        card.style.color = textColor;
      });
      document.querySelectorAll('#stats i.fa-quote-left').forEach(icon => {
        icon.style.color = primaryColor;
      });
      document.querySelectorAll('#stats i.fa-user-circle').forEach(icon => {
        icon.style.color = secondaryColor;
      });
      document.querySelectorAll('.testimonial-dot').forEach((dot, index) => {
        if (index === currentSlide) {
          dot.style.background = primaryColor;
          dot.style.width = '32px';
        } else {
          dot.style.background = `${textColor}40`;
          dot.style.width = '12px';
        }
      });

      // Gallery section
      document.getElementById('gallery').style.background = surfaceColor;
      
      // Update gallery dots
      document.querySelectorAll('.gallery-dot').forEach((dot, index) => {
        if (index === currentGallerySlide) {
          dot.style.background = primaryColor;
          dot.style.width = '32px';
        } else {
          dot.style.background = 'rgba(255,255,255,0.5)';
          dot.style.width = '12px';
        }
      });

      // Contact section
      document.getElementById('contact').style.background = surfaceColor;
      document.querySelectorAll('#contact i').forEach(icon => {
        icon.style.color = primaryColor;
      });

      // Footer
      document.querySelector('footer').style.background = backgroundColor;
      document.querySelector('footer').style.color = textColor;
      document.querySelectorAll('footer a').forEach(link => {
        link.style.color = primaryColor;
      });

      // Apply font sizes
      document.getElementById('farm-name').style.fontSize = `${baseSize * 1.5}px`;
      document.getElementById('tagline').style.fontSize = `${baseSize * 0.875}px`;
      document.getElementById('hero-title').style.fontSize = `${baseSize * 3}px`;
      document.getElementById('hero-description').style.fontSize = `${baseSize * 1.25}px`;
      document.getElementById('cta-button').style.fontSize = `${baseSize * 1.125}px`;
      
      document.querySelectorAll('#features h3, #stats h3, #contact h3').forEach(h3 => {
        h3.style.fontSize = `${baseSize * 2.5}px`;
      });
      
      document.querySelectorAll('#features h4, #contact h4').forEach(h4 => {
        h4.style.fontSize = `${baseSize * 1.5}px`;
      });
      
      document.querySelectorAll('#features p, #contact p').forEach(p => {
        p.style.fontSize = `${baseSize}px`;
      });

      // Apply text content
      document.getElementById('farm-name').textContent = config.farm_name || defaultConfig.farm_name;
      document.getElementById('tagline').textContent = config.tagline || defaultConfig.tagline;
      document.getElementById('hero-title').textContent = config.hero_title || defaultConfig.hero_title;
      document.getElementById('hero-description').textContent = config.hero_description || defaultConfig.hero_description;
      document.getElementById('cta-text').textContent = config.cta_button || defaultConfig.cta_button;
      document.getElementById('feature1-title').textContent = config.feature1_title || defaultConfig.feature1_title;
      document.getElementById('feature1-desc').textContent = config.feature1_desc || defaultConfig.feature1_desc;
      document.getElementById('feature2-title').textContent = config.feature2_title || defaultConfig.feature2_title;
      document.getElementById('feature2-desc').textContent = config.feature2_desc || defaultConfig.feature2_desc;
      document.getElementById('feature3-title').textContent = config.feature3_title || defaultConfig.feature3_title;
      document.getElementById('feature3-desc').textContent = config.feature3_desc || defaultConfig.feature3_desc;
      document.getElementById('footer-text').textContent = config.footer_text || defaultConfig.footer_text;
    }

    function mapToCapabilities(config) {
      return {
        recolorables: [
          {
            get: () => config.background_color || defaultConfig.background_color,
            set: (value) => {
              config.background_color = value;
              window.elementSdk.setConfig({ background_color: value });
            }
          },
          {
            get: () => config.surface_color || defaultConfig.surface_color,
            set: (value) => {
              config.surface_color = value;
              window.elementSdk.setConfig({ surface_color: value });
            }
          },
          {
            get: () => config.text_color || defaultConfig.text_color,
            set: (value) => {
              config.text_color = value;
              window.elementSdk.setConfig({ text_color: value });
            }
          },
          {
            get: () => config.primary_color || defaultConfig.primary_color,
            set: (value) => {
              config.primary_color = value;
              window.elementSdk.setConfig({ primary_color: value });
            }
          },
          {
            get: () => config.secondary_color || defaultConfig.secondary_color,
            set: (value) => {
              config.secondary_color = value;
              window.elementSdk.setConfig({ secondary_color: value });
            }
          }
        ],
        borderables: [],
        fontEditable: {
          get: () => config.font_family || defaultConfig.font_family,
          set: (value) => {
            config.font_family = value;
            window.elementSdk.setConfig({ font_family: value });
          }
        },
        fontSizeable: {
          get: () => config.font_size || defaultConfig.font_size,
          set: (value) => {
            config.font_size = value;
            window.elementSdk.setConfig({ font_size: value });
          }
        }
      };
    }

    function mapToEditPanelValues(config) {
      return new Map([
        ["farm_name", config.farm_name || defaultConfig.farm_name],
        ["tagline", config.tagline || defaultConfig.tagline],
        ["hero_title", config.hero_title || defaultConfig.hero_title],
        ["hero_description", config.hero_description || defaultConfig.hero_description],
        ["cta_button", config.cta_button || defaultConfig.cta_button],
        ["feature1_title", config.feature1_title || defaultConfig.feature1_title],
        ["feature1_desc", config.feature1_desc || defaultConfig.feature1_desc],
        ["feature2_title", config.feature2_title || defaultConfig.feature2_title],
        ["feature2_desc", config.feature2_desc || defaultConfig.feature2_desc],
        ["feature3_title", config.feature3_title || defaultConfig.feature3_title],
        ["feature3_desc", config.feature3_desc || defaultConfig.feature3_desc],
        ["footer_text", config.footer_text || defaultConfig.footer_text]
      ]);
    }

    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities,
        mapToEditPanelValues
      });
    }

    // Mobile Menu Toggle
    function toggleMobileMenu() {
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileOverlay = document.getElementById('mobile-overlay');
      
      mobileMenu.classList.toggle('active');
      mobileOverlay.classList.toggle('active');
      
      if (mobileMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    }
    
    // Make function global
    window.toggleMobileMenu = toggleMobileMenu;

    // Testimonial Slider
    let currentSlide = 0;
    const totalSlides = 4;
    let sliderInterval;

    function updateSlider() {
      const slider = document.getElementById('testimonial-slider');
      slider.style.transform = `translateX(-${currentSlide * 100}%)`;
      
      // Update dots
      const config = window.elementSdk ? window.elementSdk.config : defaultConfig;
      const textColor = config.text_color || defaultConfig.text_color;
      const primaryColor = config.primary_color || defaultConfig.primary_color;
      
      document.querySelectorAll('.testimonial-dot').forEach((dot, index) => {
        if (index === currentSlide) {
          dot.style.background = primaryColor;
          dot.style.width = '32px';
        } else {
          dot.style.background = `${textColor}40`;
          dot.style.width = '12px';
        }
      });
    }

    function goToSlide(index) {
      currentSlide = index;
      updateSlider();
      resetSliderInterval();
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateSlider();
    }

    function resetSliderInterval() {
      clearInterval(sliderInterval);
      sliderInterval = setInterval(nextSlide, 5000);
    }

    // Start auto-sliding
    sliderInterval = setInterval(nextSlide, 5000);

    // Initialize first dot
    updateSlider();

    // Make functions global
    window.goToSlide = goToSlide;

    // Gallery Slider
    let currentGallerySlide = 0;
    const totalGallerySlides = 6;
    let galleryInterval;

    function updateGallerySlider() {
      const slider = document.getElementById('gallery-slider');
      slider.style.transform = `translateX(-${currentGallerySlide * 100}%)`;
      
      // Update dots
      const config = window.elementSdk ? window.elementSdk.config : defaultConfig;
      const primaryColor = config.primary_color || defaultConfig.primary_color;
      
      document.querySelectorAll('.gallery-dot').forEach((dot, index) => {
        if (index === currentGallerySlide) {
          dot.style.background = primaryColor;
          dot.style.width = '32px';
        } else {
          dot.style.background = 'rgba(255,255,255,0.5)';
          dot.style.width = '12px';
        }
      });
    }

    function goToGallerySlide(index) {
      currentGallerySlide = index;
      updateGallerySlider();
      resetGalleryInterval();
    }

    function nextGallerySlide() {
      currentGallerySlide = (currentGallerySlide + 1) % totalGallerySlides;
      updateGallerySlider();
    }

    function previousGallerySlide() {
      currentGallerySlide = (currentGallerySlide - 1 + totalGallerySlides) % totalGallerySlides;
      updateGallerySlider();
      resetGalleryInterval();
    }

    function resetGalleryInterval() {
      clearInterval(galleryInterval);
      galleryInterval = setInterval(nextGallerySlide, 4000);
    }

    // Start auto-sliding for gallery
    galleryInterval = setInterval(nextGallerySlide, 4000);

    // Initialize first gallery dot
    updateGallerySlider();

    // Make gallery functions global
    window.goToGallerySlide = goToGallerySlide;
    window.nextGallerySlide = nextGallerySlide;
    window.previousGallerySlide = previousGallerySlide;

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // CTA Button interaction
    document.getElementById('cta-button').addEventListener('click', function(e) {
      e.preventDefault();
      const contactSection = document.querySelector('#contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // Modal Functions
    function openModal(type) {
      if (type === 'aqiqah') {
        document.getElementById('aqiqah-modal').classList.remove('hidden');
      } else {
        document.getElementById('order-modal').classList.remove('hidden');
      }
      document.body.style.overflow = 'hidden';
    }

    function closeModal(type) {
      if (type === 'aqiqah') {
        document.getElementById('aqiqah-modal').classList.add('hidden');
        document.getElementById('aqiqah-form').reset();
      } else {
        document.getElementById('order-modal').classList.add('hidden');
        document.getElementById('order-form').reset();
      }
      document.body.style.overflow = 'auto';
    }

    // Close modal when clicking outside
    document.getElementById('aqiqah-modal').addEventListener('click', function(e) {
      if (e.target === this) {
        closeModal('aqiqah');
      }
    });

    document.getElementById('order-modal').addEventListener('click', function(e) {
      if (e.target === this) {
        closeModal('order');
      }
    });

    // Make functions global
    window.openModal = openModal;
    window.closeModal = closeModal;

    // Chat Modal Functions
    function openChatModal() {
      document.getElementById('chat-modal').classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeChatModal() {
      document.getElementById('chat-modal').classList.add('hidden');
      document.getElementById('chat-form').reset();
      document.body.style.overflow = 'auto';
    }

    // Close chat modal when clicking outside
    document.getElementById('chat-modal').addEventListener('click', function(e) {
      if (e.target === this) {
        closeChatModal();
      }
    });

    // Make chat functions global
    window.openChatModal = openChatModal;
    window.closeChatModal = closeChatModal;

    // Chat Form Submission
    document.getElementById('chat-form').addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('chat-name').value;
      const phone = document.getElementById('chat-phone').value;
      const message = document.getElementById('chat-message').value;
      
      // Format WhatsApp message
      let waMessage = `Halo, saya *${name}*\n\n`;
      waMessage += `${message}\n\n`;
      waMessage += `No. WhatsApp: ${phone}`;
      
      // Encode message for WhatsApp URL
      const encodedMessage = encodeURIComponent(waMessage);
      const waNumber = '6281332067910';
      const waURL = `https://wa.me/${waNumber}?text=${encodedMessage}`;
      
      // Open WhatsApp in new tab
      window.open(waURL, '_blank', 'noopener,noreferrer');
      
      // Close modal and reset form
      closeChatModal();
    });

    // Aqiqah Form Submission
    document.getElementById('aqiqah-form').addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('aqiqah-name').value;
      const phone = document.getElementById('aqiqah-phone').value;
      const address = document.getElementById('aqiqah-address').value;
      const packageType = document.getElementById('aqiqah-package').value;
      const date = document.getElementById('aqiqah-date').value;
      const notes = document.getElementById('aqiqah-notes').value;
      
      // Format WhatsApp message
      let message = `*PESANAN PAKET AQIQAH*\n\n`;
      message += `Nama: ${name}\n`;
      message += `No. Telepon: ${phone}\n`;
      message += `Alamat: ${address}\n`;
      message += `Paket: ${packageType}\n`;
      message += `Tanggal Pelaksanaan: ${date}\n`;
      if (notes) {
        message += `Catatan: ${notes}\n`;
      }
      message += `\nTerima kasih telah memilih Lereng Raung Farm!`;
      
      // Encode message for WhatsApp URL
      const waMessage = encodeURIComponent(message);
      const waNumber = '6281332067910';
      const waURL = `https://wa.me/${waNumber}?text=${waMessage}`;
      
      // Open WhatsApp in new tab
      window.open(waURL, '_blank', 'noopener,noreferrer');
      
      // Close modal and reset form
      closeModal('aqiqah');
    });

    // Regular Order Form Submission
    document.getElementById('order-form').addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('order-name').value;
      const phone = document.getElementById('order-phone').value;
      const address = document.getElementById('order-address').value;
      const type = document.getElementById('order-type').value;
      const quantity = document.getElementById('order-quantity').value;
      const purpose = document.getElementById('order-purpose').value;
      const notes = document.getElementById('order-notes').value;
      
      // Format WhatsApp message
      let message = `*PESANAN KAMBING*\n\n`;
      message += `Nama: ${name}\n`;
      message += `No. Telepon: ${phone}\n`;
      message += `Alamat: ${address}\n`;
      message += `Jenis Kambing: ${type}\n`;
      message += `Jumlah: ${quantity} ekor\n`;
      message += `Tujuan: ${purpose}\n`;
      if (notes) {
        message += `Catatan: ${notes}\n`;
      }
      message += `\nTerima kasih telah memilih Lereng Raung Farm!`;
      
      // Encode message for WhatsApp URL
      const waMessage = encodeURIComponent(message);
      const waNumber = '6281332067910';
      const waURL = `https://wa.me/${waNumber}?text=${waMessage}`;
      
      // Open WhatsApp in new tab
      window.open(waURL, '_blank', 'noopener,noreferrer');
      
      // Close modal and reset form
      closeModal('order');
    });
