// script.js

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("nav a");
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
});

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      mainNav.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
      link.addEventListener('click', function () {
        mainNav.classList.remove('active');
      });
    });
  }
});

document.addEventListener('DOMContentLoaded', function () {
  const modal = document.getElementById('poster-modal');
  const modalImg = document.getElementById('modal-img');
  const closeModal = document.getElementById('close-modal');
  const viewBtns = document.querySelectorAll('.view-btn');

  let currentImgSrc = '';

  viewBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      currentImgSrc = btn.getAttribute('data-img');
      modalImg.src = currentImgSrc;
      modal.style.display = 'flex';
    });
  });

  closeModal.addEventListener('click', function () {
    modal.style.display = 'none';
    modalImg.src = '';
    currentImgSrc = '';
  });

  // Optional: close modal on background click
  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      modal.style.display = 'none';
      modalImg.src = '';
      currentImgSrc = '';
    }
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const takeQuizBtn = document.getElementById('takeQuizBtn');
  const categoryArea = document.getElementById('categoryArea');
  const categorySelect = document.getElementById('categorySelect');
  const startQuizBtn = document.getElementById('startQuizBtn');

  if (takeQuizBtn && categoryArea && categorySelect && startQuizBtn) {
    takeQuizBtn.addEventListener('click', function () {
      categoryArea.style.display = 'flex';
      startQuizBtn.style.display = 'none';
    });
  }
});

// ...existing code...
// ...existing code...
document.addEventListener('DOMContentLoaded', function () {
  const categorySelect = document.getElementById('categorySelect');
  const startQuizBtn = document.getElementById('startQuizBtn');
  const quizContainer = document.getElementById('quizContainer');
  // Add this line to get the quiz card section
  const quizCard = document.querySelector('.quiz-card');

  // Example questions for each category
  const quizQuestions = {
    // ...existing questions...
  child: [
    {q: "What should you do when leaving a room?",a: ["Leave lights on", "Turn off the lights", "Keep lights dimmed", "Only turn off fan"],c: 1},
    {q: "Where should you throw wrappers?",a: ["On the floor", "In the sink", "In the dustbin", "Hide it somewhere"],c: 2},
    {q: "How can you help save electricity at home?",a: ["Open fridge often", "Keep lights on", "Use more gadgets", "Remind parents"],c: 3},
    {q: "What is a good way to reuse toys?",a: ["Donate them", "Break them", "Throw them away", "Hide them"],c: 0},
    {q: "How can you save water while brushing teeth?",a: ["Leave tap open", "Turn off tap", "Use shower", "Use extra water"],c: 1},
    {q: "How can you save paper while drawing?",a: ["Use new page each time", "Throw used paper", "Use both sides", "Use cardboard only"],c: 2},
    {q: "What should you carry to school daily?",a: ["Plastic bag", "Nothing", "Glass bottle", "Reusable water bottle"],c: 3},
    {q: "How can you care for nature?",a: ["Plant or water trees", "Play indoors", "Avoid plants", "Use plastic pots only"],c: 0},
    {q: "How do you travel to nearby places?",a: ["Use a car", "Walk or cycle", "Ask for a ride", "Call a cab"],c: 1},
    {q: "How do you prevent food waste at lunch?",a: ["Throw leftovers", "Overfill your plate", "Eat what you take", "Skip lunch"],c: 2}
  ],
  student: [
    {q: "When not using fans or lights, what should you do?",a: ["Leave them on", "Switch them off", "Ignore", "Ask someone else to do it"],c: 1},
    {q: "Which note type is more eco-friendly?",a: ["Printed notes", "Sticky notes", "Digital notes", "None"],c: 2},
    {q: "What should you carry to avoid single-use plastic?",a: ["Disposable cup", "Tin can", "Plastic wrap", "Reusable bottle"],c: 3},
    {q: "What's the best eco-friendly way to reach college?",a: ["Cycle or walk", "Bike", "Auto", "Cab"],c: 0},
    {q: "How can students support the environment?",a: ["Ignore eco events", "Join clean-up events", "Skip school", "Use AC daily"],c: 1},
    {q: "What should you do after using a charger?",a: ["Leave it", "Use it again", "Unplug it", "Throw it away"],c: 2},
    {q: "What bag should you avoid using?",a: ["Cloth bags", "Jute bags", "Paper bags", "Plastic bags"],c: 3},
    {q: "What to do with old notebooks?",a: ["Recycle them", "Burn them", "Throw them", "Ignore them"],c: 0},
    {q: "What kind of books are more sustainable?",a: ["New books", "Second-hand books", "Unused books", "Glossy books"],c: 1},
    {q: "Where should trash be thrown?",a: ["Classroom floor", "Window", "Correct bins", "Locker"],c: 2}
  ],
  professional: [
    {q: "How should you commute to work for sustainability?",a: ["Own car", "Scooter", "Flight", "Carpool or public transport"],c: 3},
    {q: "What should you do with your computer after work?",a: ["Shut it down", "Leave it on", "Switch screen off", "Ignore it"],c: 0},
    {q: "How to avoid disposable cups at work?",a: ["Buy daily", "Bring reusable cup", "Use paper cup", "Share cup"],c: 1},
    {q: "How to avoid wasting paper at work?",a: ["Print often", "Write everything", "Print only when needed", "Photocopy it all"],c: 2},
    {q: "How can you support green ideas at work?",a: ["Say nothing", "Reject them", "Ignore them", "Join eco programs"],c: 3},
    {q: "Which appliances are best for saving power?",a: ["Energy-saving appliances", "High-power ones", "Old ones", "Luxury ones"],c: 0},
    {q: "How should you use the air conditioner?",a: ["Keep on all day", "Avoid overuse", "Use max power", "Never switch it off"],c: 1},
    {q: "What setting saves device battery?",a: ["High brightness", "Max performance", "Power-saving mode", "Performance mode"],c: 2},
    {q: "What products should you buy more often?",a: ["Plastic goods", "Electronic junk", "Cheap plastic", "Eco-friendly products"],c: 3},
    {q: "How to encourage others?",a: ["Tell them to save energy", "Ignore them", "Blame them", "Do nothing"],c: 0}
  ],
  senior: [
    {q: "What should you do with unused lights/fans?",a: ["Leave them on", "Turn them off", "Check later", "Ignore"],c: 1},
    {q: "How can you reduce water waste while bathing?",a: ["Keep tap running", "Use shower always", "Close the tap properly", "Use bucket fully"],c: 2},
    {q: "How can you help nature?",a: ["Watch TV", "Walk less", "Avoid gardening", "Care for plants"],c: 3},
    {q: "What should you do before throwing old things?",a: ["Reuse them", "Discard immediately", "Burn them", "Hide them"],c: 0},
    {q: "How can you guide the young generation?",a: ["Stay silent", "Teach eco-habits", "Discourage them", "Ignore"],c: 1},
    {q: "What to use in daytime?",a: ["Tube light", "Lamp", "Sunlight", "Bulb"],c: 2},
    {q: "What type of bag is best?",a: ["Plastic bag", "Paper bag", "None", "Cloth bag"],c: 3},
    {q: "How to manage household waste?",a: ["Recycle it", "Burn it", "Throw in open", "Bury it"],c: 0},
    {q: "Which products are better for daily use?",a: ["Plastic items", "Eco-friendly products", "Luxury items", "Imported goods"],c: 1},
    {q: "What to do with extra food?",a: ["Throw it", "Ignore it", "Share it", "Feed pets only"],c: 2}
  ]
  };

  let currentQuiz = [];
  let currentQuestion = 0;
  let score = 0;

  // Function to save quiz progress to localStorage
  function saveQuizProgress() {
    const quizProgress = {
      category: categorySelect.value,
      currentQuestion: currentQuestion,
      score: score,
      quizStarted: currentQuiz.length > 0
    };
    localStorage.setItem('ecoQuizProgress', JSON.stringify(quizProgress));
  }

  // Function to load quiz progress from localStorage
  function loadQuizProgress() {
    const savedProgress = localStorage.getItem('ecoQuizProgress');
    if (savedProgress) {
      const progress = JSON.parse(savedProgress);
      if (progress.quizStarted && progress.category) {
        categorySelect.value = progress.category;
        currentQuestion = progress.currentQuestion;
        score = progress.score;
        currentQuiz = quizQuestions[progress.category] || [];
        
        // Hide the quiz card and show the quiz container
        if (currentQuestion < currentQuiz.length) {
          quizCard.style.display = 'none';
          showQuestion();
        }
        return true;
      }
    }
    return false;
  }

  // Function to clear quiz progress
  function clearQuizProgress() {
    localStorage.removeItem('ecoQuizProgress');
  }

  // Load saved progress on page load
  if (categorySelect && startQuizBtn && quizContainer && quizCard) {
    const progressLoaded = loadQuizProgress();
    
    // If no progress was loaded, show normal category selection
    if (!progressLoaded) {
      categorySelect.addEventListener('change', function () {
        if (categorySelect.value) {
          startQuizBtn.style.display = 'inline-block';
        } else {
          startQuizBtn.style.display = 'none';
        }
      });
    } else {
      // If progress was loaded, update the start button visibility
      if (categorySelect.value) {
        startQuizBtn.style.display = 'inline-block';
        startQuizBtn.textContent = 'Resume Quiz';
      }
    }

    startQuizBtn.addEventListener('click', function () {
      // Hide the quiz card section
      quizCard.style.display = 'none';
      // Show the quiz container and start the quiz
      const cat = categorySelect.value;
      currentQuiz = quizQuestions[cat] || [];
      currentQuestion = 0;
      score = 0;
      startQuizBtn.textContent = 'Start Quiz'; // Reset button text
      showQuestion();
    });
  }

  // ...existing code...
  // ...existing code...
  function showQuestion() {
  if (currentQuestion < currentQuiz.length) {
    const qObj = currentQuiz[currentQuestion];
    let html = `<div class="quiz-question-block">
      <div class="quiz-q">${currentQuestion + 1}. ${qObj.q}</div>
      <div class="quiz-options">`;
    qObj.a.forEach((opt, idx) => {
      html += `<button class="quiz-option-btn" data-idx="${idx}">${opt}</button>`;
    });
    html += `</div></div>`;
    quizContainer.innerHTML = html;
    quizContainer.style.display = 'block';

    // Add event listeners for options
    document.querySelectorAll('.quiz-option-btn').forEach(btn => {
      btn.onclick = function () {
        if (parseInt(btn.dataset.idx) === qObj.c) score++;
        currentQuestion++;
        saveQuizProgress(); // Save progress after each question
        showQuestion();
      };
    });
  } else {
    // Calculate percentage
    const percent = score * 10;
    
    // Category-specific tips based on score
    const categoryTips = {
      child: {
        good: [
          "You're doing great! Keep up the eco habits.",
          "Inspire others around you.",
          "Continue making smart, green choices."
        ],
        average: [
          "You're on the right track, keep improving.",
          "Be more conscious in your daily routines.",
          "Try adopting more sustainable actions."
        ],
        low: [
          "You can start with small eco-friendly steps.",
          "Reduce plastic, save water, and turn off devices.",
          "Every small change matters!"
        ]
      },
      student: {
        good: [
          "You're doing great! Keep up the eco habits.",
          "Inspire others around you.",
          "Continue making smart, green choices."
        ],
        average: [
          "You're on the right track, keep improving.",
          "Be more conscious in your daily routines.",
          "Try adopting more sustainable actions."
        ],
        low: [
          "You can start with small eco-friendly steps.",
          "Reduce plastic, save water, and turn off devices.",
          "Every small change matters!"
        ]
      },
      professional: {
        good: [
          "You're doing great! Keep up the eco habits.",
          "Inspire others around you.",
          "Continue making smart, green choices."
        ],
        average: [
          "You're on the right track, keep improving.",
          "Be more conscious in your daily routines.",
          "Try adopting more sustainable actions."
        ],
        low: [
          "You can start with small eco-friendly steps.",
          "Reduce plastic, save water, and turn off devices.",
          "Every small change matters!"
        ]
      },
      senior: {
        good: [
          "You're doing great! Keep up the eco habits.",
          "Inspire others around you.",
          "Continue making smart, green choices."
        ],
        average: [
          "You're on the right track, keep improving.",
          "Be more conscious in your daily routines.",
          "Try adopting more sustainable actions."
        ],
        low: [
          "You can start with small eco-friendly steps.",
          "Reduce plastic, save water, and turn off devices.",
          "Every small change matters!"
        ]
      }
    };

    // Get current category
    const currentCategory = categorySelect.value;
    
    // Select image and tips based on score
    let imgSrc = "";
    let tips = [];
    
    if (score <= 3) {
      imgSrc = "images/Score/IMG-20250730-WA0029.jpg";
      tips = categoryTips[currentCategory]?.low || categoryTips.child.low;
    } else if (score <= 7) {
      imgSrc = "images/Score/IMG-20250730-WA0028.jpg";
      tips = categoryTips[currentCategory]?.average || categoryTips.child.average;
    } else {
      imgSrc = "images/Score/IMG-20250730-WA0026.jpg";
      tips = categoryTips[currentCategory]?.good || categoryTips.child.good;
    }

    // Build tips HTML
    let tipsHtml = `
      <div class="quiz-tips-title">Tips:</div>
      <ul class="quiz-tips-list">
        <li>${tips[0]}</li>
        <li>${tips[1]}</li>
        <li>${tips[2]}</li>
      </ul>
    `;

    // Show the score/result in the original quiz card section with white background
    const quizSection = document.querySelector('.quiz-section-bg');
    quizSection.innerHTML = `
      <div class="quiz-card" style="margin: 0 auto; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <img src="${imgSrc}" alt="Eco Level" class="quiz-result-img" style="width:120px; height:120px; object-fit:contain; margin-bottom:18px;"/>
        <div class="quiz-result-percent" style="font-size:2rem; font-weight:700; color:#228B22; margin-bottom:8px;">You are ${percent}% green</div>
        <div class="quiz-result" style="margin-bottom:18px;">
          Quiz Complete!<br>Your Score: <b>${score} / ${currentQuiz.length}</b>
        </div>
        ${tipsHtml}
        <div class="quiz-action-buttons" style="margin-top: 20px; display: flex; gap: 15px; flex-wrap: wrap; justify-content: center;">
          <button id="retakeQuizBtn" class="quiz-action-btn" style="background-color: #131a22; color: white; padding: 12px 24px; border: none; border-radius: 50px; cursor: pointer; font-size: 16px; font-weight: 600;">Retake Quiz</button>
          <button id="goHomeBtn" class="quiz-action-btn" style="background-color: #131a22; color: white; padding: 12px 24px; border: none; border-radius: 50px; cursor: pointer; font-size: 16px; font-weight: 600;">Go to Home Page</button>
        </div>
      </div>
    `;

    // Add event listeners for the new buttons
    document.getElementById('retakeQuizBtn').addEventListener('click', function() {
      clearQuizProgress(); // Clear saved progress
      location.reload(); // Refresh the page to retake the quiz
    });

    document.getElementById('goHomeBtn').addEventListener('click', function() {
      clearQuizProgress(); // Clear saved progress
      window.location.href = 'index.html'; // Navigate to home page
    });
  }
}
// ...existing code...
// ...existing code...
});
// ...existing code...
// ...existing code...
document.addEventListener('DOMContentLoaded', function () {
  const categoryArea = document.getElementById('categoryArea');
  const categorySelect = document.getElementById('categorySelect');
  const startQuizBtn = document.getElementById('startQuizBtn');

  if (categoryArea && categorySelect && startQuizBtn) {
    // Show Start Quiz button only when a category is selected
    categorySelect.addEventListener('change', function () {
      if (categorySelect.value) {
        startQuizBtn.style.display = 'inline-block';
      } else {
        startQuizBtn.style.display = 'none';
      }
    });
  }
});
