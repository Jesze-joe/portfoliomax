
    $('.owl-carousel').owlCarousel({
      loop: true,
      margin: 10,
      dots: false,
      nav: true,
      mouseDrag: false,
      autoplay: true,
      autoplayTimeout: 3000,
      animateOut: 'animate__slideOutUp',
      animateIn: 'animate__fadeInUp',
      responsive: {
        0: { items: 1 },
        600: { items: 1 },
        1000: { items: 1 }
      }
    });