// ===== EDIT YOUR DETAILS HERE =====

const FORM_ENDPOINT = "";

const LINKS = {
  email: "mohammadshakib3500@gmail.com",
  whatsapp: "+8801872083071",
  instagram: "https://www.instagram.com/hijibiji_hijibiji_0_0?lqvp=MTNnMHJxY2tvdW4xdQ==",
  facebook: "https://www.facebook.com/share/1L1qEZniRi/",
  linkedin: "https://www.linkedin.com/in/mr-shakib-al-hasan-6834ba324",
  adobeStock: "https://stock.adobe.com/contributor/212941940/Lush%20Lense",
  behance: "",
  dribbble: ""
};

const PROJECTS = [
["Café website","Website Design","A warm, menu-first site for an imagined café.","Make the menu and hours quick to find."],
["App launch page","Landing Page Design","A single-goal page for an imagined app.","Lead the eye to one sign-up action."],
["Booking flow","UI/UX Design","Screens for an imagined booking service.","Cut booking to three clear steps."],
["Studio identity","Brand Identity","Colors and type for an imagined studio.","Stay consistent everywhere."],
["Monogram","Logo Design","A mark for an imagined maker.","Stay legible at small sizes."],
["Launch posts","Social Media Design","A post series for an imagined launch.","Be recognisable in a feed."],
["Event poster","Graphic Design","A poster for an imagined exhibition.","Make date and place readable."],
["Sale campaign","Marketing Creatives","Ad artwork for an imagined offer.","State the offer first."],
["Form study","Experimental Artwork","A study in shape and color.","Explore composition freely."]
].map(([title,category,overview,goal],i)=>({title:'Sample: '+title,category,overview,goal,tech:i<2?'HTML, CSS, JavaScript':'Design concept',image:`assets/images/sample${i+1}.svg`}));
const SKILLS={"Web & Digital Design":["Website Design","Responsive Web Design","UI Design","UX Design","Landing Page Design","Web Interface Design"],"Graphic & Creative Design":["Brand Identity Design","Logo Design","Social Media Design","Poster Design","Marketing Creatives","Typography","Packaging Design"],"Development":["HTML5","CSS3","JavaScript","Responsive Development","Website Customization"]};
const SERVICES=[["◱","Website Design","Modern, responsive, user-friendly websites for businesses and individuals."],["▤","Landing Page Design","Conversion-focused landing pages with clear layouts and compelling visuals."],["◎","UI/UX Design","Beautiful, functional interfaces with attention to usability."],["◆","Brand Identity Design","Memorable visual identities that communicate a brand’s personality."],["✎","Logo Design","Unique and professional logo concepts."],["▧","Graphic Design","Creative materials for marketing, promotions and digital platforms."],["❖","Social Media Design","Consistent, engaging graphics for social platforms."]];
const STEPS=[["Discover","Understand your requirements, objectives and expectations."],["Research","Explore directions, references and visual possibilities."],["Plan","Set a clear design concept and project direction."],["Design","Turn ideas into polished visuals."],["Refine & Deliver","Improve, check details and deliver."]];
const JOURNEY=["Education","Learning milestones","Professional experience","Creative achievements","Important projects"];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
$('#skillList').innerHTML=Object.entries(SKILLS).map(([k,v])=>`<div><h3>${k}</h3><ul>${v.map(s=>`<li>${s}</li>`).join('')}</ul></div>`).join('');
$('#serviceList').innerHTML=SERVICES.map(([i,t,d])=>`<div><dt><span aria-hidden="true">${i}</span>${t}</dt><dd>${d}</dd></div>`).join('');
$('#steps').innerHTML=STEPS.map(([t,d])=>`<li><h3>${t}</h3><p>${d}</p></li>`).join('');
$('#timeline').innerHTML=JOURNEY.map(t=>`<li><h3>${t}</h3><p>Placeholder: add your real details here.</p></li>`).join('');
$('#quotes').innerHTML=[1,2,3].map(n=>`<blockquote><p>Placeholder for future client feedback.</p><p>○ Client photo<br><strong>Client name ${n}</strong><br>Project category</p></blockquote>`).join('');
const href=(k,v)=>k==='email'?'mailto:'+v:k==='whatsapp'?'https://wa.me/'+v.replace(/\D/g,''):v;

$$('.contacts').forEach(e => {
  const contactItems = [
    {key:'email', label:'Email', value:LINKS.email, icon:'gmail', text:LINKS.email},
    {key:'whatsapp', label:'WhatsApp', value:LINKS.whatsapp, icon:'whatsapp', text:'Chat on WhatsApp'},
    {key:'instagram', label:'Instagram', value:LINKS.instagram, icon:'instagram', text:'Visit Instagram'},
    {key:'facebook', label:'Facebook', value:LINKS.facebook, icon:'facebook', text:'Visit Facebook'},
    {key:'linkedin', label:'LinkedIn', value:LINKS.linkedin, icon:'linkedin', text:'Visit LinkedIn'},
    {key:'adobeStock', label:'Adobe Stock', value:LINKS.adobeStock, icon:'adobe', text:'Visit Adobe Stock'}
  ].filter(item => item.value);

  e.innerHTML = `
    <li class="contact-name">
      <span class="contact-initials">MS</span>
      <span>
        <strong>Md Shakib Al Hasan</strong>
        <small>Creative Designer & Web Developer</small>
      </span>
    </li>
    ${contactItems.map(item => `
      <li>
        <a class="contact-link"
           href="${href(item.key, item.value)}"
           ${item.key !== 'email' ? 'target="_blank" rel="noopener noreferrer"' : ''}>
          <span class="contact-icon">
            <img src="https://cdn.simpleicons.org/${item.icon}/eeece8"
                 alt="" aria-hidden="true">
          </span>
          <span class="contact-info">
            <small>${item.label}</small>
            <strong>${item.text}</strong>
          </span>
          <span class="contact-arrow" aria-hidden="true">↗</span>
        </a>
      </li>
    `).join('')}
  `;
});

$$('.social').forEach(e=>e.innerHTML=Object.entries(LINKS).filter(x=>x[1]).map(([k,v])=>`<a href="${href(k,v)}">${k}</a>`).join(''));
$('#year').textContent=new Date().getFullYear();
let shown=PROJECTS,cur=0;const modal=$('#modal');
function grid(cat){shown=PROJECTS.filter(p=>cat==='All'||p.category===cat);
$('#grid').innerHTML=shown.map((p,i)=>`<button data-i="${i}"><div class="art"><img src="${p.image}" alt="${p.title} preview" loading="lazy" width="800" height="${600+(PROJECTS.indexOf(p)%3)*150}"></div><h3>${p.title}</h3><p>${p.category}. ${p.overview}</p></button>`).join('');
$$('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat))}
$('#filters').innerHTML=['All',...new Set(PROJECTS.map(p=>p.category))].map(c=>`<button>${c}</button>`).join('');
$('#filters').onclick=e=>{if(e.target.matches('button'))grid(e.target.textContent)};
function show(i){cur=(i+shown.length)%shown.length;const p=shown[cur];
$('#detail').innerHTML=`<h2 id="mTitle">${p.title}</h2><p>${p.category}</p><div class="art"><img src="${p.image}" alt="${p.title} full preview" title="Click to zoom"></div><h3>Overview</h3><p>${p.overview}</p><h3>Design objective</h3><p>${p.goal}</p><h3>Technologies</h3><p>${p.tech}</p>`}
$('#grid').onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);modal.showModal()}};
$('#detail').onclick=e=>{if(e.target.tagName==='IMG')e.target.classList.toggle('full')};
$('#close').onclick=()=>modal.close();$('#prev').onclick=()=>show(cur-1);$('#next').onclick=()=>show(cur+1);grid('All');
const menu=$('#menu'),nav=$('#nav'),setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.tagName==='A')setMenu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
if('IntersectionObserver' in window){document.documentElement.classList.add('js');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#nav a:not(.btn)').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'});$$('section').forEach(s=>spy.observe(s));
const rev=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')));$$('section h2').forEach(h=>rev.observe(h))}
const COUNT=64,cv=$('#turn'),ctx=cv.getContext('2d'),scrub=$('#scrub'),hero=$('#home'),still=matchMedia('(prefers-reduced-motion: reduce)');
let pos=0,target=0,drawn=-1,raf=0,start=null;
const frames=Array.from({length:COUNT},(_,i)=>{const im=new Image();im.onload=()=>{if(i===Math.round(pos))tick()};im.src=`assets/animations/f${String(i).padStart(3,'0')}.jpg`;return im});
scrub.max=COUNT-1;
function tick(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{pos=still.matches||Math.abs(target-pos)<.1?target:pos+(target-pos)*.18;
const i=Math.round(pos),im=frames[i];if(i!==drawn&&im.complete&&im.naturalWidth){ctx.drawImage(im,0,0,720,1280);drawn=i;cv.dataset.frame=i}
scrub.value=i;if(pos!==target)tick()})}
const go=f=>{target=Math.max(0,Math.min(COUNT-1,f));tick()};
hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const r=hero.getBoundingClientRect();go(((e.clientX-r.left)/r.width-.1)/.8*(COUNT-1))}});
hero.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')go(0)});
cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){start=[e.clientX,target];cv.setPointerCapture(e.pointerId)}});
cv.addEventListener('pointermove',e=>{if(start)go(start[1]+(e.clientX-start[0])/cv.clientWidth*COUNT*1.2)});
cv.onpointerup=cv.onpointercancel=()=>start=null;scrub.oninput=()=>go(+scrub.value);
$('#form').onsubmit=async e=>{e.preventDefault();const f=e.target,s=$('#status'),all=[...f.elements].filter(x=>x.name);
const bad=all.filter(x=>!x.checkValidity()||(x.required&&!x.value.trim())||(x.name==='message'&&x.value.trim().length<20));
all.forEach(x=>x.setAttribute('aria-invalid',bad.includes(x)));
if(bad.length){const n={name:'Enter your name.',email:'Enter a valid email address.',type:'Choose a project type.',message:'Describe your project in at least 20 characters.'};s.textContent=bad.map(x=>n[x.name]).join(' ');bad[0].focus();return}
if(!FORM_ENDPOINT){s.textContent='This form is not connected yet, so nothing was sent. Please use the contact details on this page.';return}
s.textContent='Sending…';try{const r=await fetch(FORM_ENDPOINT,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();s.textContent='Your inquiry was sent.'}catch{s.textContent='Your inquiry was not sent. Check your connection and try again.'}};


/* ===== FUN ZONE INTERACTIONS ===== */

(() => {
  const get = id => document.getElementById(id);

  
  // 01. QUICK QUIZ - JSON QUESTION BANK

  const quizQuestion = get("quiz-question");
  const quizOptions = get("quiz-options");
  const quizFeedback = get("quiz-feedback");
  const quizAction = get("quiz-action");
  const quizProgress = get("quiz-progress");

  if (quizQuestion && quizOptions && quizFeedback &&
      quizAction && quizProgress) {

    let allQuestions = [];
    let questions = [];
    let index = 0;
    let score = 0;
    let answered = false;
    let started = false;

    const QUESTIONS_PER_GAME = 10;

    // Load JSON question bank
    async function loadQuestionBank() {
      quizQuestion.textContent = "Loading questions...";
      quizProgress.textContent = "Connecting question bank";
      quizAction.disabled = true;

      try {
        const response = await fetch(
          "./quiz-data/quiz-question-bank-1000.json"
        );

        if (!response.ok) {
          throw new Error("Question bank could not be loaded.");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("Invalid question bank.");
        }

        allQuestions = data.filter(q =>
          q.question &&
          Array.isArray(q.options) &&
          q.options.length > 1 &&
          Number.isInteger(q.answer) &&
          q.answer >= 0 &&
          q.answer < q.options.length
        );

        if (allQuestions.length === 0) {
          throw new Error("No valid questions found.");
        }

        quizQuestion.textContent =
          `Ready to play with ${allQuestions.length} questions!`;

        quizProgress.textContent =
          `${allQuestions.length} questions available`;

        quizAction.textContent = "Start Quiz";
        quizAction.disabled = false;

      } catch (error) {
        console.error(error);

        quizQuestion.textContent =
          "Unable to load questions.";

        quizFeedback.textContent =
          "Please check your JSON file path and try again.";

        quizProgress.textContent = "Loading failed";
      }
    }

    // Select random questions
    function startQuiz() {
      questions = [...allQuestions]
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.min(QUESTIONS_PER_GAME, allQuestions.length));

      index = 0;
      score = 0;
      started = true;

      showQuestion();
    }

    // Display question
    function showQuestion() {
      const q = questions[index];

      answered = false;

      quizQuestion.textContent = q.question;
      quizOptions.innerHTML = "";
      quizFeedback.textContent = "";

      quizProgress.textContent =
        `Question ${index + 1} of ${questions.length}`;

      quizAction.textContent = "Choose an answer";
      quizAction.disabled = true;

      q.options.forEach((option, i) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => {
          if (answered) return;

          answered = true;

          const correct = i === q.answer;

          if (correct) score++;

          [...quizOptions.children].forEach((btn, n) => {
            btn.disabled = true;

            if (n === q.answer) {
              btn.classList.add("is-correct");
            } else if (n === i) {
              btn.classList.add("is-wrong");
            }
          });

          quizFeedback.textContent = correct
            ? "Correct! " + (q.explanation || "")
            : "Incorrect! " + (q.explanation || "");

          quizAction.disabled = false;

          quizAction.textContent =
            index === questions.length - 1
              ? "See my result"
              : "Next question";
        });

        quizOptions.appendChild(button);
      });
    }

    // Display result
    function showResult() {
      quizQuestion.textContent =
        `You scored ${score} out of ${questions.length}!`;

      quizOptions.innerHTML = "";

      quizProgress.textContent = "Quiz completed";

      quizFeedback.textContent =
        score === questions.length
          ? "Perfect score! You're a quiz master!"
          : score >= Math.ceil(questions.length * 0.6)
            ? "Great job! Keep learning!"
            : "Nice try! Practice makes progress.";

      quizAction.textContent = "Play again";
      quizAction.disabled = false;

      started = false;
    }

    // Quiz button
    quizAction.addEventListener("click", () => {
      if (!started) {
        if (allQuestions.length === 0) return;
        startQuiz();
        return;
      }

      if (!answered) return;

      if (index < questions.length - 1) {
        index++;
        showQuestion();
      } else {
        showResult();
      }
    });

    // Load bank when page opens
    loadQuestionBank();
  }

  // 01. QUICK QUIZ - JSON QUESTION BANK

  const quizQuestion = get("quiz-question");
  const quizOptions = get("quiz-options");
  const quizFeedback = get("quiz-feedback");
  const quizAction = get("quiz-action");
  const quizProgress = get("quiz-progress");

  if (quizQuestion && quizOptions && quizFeedback &&
      quizAction && quizProgress) {

    let allQuestions = [];
    let questions = [];
    let index = 0;
    let score = 0;
    let answered = false;
    let started = false;

    const QUESTIONS_PER_GAME = 10;

    // Load JSON question bank
    async function loadQuestionBank() {
      quizQuestion.textContent = "Loading questions...";
      quizProgress.textContent = "Connecting question bank";
      quizAction.disabled = true;

      try {
        const response = await fetch(
          "./quiz-data/quiz-question-bank-1000.json"
        );

        if (!response.ok) {
          throw new Error("Question bank could not be loaded.");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("Invalid question bank.");
        }

        allQuestions = data.filter(q =>
          q.question &&
          Array.isArray(q.options) &&
          q.options.length > 1 &&
          Number.isInteger(q.answer) &&
          q.answer >= 0 &&
          q.answer < q.options.length
        );

        if (allQuestions.length === 0) {
          throw new Error("No valid questions found.");
        }

        quizQuestion.textContent =
          `Ready to play with ${allQuestions.length} questions!`;

        quizProgress.textContent =
          `${allQuestions.length} questions available`;

        quizAction.textContent = "Start Quiz";
        quizAction.disabled = false;

      } catch (error) {
        console.error(error);

        quizQuestion.textContent =
          "Unable to load questions.";

        quizFeedback.textContent =
          "Please check your JSON file path and try again.";

        quizProgress.textContent = "Loading failed";
      }
    }

    // Select random questions
    function startQuiz() {
      questions = [...allQuestions]
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.min(QUESTIONS_PER_GAME, allQuestions.length));

      index = 0;
      score = 0;
      started = true;

      showQuestion();
    }

    // Display question
    function showQuestion() {
      const q = questions[index];

      answered = false;

      quizQuestion.textContent = q.question;
      quizOptions.innerHTML = "";
      quizFeedback.textContent = "";

      quizProgress.textContent =
        `Question ${index + 1} of ${questions.length}`;

      quizAction.textContent = "Choose an answer";
      quizAction.disabled = true;

      q.options.forEach((option, i) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => {
          if (answered) return;

          answered = true;

          const correct = i === q.answer;

          if (correct) score++;

          [...quizOptions.children].forEach((btn, n) => {
            btn.disabled = true;

            if (n === q.answer) {
              btn.classList.add("is-correct");
            } else if (n === i) {
              btn.classList.add("is-wrong");
            }
          });

          quizFeedback.textContent = correct
            ? "Correct! " + (q.explanation || "")
            : "Incorrect! " + (q.explanation || "");

          quizAction.disabled = false;

          quizAction.textContent =
            index === questions.length - 1
              ? "See my result"
              : "Next question";
        });

        quizOptions.appendChild(button);
      });
    }

    // Display result
    function showResult() {
      quizQuestion.textContent =
        `You scored ${score} out of ${questions.length}!`;

      quizOptions.innerHTML = "";

      quizProgress.textContent = "Quiz completed";

      quizFeedback.textContent =
        score === questions.length
          ? "Perfect score! You're a quiz master!"
          : score >= Math.ceil(questions.length * 0.6)
            ? "Great job! Keep learning!"
            : "Nice try! Practice makes progress.";

      quizAction.textContent = "Play again";
      quizAction.disabled = false;

      started = false;
    }

    // Quiz button
    quizAction.addEventListener("click", () => {
      if (!started) {
        if (allQuestions.length === 0) return;
        startQuiz();
        return;
      }

      if (!answered) return;

      if (index < questions.length - 1) {
        index++;
        showQuestion();
      } else {
        showResult();
      }
    });

    // Load bank when page opens
    loadQuestionBank();
  }


  const questions = [
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Mercury"],
      answer: 1,
      info: "Mars is known as the Red Planet because of its reddish surface."
    },
    {
      question: "How many sides does an octagon have?",
      options: ["Five", "Six", "Eight", "Ten"],
      answer: 2,
      info: "An octagon is a polygon with eight sides."
    },
    {
      question: "What does CSS mainly control on a website?",
      options: [
        "Visual style and layout",
        "Website domain",
        "Server database",
        "Internet connection"
      ],
      answer: 0,
      info: "CSS controls the appearance and layout of web pages."
    },
    {
      question: "Which is the largest ocean on Earth?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      answer: 3,
      info: "The Pacific Ocean is the largest ocean on Earth."
    },
    {
      question: "How many minutes are in 1.5 hours?",
      options: ["60", "75", "90", "120"],
      answer: 2,
      info: "1.5 hours equals 90 minutes."
    }
  ];

  const quizQuestion = get("quiz-question");
  const quizOptions = get("quiz-options");
  const quizFeedback = get("quiz-feedback");
  const quizAction = get("quiz-action");
  const quizProgress = get("quiz-progress");

  if (quizQuestion && quizOptions && quizFeedback &&
      quizAction && quizProgress) {

    let index = 0;
    let score = 0;
    let answered = false;
    let started = false;

    function showQuestion() {
      const q = questions[index];
      answered = false;

      quizQuestion.textContent = q.question;
      quizOptions.innerHTML = "";
      quizFeedback.textContent = "";
      quizProgress.textContent =
        `Question ${index + 1} of ${questions.length}`;

      quizAction.textContent = "Choose an answer";
      quizAction.disabled = true;

      q.options.forEach((option, i) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => {
          if (answered) return;

          answered = true;

          const correct = i === q.answer;

          if (correct) score++;

          [...quizOptions.children].forEach((btn, n) => {
            btn.disabled = true;

            if (n === q.answer) {
              btn.classList.add("is-correct");
            } else if (n === i) {
              btn.classList.add("is-wrong");
            }
          });

          quizFeedback.textContent = correct
            ? "Correct! " + q.info
            : "Not quite. " + q.info;

          quizAction.disabled = false;
          quizAction.textContent =
            index === questions.length - 1
              ? "See my result"
              : "Next question";
        });

        quizOptions.appendChild(button);
      });
    }

    function showResult() {
      quizQuestion.textContent =
        `You scored ${score} out of ${questions.length}!`;

      quizOptions.innerHTML = "";

      quizProgress.textContent = "Quiz completed";

      quizFeedback.textContent =
        score === 5
          ? "Perfect score! You're a quiz master!"
          : score >= 3
            ? "Great job! Keep learning and exploring."
            : "Nice try! Practice makes progress.";

      quizAction.textContent = "Play again";
      quizAction.disabled = false;

      started = false;
    }

    quizQuestion.textContent =
      "Ready for five quick questions?";

    quizProgress.textContent = "5 questions";
    quizAction.textContent = "Start Quiz";

    quizAction.addEventListener("click", () => {
      if (!started) {
        index = 0;
        score = 0;
        started = true;
        showQuestion();
        return;
      }

      if (!answered) return;

      if (index < questions.length - 1) {
        index++;
        showQuestion();
      } else {
        showResult();
      }
    });
  }

  // 02. NUMBER HUNT

  const guessInput = get("guess-input");
  const guessButton = get("guess-submit");
  const guessReset = get("guess-reset");
  const guessFeedback = get("guess-feedback");

  if (guessInput && guessButton && guessReset && guessFeedback) {

    let secretNumber;
    let attempts;
    let finished;

    function resetGame() {
      secretNumber = Math.floor(Math.random() * 20) + 1;
      attempts = 5;
      finished = false;

      guessInput.value = "";
      guessInput.disabled = false;
      guessButton.disabled = false;
      guessReset.hidden = true;

      guessFeedback.textContent =
        "You have 5 attempts. Make your first guess!";
    }

    function makeGuess() {
      if (finished) return;

      const value = guessInput.value.trim();
      const guess = Number(value);

      if (
        value === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 20
      ) {
        guessFeedback.textContent =
          "Enter a whole number between 1 and 20.";
        return;
      }

      attempts--;

      if (guess === secretNumber) {
        guessFeedback.textContent =
          `Amazing! You found ${secretNumber} in ${5 - attempts} attempt(s)!`;
        finished = true;
      } else if (attempts === 0) {
        guessFeedback.textContent =
          `Game over! The secret number was ${secretNumber}.`;
        finished = true;
      } else {
        guessFeedback.textContent =
          `${guess < secretNumber ? "Go higher!" : "Go lower!"} ${attempts} attempts left.`;
      }

      guessInput.value = "";

      if (finished) {
        guessInput.disabled = true;
        guessButton.disabled = true;
        guessReset.hidden = false;
      }
    }

    guessButton.addEventListener("click", makeGuess);

    guessInput.addEventListener("keydown", e => {
      if (e.key === "Enter") makeGuess();
    });

    guessReset.addEventListener("click", resetGame);

    resetGame();
  }

  // 03. RANDOM CHALLENGE

  const challenges = [
    "Explain something you learned today in 30 seconds.",
    "Sketch a logo using only two shapes.",
    "Write a creative story in just six words.",
    "Learn one new keyboard shortcut today.",
    "Teach a friend one useful thing you know.",
    "Design a tiny poster for an imaginary event.",
    "List three questions you want to explore.",
    "Describe your favourite app in three words.",
    "Create a simple drawing in two minutes.",
    "Learn five new English words today."
  ];

  const challengeButton = get("challenge-button");
  const challengeText = get("challenge-text");

  let previousChallenge = -1;

  if (challengeButton && challengeText) {
    challengeButton.addEventListener("click", () => {
      let next;

      do {
        next = Math.floor(Math.random() * challenges.length);
      } while (
        next === previousChallenge &&
        challenges.length > 1
      );

      previousChallenge = next;
      challengeText.textContent = challenges[next];
    });
  }

  // 04. SECRET SURPRISE

  const surprises = [
    "Small progress is still progress. Keep going!",
    "Your next great idea might start with an experiment.",
    "Take a little break. Your brain deserves it.",
    "Curiosity looks good on you!",
    "Send someone a kind message and make their day.",
    "A new day means a new chance to create something.",
    "You are capable of learning more than you think.",
    "Plot twist: you are doing better than you realise!"
  ];

  const surpriseButton = get("surprise-button");
  const surpriseText = get("surprise-text");

  let previousSurprise = -1;

  if (surpriseButton && surpriseText) {
    surpriseButton.addEventListener("click", () => {
      let next;

      do {
        next = Math.floor(Math.random() * surprises.length);
      } while (
        next === previousSurprise &&
        surprises.length > 1
      );

      previousSurprise = next;
      surpriseText.textContent = surprises[next];
    });
  }

})();


