// Side bar toggle functionality

const menuBtn = document.getElementById('menu-btn');
const sidebar = document.getElementById('sidebar');
const closeBtn = document.getElementById('close-btn');

menuBtn.addEventListener('click', () => {
  sidebar.classList.remove('-translate-x-full');
});

closeBtn.addEventListener('click', () => {
  sidebar.classList.add('-translate-x-full');
});

document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button');
    const cards = document.querySelectorAll('.card-hover');

    // Button click events
    buttons.forEach((button, index) => {
        button.addEventListener('click', function() {
            const cardTitles = [
                'Career Report',
                'Recommended Plan',
                'Most Popular Career Plan'
            ];
            alert(`You selected: ${cardTitles[index]}`);
        });
    });

    // Card hover effects
    cards.forEach((card) => {
        card.addEventListener('mouseenter', function() {
            if (this.classList.contains('middle-card')) {
                this.style.transform = 'scale(1.1) translateY(-15px)';
            } else {
                this.style.transform = 'scale(1.02) translateY(-10px)';
            }
            this.style.boxShadow = '0 15px 30px rgba(64, 224, 208, 0.3)';
        });

        card.addEventListener('mouseleave', function() {
            if (this.classList.contains('middle-card')) {
                this.style.transform = 'scale(1.05)';
            } else if (this.classList.contains('side-card')) {
                this.style.transform = 'scale(0.98)';
            }
            this.style.boxShadow = '';
        });
    });

    // Floating animation delay (if needed)
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.3}s`;
    });
});


//  $(function() {
//     const slider = $('.testimonial-slider');
//     const total = slider.children().length;
//     let index = 0;

//     function slideTo(i) {
//       slider.css('transform', 'translateX(' + (-100 * i) + '%)');
//     }

//     $('.next').click(function() {
//       index = (index + 1) % total;
//       slideTo(index);
//     });

//     $('.prev').click(function() {
//       index = (index - 1 + total) % total;
//       slideTo(index);
//     });

//     // Optional auto-play:
//     setInterval(() => {
//       index = (index + 1) % total;
//       slideTo(index);
//     }, 5000);
//   });


$(document).ready(function(){
    $(".owl-carousel").owlCarousel({
      loop: true,
      margin: 20,
      nav: true,
      dots: true,
      autoplay: true,
      autoplayTimeout: 3000,
      responsive: {
        0: { items: 1 },
        640: { items: 2 },
        1024: { items: 3 }
      },
      navText: [
        '<button class="bg-indigo-600 text-white w-10 h-10 flex items-center justify-center rounded-full shadow hover:bg-indigo-700 absolute -left-10 top-1/2 -translate-y-1/2 -translate-x-1/2">‹</button>',
        '<button class="bg-indigo-600 text-white w-10 h-10 flex items-center justify-center rounded-full shadow hover:bg-indigo-700 absolute -right-10 top-1/2 -translate-y-1/2 translate-x-1/2">›</button>'
      ]
    });
  });



  //faq

    document.addEventListener("DOMContentLoaded", () => {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
      const header = item.querySelector(".cursor-pointer");
      const content = item.querySelector(".faq-content");
      const icon = item.querySelector(".faq-icon");

      header.addEventListener("click", () => {
        const isExpanded = content.classList.contains("max-h-96");

        if (isExpanded) {
          content.classList.remove("max-h-96");
          content.classList.add("max-h-0");
          icon.textContent = "+";
          icon.classList.remove("text-red-500");
          icon.classList.add("text-blue-500");
        } else {
          // Close all other open items
          document
            .querySelectorAll(".faq-content.max-h-96")
            .forEach((openContent) => {
              openContent.classList.remove("max-h-96");
              openContent.classList.add("max-h-0");
              const openIcon =
                openContent.previousElementSibling.querySelector(".faq-icon");
              openIcon.textContent = "+";
              openIcon.classList.remove("text-red-500");
              openIcon.classList.add("text-blue-500");
            });

          // Open the clicked item
          content.classList.remove("max-h-0");
          content.classList.add("max-h-96");
          icon.textContent = "\u00D7"; // × sign
          icon.classList.remove("text-blue-500");
          icon.classList.add("text-red-500");
        }
      });
    });
  });
