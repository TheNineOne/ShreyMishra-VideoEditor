document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Header Scroll State
  const header = document.getElementById("header");
  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Init on load in case page is already scrolled

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuIcon = document.getElementById("mobile-menu-icon");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
      
      const isOpen = mobileMenu.classList.contains("active");
      if (isOpen) {
        // Change to "Close" X icon
        mobileMenuIcon.innerHTML = `<path d="M6 6l12 12M6 18L18 6" />`;
      } else {
        // Change to "Hamburger" menu icon
        mobileMenuIcon.innerHTML = `<path d="M3 6h18M3 12h18M3 18h18" />`;
      }
    });

    // Close menu when a link is clicked
    const mobileLinks = mobileMenu.querySelectorAll("a");
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
        mobileMenuIcon.innerHTML = `<path d="M3 6h18M3 12h18M3 18h18" />`;
      });
    });
  }

  // 3. Infinite Marquee Loops
  const marqueeTrack = document.getElementById("marquee-track");
  if (marqueeTrack) {
    const marqueeContent = marqueeTrack.innerHTML;
    // Repeat content 4 times to guarantee it wraps fully across screen widths
    marqueeTrack.innerHTML = marqueeContent + marqueeContent + marqueeContent + marqueeContent;
  }

  // 4. Reveal Animations & Skill Bar Progress Transitions
  const progressFills = document.querySelectorAll(".progress-fill");
  progressFills.forEach(fill => {
    const targetWidth = fill.style.width || "0%";
    fill.style.width = "0%";
    fill.setAttribute("data-target-width", targetWidth);
  });

  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        
        // If the revealed element contains skill bars, animate them
        const fills = entry.target.querySelectorAll(".progress-fill");
        fills.forEach(fill => {
          const width = fill.getAttribute("data-target-width");
          fill.style.width = width;
        });
        
        // Stop observing once visible
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px" // triggers slightly before elements enter full view
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 5. Contact Form AJAX Submission (FormSubmit API)
  const contactForm = document.getElementById("contact-form");
  const submitBtn = document.getElementById("form-submit-btn");
  const formError = document.getElementById("form-error");

  if (contactForm && submitBtn) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      // Reset state
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      formError.style.display = "none";
      formError.textContent = "";

      const nameVal = document.getElementById("name").value.trim();
      const emailVal = document.getElementById("email").value.trim();
      const projectVal = document.getElementById("project").value;
      const messageVal = document.getElementById("message").value.trim();

      try {
        const response = await fetch("https://formsubmit.co/ajax/shreymishra589@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            Name: nameVal,
            Email: emailVal,
            "Project Type": projectVal,
            Message: messageVal,
            _subject: `🎬 New Project Inquiry from ${nameVal}`
          })
        });

        if (response.ok) {
          submitBtn.textContent = "✓ Message sent! Check your inbox";
          submitBtn.style.backgroundColor = "#2e7d32"; // Success green color
          contactForm.reset();
          
          // Re-enable and reset button after 5 seconds
          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send message →";
            submitBtn.style.backgroundColor = ""; // Resets to default CSS color
          }, 5000);
        } else {
          throw new Error("Form submission response error.");
        }
      } catch (err) {
        console.error(err);
        submitBtn.disabled = false;
        submitBtn.textContent = "Send message →";
        formError.textContent = "Something went wrong. Please try emailing directly to shreymishra589@gmail.com";
        formError.style.display = "block";
      }
    });
  }

  // 6. Set Dynamic Current Year
  const currentYearSpan = document.getElementById("current-year");
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

});
