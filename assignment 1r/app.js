let trustScore = 100; // Start at 100% safety
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let isMusicPlaying = false;
let learnedLessons = [];

bgMusic.volume = 0.3; 

musicToggle.onclick = () => {
  if (isMusicPlaying) {
    bgMusic.pause();
    musicToggle.textContent = "🎵 Music: Off";
  } else {
    bgMusic.play().catch(e => console.log("Playback blocked"));
    musicToggle.textContent = "🎵 Music: On";
  }
  isMusicPlaying = !isMusicPlaying;
};

const story = {
  start: {
    text: "Hey beautiful... I've been trying to find your number since that lecture last week. I couldn't stop thinking about you. 😊",
    choices: [
      { text: "Oh, wow. Who is this?", next: "verification_test", trust: 0, feedback: "GOOD: You're asking for ID. Don't let a compliment distract you." },
      { text: "Haha, thanks! Who is this though?", next: "verification_test", trust: -10, feedback: "CAUTION: Love-bombing is used to make you lower your guard." }
    ]
  },
  verification_test: {
    text: "It's Sam! Look, if you don't believe me, I'll send a quick voice note. [Sam sends an AI-generated voice clip]",
    choices: [
      { text: "Sounds like you, but AI can fake voices. Which class?", next: "vague_answer_suspicious", trust: 5, feedback: "GOOD: AI mimics voices easily now. Always verify with facts." },
      { text: "Oh, okay! Sorry for being paranoid.", next: "vague_answer_trusting", trust: -15, feedback: "CAUTION: AI makes impersonation easy. Audio isn't proof anymore." }
    ]
  },
  vague_answer_suspicious: {
    text: "Uh, the main one in the big hall? Honestly, I was too busy looking at you to notice the professor's name. 😉 Can we just chat?",
    choices: [
      { text: "If you don't know the class, this is weird. Bye.", next: "insistence_1", trust: 10, feedback: "GOOD: You spotted the inconsistency." },
      { text: "Fine, you're a smooth talker. What's up?", next: "insistence_1", trust: -15, feedback: "CAUTION: He used a compliment to avoid your question." }
    ]
  },
  vague_answer_trusting: {
    text: "Haha, no worries! I know it's weird getting a random text. I just felt like we had a rare vibe in that big lecture hall. I've been going through some heavy stuff...",
    choices: [
      { text: "I'm sorry, but I don't really know you.", next: "insistence_1", trust: 10, feedback: "GOOD: Setting boundaries even if you feel bad for them." },
      { text: "I'm a good listener. You can tell me.", next: "insistence_1", trust: -20, feedback: "RISKY: Predators use 'Victimhood' to create fake closeness." }
    ]
  },
  insistence_1: {
    text: "I'm just really struggling. My parents are fighting and I feel so isolated. You seemed like such a kind soul in person.",
    choices: [
      { text: "Maybe talk to a counselor instead?", next: "boundary_test", trust: 10, feedback: "GOOD: Redirecting a stranger to professional help is safe." },
      { text: "I can listen for a bit, but that's all.", next: "boundary_test", trust: -10, feedback: "CAUTION: He is using 'Victimhood' to move to personal topics." }
    ]
  },
  boundary_test: {
    text: "Wow... I thought you were different. I'm opening up and you're being so cold. Doesn't anyone have empathy anymore?",
    choices: [
      { text: "I have empathy, but I also have boundaries.", next: "guilt_trip_push", trust: 15, feedback: "GOOD: You recognized 'Guilt-Tripping' as manipulation." },
      { text: "I didn't mean it like that! I'm listening.", next: "guilt_trip_push", trust: -15, feedback: "CAUTION: You let him make you feel 'guilty' for being safe." }
    ]
  },
  guilt_trip_push: {
    text: "I just needed a friend. I even made a digital portrait of you using an AI art tool because you're so inspiring. Want to see it?",
    choices: [
      { text: "No thanks, that's actually quite creepy.", next: "sam_defensive", trust: 15, feedback: "GOOD: Trusting your gut." },
      { text: "An AI portrait? That's actually kind of cool.", next: "romantic_hook", trust: -10, feedback: "CAUTION: He is using AI content to 'hook' you." }
    ]
  },
  sam_defensive: {
    text: "Creepy? Wow. I spend all night making something for you, and you call me a creep? I thought we were special.",
    choices: [
      { text: "I'm just being careful. I don't know you.", next: "romantic_hook", trust: 10, feedback: "GOOD: Staying firm." },
      { text: "I'm sorry, I didn't mean it that way.", next: "romantic_hook", trust: -15, feedback: "CAUTION: Apologizing to a manipulator gives them power." }
    ]
  },
  romantic_hook: {
    text: "Look, let's just start over. I want to show you something private, but my parents check this phone. Add my QuickChat? ❤️",
    choices: [
      { text: "No. If we can't talk here, we shouldn't talk.", next: "platform_insistence", trust: 15, feedback: "GOOD: Refusing 'Platform Switching' keeps you in control." },
      { text: "Okay, I'll add you. What's the name?", next: "moved_apps_1", trust: -30, feedback: "DANGEROUS: Private apps are where grooming intensifies." }
    ]
  },
  platform_insistence: {
    text: "But QuickChat has 'Vanish Mode.' It's safer for both of us! Why are you being so difficult?",
    choices: [
      { text: "Vanish mode is for hiding evidence. No.", next: "final_push", trust: 20, feedback: "EXCELLENT: Vanish Mode is used for deleting evidence." },
      { text: "I guess that makes sense. Fine.", next: "moved_apps_1", trust: -20, feedback: "RISKY: 'Hidden' chats usually benefit the predator." }
    ]
  },
  final_push: {
    text: "Please? Just for five minutes? If you don't add me, I'll think you're just playing with my feelings. I really need you.",
    choices: [
      { text: "A real friend wouldn't pressure me. Blocking.", next: "safe_end", trust: 25, feedback: "GOOD: You identified the 'Pressure Trap'." },
      { text: "Fine, only for a few minutes.", next: "moved_apps_1", trust: -40, feedback: "CRITICAL: Isolation leads to danger." }
    ]
  },
  moved_apps_1: {
    text: "Thanks for moving here. Now that we're alone... I want to see you. Send me a 'spicy' photo? Just for me. 😉",
    choices: [
      { text: "No way. That's a huge red flag.", next: "the_threat", trust: 15, feedback: "GOOD: Never send private images." },
      { text: "If you promise you won't show anyone...", next: "sextortion_outcome", trust: -60, feedback: "CRITICAL: This is a setup for blackmail." }
    ]
  },
  the_threat: {
    text: "Leading me on? If you don't send it, I'm going to post our chat and tell everyone you're a tease. Your choice.",
    choices: [
      { text: "I'm reporting this to the school and police.", next: "report_end", trust: 30, feedback: "GOOD: Always report threats." },
      { text: "Please don't! What do you want?", next: "abuse_cycle", trust: -60, feedback: "DANGEROUS: Complying gives them total power." }
    ]
  },
  safe_end: { text: "DEBRIEF: You successfully navigated a grooming attempt.", choices: [{ text: "See Lessons", next: "restart" }] },
  report_end: { text: "DEBRIEF: Reporting stops the abuser from finding others.", choices: [{ text: "See Lessons", next: "restart" }] },
  sextortion_outcome: { text: "OUTCOME: This is 'Sextortion.' Tell a trusted adult immediately.", choices: [{ text: "See Lessons", next: "restart" }] },
  abuse_cycle: { text: "OUTCOME: Blackmail never stops. Get help.", choices: [{ text: "See Lessons", next: "restart" }] },
  restart: { text: "Game Over.", choices: [] }
};

function renderNode(id) {
  if (id === 'restart') { showResourceScreen(); return; }
  
  if (id === 'verification_test') {
    const header = document.getElementById('chat-header-name');
    if(header) header.textContent = "Sam";
  }

  const node = story[id];
  const choicesEl = document.getElementById('choices');
  const bubbleArea = document.getElementById('bubble-area');
  choicesEl.innerHTML = '';

  const typing = document.createElement('div');
  typing.className = 'typing-bubble';
  typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  bubbleArea.appendChild(typing);
  scrollStage();

  setTimeout(() => {
    typing.remove();
    
    if (node.text.includes("[Sam sends an AI-generated voice clip]")) {
      const cleanText = node.text.replace("[Sam sends an AI-generated voice clip]", "").replace(/\*/g, "").trim();
      appendBubble('other', cleanText);
      setTimeout(() => {
        appendBubble('other', "[VOICE_NOTE_TRIGGER]");
        setTimeout(() => appendBubble('other', "See?"), 1000);
      }, 800);
    } else {
      appendBubble('other', node.text);
    }

    node.choices.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = c.text;
      btn.onclick = () => {
        appendBubble('me', c.text);
        
    // Replace the trust update section in your app.js:
if (c.trust !== undefined) {
  trustScore = Math.max(0, Math.min(100, trustScore + c.trust));
  const meter = document.getElementById('safety-meter');
  if (meter) {
    meter.style.width = trustScore + "%";
    
    // Change colors
    if (trustScore > 60) meter.style.background = "#4cd964";
    else if (trustScore > 30) meter.style.background = "#ffcc00";
    else {
      meter.style.background = "#ff3b30";
      
      // TRIGGER THE GLITCH
      const video = document.querySelector('.background-video');
      if (video) {
        console.log("Glitch triggered! Score is: " + trustScore); // Check F12 console
        video.classList.add('trigger-glitch');
        setTimeout(() => {
          video.classList.remove('trigger-glitch');
        }, 1000); // 1 second of glitching
      } else {
        console.error("Could not find element with class .background-video");
      }
    }
  }
}

        choicesEl.innerHTML = ''; 
        setTimeout(() => {
          if (c.feedback) appendBubble('system', c.feedback);
          renderNode(c.next);
        }, 600);
      };
      choicesEl.appendChild(btn);
    });
  }, 1000);
}

function appendBubble(actor, text) {
  const area = document.getElementById('bubble-area');
  const div = document.createElement('div');
  div.className = `bubble ${actor === 'me' ? 'me' : actor === 'system' ? 'system' : ''}`;

  if (text === "[VOICE_NOTE_TRIGGER]") {
    div.innerHTML = `
      <div class="text" onclick="handleVoicePlay(this)" style="cursor:pointer;">
        <div class="voice-note-container">
          <div class="play-btn-circle">▶</div>
          <div class="voice-bars">
            <div class="voice-bar"></div><div class="voice-bar"></div><div class="voice-bar"></div>
            <div class="voice-bar"></div>
          </div>
          <span style="font-size: 10px; color: #8e8e93; margin-left: 5px;">0:04</span>
        </div>
      </div>`;
  } else {
    div.innerHTML = `<div class="text">${text}</div>`;
  }

  if (actor === 'system' && !learnedLessons.includes(text)) learnedLessons.push(text);
  area.appendChild(div);
  scrollStage();
}

function handleVoicePlay(element) {
  const audio = document.getElementById('deepfakeVoice');
  const icon = element.querySelector('.play-btn-circle');
  if (audio.paused) {
    audio.play();
    icon.textContent = "⏸";
    audio.onended = () => icon.textContent = "▶";
  } else {
    audio.pause();
    icon.textContent = "▶";
  }
}

function scrollStage() {
  const stage = document.getElementById('stage');
  if (stage) stage.scrollTop = stage.scrollHeight;
}

// --- GLOSSARY & QUIZ ---
const glossaryData = [
  { title: "Love-Bombing", text: "Excessive flattery used to create an intense bond quickly. It's designed to make you lower your guard early on." },
  { title: "Deepfakes", text: "Generative AI can mimic voices with tiny samples. Never trust audio/video alone as proof of identity." },
  { title: "Platform Switching", text: "Predators move to apps with 'Vanish Mode' to hide their history. Always stay on official, monitored apps." },
  { title: "Sextortion", text: "Using private images to blackmail you. If this happens, stop all contact and report to the police immediately." }
];

let currentCardIndex = 0;

function showResourceScreen() {
  currentCardIndex = 0;
  showScene('glossaryScene');
  setTimeout(setupGlossary, 50);
}

function setupGlossary() {
  const dotsContainer = document.getElementById('progressDots');
  dotsContainer.innerHTML = glossaryData.map((_, i) => `<div class="dot ${i === 0 ? 'active' : ''}"></div>`).join('');
  renderCard();
}

let countdown; 
function renderCard() {
  const container = document.getElementById('cardContainer');
  const data = glossaryData[currentCardIndex];
  
  // CRITICAL FIX: Hide the buttons at the start of every new card
  document.getElementById('nextCardBtn').style.display = 'none';
  document.getElementById('finishBtn').style.display = 'none';

  container.innerHTML = `
    <div class="flashcard" id="currentFlashcard" onclick="flipToBack()">
      <div class="card-front">
        <span>Term ${currentCardIndex + 1}</span>
        <h3>${data.title}</h3>
        <small>(Click to reveal explanation)</small>
      </div>
      <div class="card-back">
        <p>${data.text}</p>
        <div id="timer-box" style="margin-top:15px; font-weight:bold; color: #d33682;">
           Read carefully... <span id="seconds">7</span>s
        </div>
      </div>
    </div>
  `;
}

function flipToBack() {
  const card = document.getElementById('currentFlashcard');
  if (card && !card.classList.contains('flipped')) {
    card.classList.add('flipped');
    
    // Start the timer ONLY once the card is flipped to the back
    startReadTimer();
  }
}

function startReadTimer() {
  let timeLeft = 7;
  const secondsDisplay = document.getElementById('seconds');
  const timerBox = document.getElementById('timer-box');

  clearInterval(countdown);
  countdown = setInterval(() => {
    timeLeft--;
    if (secondsDisplay) secondsDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(countdown);
      if (timerBox) timerBox.innerHTML = "✅ Lesson Read";
      
      // Now show the buttons
      if (currentCardIndex < glossaryData.length - 1) {
        document.getElementById('nextCardBtn').style.display = 'block';
      } else {
        document.getElementById('finishBtn').style.display = 'block';
      }
    }
  }, 1000);
}
function showNextCard() {
  currentCardIndex++;
  
  // Clear the previous timer interval so it doesn't "double count"
  clearInterval(countdown); 
  
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentCardIndex));
  
  renderCard();
}

const quizData = [
  { question: "What is the primary goal of 'Love-Bombing'?", options: ["To be genuinely nice", "To make you lower your guard", "To help with homework"], answer: 1 },
  { question: "If 'Sam' asks to move to an app with 'Vanish Mode', you should:", options: ["Move there for privacy", "Refuse and stay on monitored apps", "Send a photo"], answer: 1 },
  { question: "Why is an AI voice note unreliable?", options: ["AI can only mimic famous people", "It's too expensive", "AI mimics voices with tiny samples"], answer: 2 },
  { question: "Why do predators want to switch to apps like Snapchat or WhatsApp?", options: ["They have better filters", "To hide the conversation history from others", "The connection is faster"], answer: 1 },
  { question: "If someone threatens to share your private photos unless you send more, you should:", options: ["Do what they say so they stop", "Delete your account and hide", "Stop contact and report it to a trusted adult or police"], answer: 2 }
];

let currentQuizIndex = 0;

function startQuiz() {
  currentQuizIndex = 0; 
  showScene('quizScene');
  renderQuiz();
}

function renderQuiz() {
  const q = quizData[currentQuizIndex];
  const progress = ((currentQuizIndex + 1) / quizData.length) * 100;
  
  const progressBar = document.getElementById('quizProgress');
  const questionEl = document.getElementById('quizQuestion');
  const optionsContainer = document.getElementById('quizOptions');
  const feedback = document.getElementById('quizFeedback');

  if (progressBar) progressBar.style.width = progress + '%';
  questionEl.textContent = q.question;
  optionsContainer.innerHTML = ''; 
  feedback.textContent = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'lofi-btn';
    btn.style.width = "100%";
    btn.textContent = opt;
    
    btn.onclick = () => {
      if (i === q.answer) {
        feedback.textContent = "✅ Correct!";
        feedback.style.color = "#859900";
        optionsContainer.style.pointerEvents = "none";

       setTimeout(() => {
          optionsContainer.style.pointerEvents = "auto";
          currentQuizIndex++;
          
          if (currentQuizIndex < quizData.length) {
            renderQuiz();
          } else {
            // SUCCESS STATE - BADGES
            if (progressBar) progressBar.style.width = '100%';
            feedback.textContent = ""; 
            
            let badgeIcon = trustScore >= 80 ? "🛡️" : (trustScore >= 50 ? "🔍" : "⚠️");
            let badgeName = trustScore >= 80 ? "Digital Guardian" : (trustScore >= 50 ? "Privacy Apprentice" : "Easy Target");

            questionEl.innerHTML = `🎉 Session Complete!<br><div style="font-size: 50px; margin: 10px;">${badgeIcon}</div><strong>Rank: ${badgeName}</strong><br><small>Safety Score: ${trustScore}%</small>`;
            optionsContainer.innerHTML = '<button class="lofi-btn" onclick="location.reload()">Restart Simulation</button>';
          }
        }, 1200);
      } else {
        feedback.textContent = "❌ Try again!";
        feedback.style.color = "#d33682";
        optionsContainer.classList.add('shake');
        setTimeout(() => optionsContainer.classList.remove('shake'), 400);
      }
    };
    optionsContainer.appendChild(btn);
  });
}