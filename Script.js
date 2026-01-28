
    /* Function to detect mobile device */

    function isMobileDevice() {
      return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
             (window.innerWidth <= 768 && window.innerHeight <= 1024);
    }

     // Function to close popup */
    function closeMobilePopup() {
      const popup = document.getElementById('mobilePopup');
      const body = document.body;
      popup.classList.remove('show');
      body.classList.remove('popup-active');
    }

    // Show popup on mobile devices
    window.addEventListener('load', () => {
      if (isMobileDevice()) {
        const popup = document.getElementById('mobilePopup');
        const body = document.body;
        popup.classList.add('show');
        body.classList.add('popup-active');
      }
    });






