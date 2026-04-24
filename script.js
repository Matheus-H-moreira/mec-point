document.addEventListener('DOMContentLoaded', () => {


    const swiperHome = new Swiper('.swiper-home', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        }
    });


    window.showView = function (viewId) {
        const views = document.querySelectorAll('.view');


        views.forEach(view => {
            view.classList.remove('active');
        });


        const targetView = document.getElementById(viewId);
        if (targetView) {
            targetView.classList.add('active');


            const itemsToAnimate = targetView.querySelectorAll('.animate-item');
            if (itemsToAnimate.length > 0) {
                gsap.fromTo(itemsToAnimate,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
                );
            }
        }


        window.scrollTo({ top: 0, behavior: 'smooth' });
    };


    window.openModal = function () {
        document.getElementById('addServiceModal').classList.add('active');
    };

    window.closeModal = function () {
        document.getElementById('addServiceModal').classList.remove('active');
    };


    showView('tela1');
});