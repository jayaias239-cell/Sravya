document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(TextPlugin);

    const bgAudio = document.getElementById('audio-bgm');
    const voiceAudio = document.getElementById('audio-voice');
    const stampAudio = document.getElementById('audio-stamp');

    const voiceScript = `Hey Buddy...

B.Tech lo start ayina manna ee journey... ippudu UPSC daggara aagi untundi emo kani, manna lakshyam mathram chala peddadi.

Ee rendu attempts fail ayyam ani eppudu badha padaku. Endukante, manam odipoledu... gelavadaniki kavalsina experience ni sampadhincham anthe. Nuvvu IAS officer ga aa white car lo velthunte chudali annade naa korika.

Next attempt manadhi... ee sari success manalni vethukkuntu ravali. Eppudaina neeku preparation lo chiraku occhina, ledha neerasam occhina... okkasari venakki thirigi chudu, nee thodu ga, nee nammakam ga, nee fight lo nee partner ga nenu eppudu unta.

LBSNAA lo manam idharam kalisi photo dhigali... adhe naa dream. Study hard buddy, the country is waiting for an officer like you.

Let's crack it together! All the best! ❤️`;

    function switchScreen(oldId, newId) {
        const oldScreen = document.getElementById(oldId);
        const newScreen = document.getElementById(newId);
        oldScreen.classList.remove('active-screen');
        oldScreen.classList.add('hidden-screen');
        setTimeout(() => {
            newScreen.classList.remove('hidden-screen');
            newScreen.classList.add('active-screen');
        }, 1000); 
    }

    // 1. Break Seal -> Earphones -> Gallery
    window.breakSeal = function() {
        const file = document.getElementById('gov-file');
        const seal = document.getElementById('wax-seal-btn');
        
        try { if(stampAudio) stampAudio.play().catch(e=>e); } catch(err) {}

        const tl = gsap.timeline();
        tl.to(seal, { scale: 0, opacity: 0, duration: 0.3 })
          .to(file, { rotationX: 90, opacity: 0, scale: 1.5, duration: 1, ease: "power2.in" })
          .add(() => {
              switchScreen('intro-screen', 'earphone-screen');
              setTimeout(() => {
                  switchScreen('earphone-screen', 'gallery-screen');
                  try { if(bgAudio) { bgAudio.volume = 0.5; bgAudio.play().catch(e=>e); } } catch(err) {}
                  startGallery();
              }, 3000);
          });
    }

    // 2. 6-Photo Gallery
    function startGallery() {
        const slides = document.querySelectorAll('.slide');
        let current = 0;
        
        const slideInterval = setInterval(() => {
            slides[current].classList.remove('active-slide');
            current++;
            
            if(current < 6) {
                slides[current].classList.add('active-slide');
            } else {
                clearInterval(slideInterval);
                setTimeout(() => {
                    switchScreen('gallery-screen', 'grad-screen');
                    playCoreSequence();
                }, 2000);
            }
        }, 5000); 
    }

    // 3. Voice Sync (45 Secs)
    function playCoreSequence() {
        if(typeof gsap !== 'undefined') gsap.to(bgAudio, { volume: 0.15, duration: 2 });
        
        setTimeout(() => {
            try { if(voiceAudio) { voiceAudio.volume = 1.0; voiceAudio.play().catch(e=>e); } } catch(e){}
            startTypingSync();
            setTimeout(endCoreSequence, 47000); 
        }, 1500);
    }

    function startTypingSync() {
        const textEl = document.getElementById('voice-text');
        const container = document.querySelector('.typing-container');
        let i = 0;
        
        const audioDurationMs = 45000; 
        const delayPerChar = audioDurationMs / voiceScript.length;

        function type() {
            if (i < voiceScript.length) {
                if(voiceScript.charAt(i) === '\n') textEl.innerHTML += '<br>';
                else textEl.innerHTML += voiceScript.charAt(i);
                
                container.scrollTop = container.scrollHeight;
                i++;
                setTimeout(type, delayPerChar);
            } else {
                document.getElementById('cursor').style.display = 'none';
            }
        }
        type();
    }

    function endCoreSequence() {
        try { if(bgAudio) { bgAudio.play().catch(e=>e); gsap.to(bgAudio, { volume: 0.7, duration: 3 }); } } catch(e){} 
        switchScreen('grad-screen', 'finale-screen');
        setTimeout(playMajesticFinale, 1500);
    }

    // 4. GSAP SVG DRAWING & PENS
    function playMajesticFinale() {
        const tl = gsap.timeline();
        
        tl.fromTo(".chakra-ring", { strokeDasharray: 300, strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 1.5, ease: "power2.out" })
        .fromTo(".chakra-spokes path", { strokeDasharray: 45, strokeDashoffset: 45 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" }, "-=1")
        .fromTo(".chakra-center", { opacity: 0 }, { opacity: 1, duration: 0.5 }, "-=0.5")
        .add(() => {
            gsap.to("#ashoka-chakra", { rotation: 360, duration: 15, repeat: -1, ease: "none", transformOrigin: "50px 50px" });
            confetti({ particleCount: 200, spread: 360, origin: { y: 0.4 }, colors: ['#D4AF37', '#FF9933', '#FFFFFF', '#138808'], gravity: 0.5, scalar: 1.2 });
        })
        
        // Type Name
        .to("#finale-name-text", { duration: 2, text: "SRAVYA REDDY, IAS", ease: "none", delay: 0.5 })

        // Pen 1 draws underline
        .to("#pen-1", { opacity: 1, duration: 0.3 })
        .to("#pen-1", { left: "100%", duration: 1.5, ease: "power1.inOut" })
        .to("#name-line", { width: "100%", duration: 1.5, ease: "power1.inOut" }, "<")
        .to("#pen-1", { opacity: 0, duration: 0.3 }) 

        // Reveal Quote
        .fromTo("#final-quote", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" })

        // Pen 2 draws underline
        .to("#pen-2", { opacity: 1, duration: 0.3 })
        .to("#pen-2", { left: "100%", duration: 1.5, ease: "power1.inOut" })
        .to("#quote-line", { width: "100%", duration: 1.5, ease: "power1.inOut" }, "<")
        .to("#pen-2", { x: window.innerWidth, y: -500, rotation: 45, opacity: 0, duration: 1, ease: "power2.in" })

        // Reveal Buttons
        .to(".whatsapp-wrapper", { opacity: 1, duration: 1 });
    }
});