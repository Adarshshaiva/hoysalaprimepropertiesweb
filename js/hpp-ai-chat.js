/**
 * Hoysala Prime Properties (HPP) - AI Assistant & Voice Chat Engine
 * Author: Antigravity AI
 */

(function () {
    "use strict";

    // Knowledge Base for Hoysala Prime Properties
    const HPP_INFO = {
        name: "Hoysala Prime Properties (HPP)",
        phone: "+91 78996 97494",
        phoneRaw: "917899697494",
        address: "MG Road, Vidya Nagar, Hassan, Karnataka 573201",
        hours: "Monday – Saturday: 9:30 AM – 7:00 PM, Sunday: By Appointment (Site Visits Active)",
        regions: "Hassan, Bengaluru, Mysuru, and high-growth Karnataka corridors",
        offerings: "Approved residential plots, gated community layouts, luxury villas, commercial land, and high-appreciation real estate investments"
    };

    // AI Intent Classifier & Response Generator
    function getAIResponse(userText) {
        const text = userText.toLowerCase().trim();

        // 1. Greetings
        if (/^(hi|hello|hey|namaste|good morning|good afternoon|good evening|greetings)/i.test(text)) {
            return `Hello! 👋 Welcome to <strong>Hoysala Prime Properties (HPP)</strong>. I am your AI Property Advisor. We specialize in verified residential plots, gated community layouts, and prime real estate in Hassan and Bengaluru. How can I assist you today?`;
        }

        // 2. Contact / Phone / Call
        if (text.includes("phone") || text.includes("contact") || text.includes("call") || text.includes("number") || text.includes("reach") || text.includes("mobile")) {
            return `You can contact Hoysala Prime Properties directly at <strong><a href="tel:+917899697494" style="color: #dfbb42; text-decoration: underline;">+91 78996 97494</a></strong>.<br><br>Our team is available Monday to Saturday (9:30 AM – 7:00 PM), and our executives are on standby for site visits every day!`;
        }

        // 3. Address / Location / Office / Where
        if (text.includes("address") || text.includes("location") || text.includes("office") || text.includes("where") || text.includes("map") || text.includes("visit us")) {
            return `📍 <strong>Our Office Address:</strong><br>${HPP_INFO.address}.<br><br>We are centrally located on MG Road, Vidya Nagar, Hassan. Feel free to drop by or call us at <strong>+91 78996 97494</strong> to schedule a meeting.`;
        }

        // 4. Plots / Layouts / Properties / Available / Sites
        if (text.includes("plot") || text.includes("layout") || text.includes("site") || text.includes("property") || text.includes("available") || text.includes("villa") || text.includes("land")) {
            return `🏡 <strong>Available Properties & Layouts:</strong><br>We offer premium, ready-for-registration properties including:
            <ul style="margin: 6px 0 6px 18px; padding: 0;">
                <li><strong>Gated Residential Layouts:</strong> Fully developed sites in prime growth corridors of Hassan & Bengaluru.</li>
                <li><strong>Dimensions:</strong> Standard 30x40, 30x50, 40x60, and custom corner/commercial dimensions.</li>
                <li><strong>Infrastructure:</strong> Wide asphalt tar roads, underground drainage (UGD), 24/7 water supply, electricity, street lighting, and parks.</li>
                <li><strong>Approvals:</strong> 100% DC converted with required DTCP / local authority approvals.</li>
            </ul>
            Would you like to schedule a free site visit this week?`;
        }

        // 5. Price / Cost / Rate / Budget / Investment
        if (text.includes("price") || text.includes("cost") || text.includes("rate") || text.includes("budget") || text.includes("invest") || text.includes("how much") || text.includes("sqft") || text.includes("sq ft")) {
            return `💰 <strong>Pricing & Investment:</strong><br>Our property prices vary depending on the layout location, dimension, and road facing. All our projects are chosen in high-appreciation zones ensuring <strong>high capital growth</strong> and strong returns.<br><br>For specific layout pricing and quotation sheets, call <strong>+91 78996 97494</strong> or click below to message us directly on WhatsApp!`;
        }

        // 6. Site Visit / Book Visit / Inspection
        if (text.includes("site visit") || text.includes("visit") || text.includes("see property") || text.includes("booking") || text.includes("book") || text.includes("inspection")) {
            return `🚗 <strong>Free Guided Site Visits:</strong><br>We arrange free personalized site visits for you and your family on both weekdays and weekends! Our executive will accompany you to show the layout, development status, and surrounding connectivity.<br><br>Call or WhatsApp us at <strong>+91 78996 97494</strong> to book your slot today!`;
        }

        // 7. Legal / Documents / Khata / RERA / Approval / Clear Title
        if (text.includes("legal") || text.includes("document") || text.includes("title") || text.includes("khata") || text.includes("approval") || text.includes("safe") || text.includes("rera") || text.includes("ec")) {
            return `📜 <strong>100% Clear Title & Legal Guarantee:</strong><br>Every property offered by Hoysala Prime Properties undergoes strict legal due diligence:
            <ul style="margin: 6px 0 6px 18px; padding: 0;">
                <li>Clear marketable titles with verified ownership history.</li>
                <li>Full DC conversion and statutory authority approvals.</li>
                <li>Encumbrance Certificate (EC) and legal opinion documentation available for your advocate's review.</li>
                <li>Complete end-to-end assistance with sale deed registration and Khata transfer.</li>
            </ul>`;
        }

        // 8. Loan / Bank / Financing / EMI
        if (text.includes("loan") || text.includes("bank") || text.includes("finance") || text.includes("emi") || text.includes("credit")) {
            return `🏦 <strong>Home & Plot Loan Assistance:</strong><br>We have active tie-ups with leading nationalized and private banks (including SBI, HDFC, ICICI, Canara Bank, and more) providing up to 70–80% loan assistance at attractive interest rates with quick approvals!`;
        }

        // 9. WhatsApp / Message / Chat
        if (text.includes("whatsapp") || text.includes("chat") || text.includes("msg") || text.includes("message")) {
            return `💬 You can chat directly with our property executives on WhatsApp by clicking below:<br><br><a href="https://wa.me/${HPP_INFO.phoneRaw}?text=Hello%20Hoysala%20Prime%20Properties,%20I%20would%20like%20more%20information%20about%20your%20properties." target="_blank" style="display: inline-block; background: #25D366; color: #fff; padding: 8px 16px; border-radius: 20px; font-weight: 700; text-decoration: none;">Open WhatsApp Chat</a>`;
        }

        // 10. Thank you
        if (text.includes("thank") || text.includes("thanks") || text.includes("ok") || text.includes("great") || text.includes("cool")) {
            return `You're very welcome! 😊 It is our pleasure to assist you. If you need any more details about our properties or want to plan a site visit, just ask or reach out to us at <strong>+91 78996 97494</strong>.`;
        }

        // Fallback default response
        return `Thank you for your inquiry! <strong>Hoysala Prime Properties</strong> is Hassan's premier real estate partner for verified residential plots, villas, and strategic land investments.<br><br>Would you like to know more about:
        <ul style="margin: 6px 0 6px 18px; padding: 0;">
            <li>Current available layouts and plot sizes</li>
            <li>Booking a free guided site visit</li>
            <li>Pricing and payment options</li>
            <li>Legal title verification and bank loans</li>
        </ul>
        You can also speak with an executive directly at <strong>+91 78996 97494</strong>.`;
    }

    // Initialize UI and Voice Engine when DOM is ready
    function initHPPAssistant() {
        // Prevent duplicate initialization
        if (document.getElementById("hpp-floating-container")) return;

        // Create Container
        const container = document.createElement("div");
        container.id = "hpp-floating-container";
        container.className = "hpp-floating-widget-container";

        // HTML for WhatsApp Button & "Ask HPP" Pill
        container.innerHTML = `
            <!-- WhatsApp Floating Button -->
            <a href="https://wa.me/${HPP_INFO.phoneRaw}?text=Hello%20Hoysala%20Prime%20Properties,%20I%20am%20interested%20in%20your%20properties." 
               target="_blank" 
               rel="noopener noreferrer" 
               class="hpp-wa-btn" 
               title="Chat with Hoysala Prime Properties on WhatsApp" 
               aria-label="WhatsApp Chat">
                <svg viewBox="0 0 32 32">
                    <path d="M16 2.5C8.544 2.5 2.5 8.544 2.5 16c0 2.632.756 5.092 2.064 7.172L2.64 29.36l6.396-1.892C11.024 28.6 13.432 29.5 16 29.5c7.456 0 13.5-6.044 13.5-13.5S23.456 2.5 16 2.5zm0 24.716c-2.28 0-4.412-.72-6.172-1.952l-.444-.308-4.224 1.248 1.272-4.116-.336-.464c-1.34-1.844-2.12-4.088-2.12-6.524 0-6.208 5.052-11.26 11.26-11.26 6.208 0 11.26 5.052 11.26 11.26 0 6.208-5.052 11.26-11.26 11.26zm6.816-8.472c-.372-.188-2.204-1.088-2.548-1.212-.344-.124-.596-.188-.844.188-.248.372-.968 1.212-1.184 1.464-.22.248-.436.28-.808.092-1.848-.928-3.056-1.652-4.272-3.74-.32-.552.32-.512.916-1.708.1-.2.052-.376-.024-.528-.076-.152-.844-2.036-1.156-2.788-.304-.736-.616-.636-.844-.648-.22-.012-.468-.016-.716-.016-.248 0-.652.092-.992.464-.34.372-1.3 1.272-1.3 3.104 0 1.832 1.336 3.6 1.524 3.848.188.248 2.632 4.02 6.376 5.636 2.508 1.084 3.484 1.024 4.724.84.752-.112 2.204-.9 2.516-1.772.312-.872.312-1.62.22-1.772-.096-.152-.344-.248-.716-.436z"/>
                </svg>
                <span class="hpp-wa-tooltip">Chat on WhatsApp</span>
            </a>

            <!-- Animated AI Chatbot Trigger -->
            <button id="hpp-ask-pill" class="hpp-ask-pill-btn" aria-label="Open HPP AI Assistant" title="Chat with HPP AI Assistant">
                <span class="hpp-bot-hi-bubble" aria-hidden="true">Hi! <span class="hpp-hi-hand">&#128075;</span></span>
                <div class="hpp-ask-pill-avatar">
                    <img src="images/icons/hpp-chatbot.png" alt="HPP AI Chatbot" class="hpp-bot-img">
                </div>
            </button>
        `;

        document.body.appendChild(container);

        // Create Chat Modal
        const modal = document.createElement("div");
        modal.id = "hpp-chat-modal";
        modal.className = "hpp-chat-modal";
        modal.innerHTML = `
            <!-- Header -->
            <div class="hpp-chat-header">
                <div class="hpp-chat-header-info">
                    <div class="hpp-chat-header-avatar">
                        <img src="images/icons/hpp-chatbot.png" alt="HPP Advisor">
                        <span class="hpp-online-badge"></span>
                    </div>
                    <div class="hpp-chat-title-group">
                        <span class="hpp-chat-title">Ask HPP</span>
                        <span class="hpp-chat-status">
                            <span class="hpp-chat-status-dot"></span> Online • AI Voice & Chat
                        </span>
                    </div>
                </div>
                <div class="hpp-chat-header-actions">
                    <!-- Text-to-Speech Audio Toggle -->
                    <button id="hpp-tts-toggle" class="hpp-header-icon-btn" title="Toggle Voice Responses" aria-label="Toggle Voice Response">
                        <i class="fa-solid fa-volume-high"></i>
                    </button>
                    <!-- Close Button -->
                    <button id="hpp-chat-close" class="hpp-header-icon-btn" title="Close Chat" aria-label="Close Chat">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>

            <!-- Messages Area -->
            <div id="hpp-messages-box" class="hpp-chat-messages">
                <!-- Welcome Message from HPP AI -->
                <div class="hpp-msg hpp-ai">
                    <div class="hpp-msg-bubble">
                        Hello! 👋 Welcome to <strong>Hoysala Prime Properties (HPP)</strong>.<br><br>
                        I'm your 24/7 AI Real Estate Advisor. You can <strong>type or speak</strong> with me to explore our residential plots, gated layouts, and locations in Hassan and Bengaluru.
                        
                        <div class="hpp-chips-container" style="margin-top: 10px;">
                            <button class="hpp-chip" data-prompt="Available Plots & Layouts">🏡 Available Plots</button>
                            <button class="hpp-chip" data-prompt="Where is your office located?">📍 Office Location</button>
                            <button class="hpp-chip" data-prompt="Book a free site visit">🚗 Book Site Visit</button>
                            <button class="hpp-chip" data-prompt="Are your plots clear title with DC conversion?">📜 Clear Titles</button>
                            <button class="hpp-chip" data-prompt="Can I chat on WhatsApp?">💬 WhatsApp Us</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Input Area -->
            <div class="hpp-chat-input-area">
                <!-- Speech-to-Text Microphone Button -->
                <button id="hpp-mic-btn" class="hpp-voice-btn" title="Click to speak (Voice Input)" aria-label="Voice Input">
                    <i class="fa-solid fa-microphone"></i>
                </button>
                <div class="hpp-chat-input-wrapper">
                    <input id="hpp-chat-input" class="hpp-chat-input" type="text" placeholder="Ask about plots, layouts, locations..." autocomplete="off">
                </div>
                <button id="hpp-send-btn" class="hpp-send-btn" title="Send Message" aria-label="Send Message">
                    <i class="fa-solid fa-paper-plane"></i>
                </button>
            </div>
            <div class="hpp-chat-footer-note">
                Hoysala Prime Properties • Hassan, Karnataka • 📞 +91 78996 97494
            </div>
        `;

        document.body.appendChild(modal);

        // State & DOM Elements
        const pillBtn = document.getElementById("hpp-ask-pill");
        const closeBtn = document.getElementById("hpp-chat-close");
        const messagesBox = document.getElementById("hpp-messages-box");
        const inputField = document.getElementById("hpp-chat-input");
        const sendBtn = document.getElementById("hpp-send-btn");
        const micBtn = document.getElementById("hpp-mic-btn");
        const ttsToggle = document.getElementById("hpp-tts-toggle");

        let voiceAudioEnabled = true;
        let isRecording = false;
        let recognition = null;

        // Toggle Modal Visibility
        pillBtn.addEventListener("click", function () {
            modal.classList.toggle("active");
            if (modal.classList.contains("active")) {
                inputField.focus();
                scrollToBottom();
            }
        });

        closeBtn.addEventListener("click", function () {
            modal.classList.remove("active");
            stopVoiceRecognition();
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
            if (ttsToggle) {
                ttsToggle.classList.remove("speaking");
            }
        });

        // Toggle Text-to-Speech
        ttsToggle.addEventListener("click", function () {
            voiceAudioEnabled = !voiceAudioEnabled;
            if (voiceAudioEnabled) {
                ttsToggle.classList.remove("muted");
                ttsToggle.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
                ttsToggle.title = "Voice audio enabled (Click to mute)";
            } else {
                ttsToggle.classList.add("muted");
                ttsToggle.classList.remove("speaking");
                ttsToggle.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
                ttsToggle.title = "Voice audio muted (Click to enable)";
                if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                }
            }
        });

        // Scroll messages box to bottom
        function scrollToBottom() {
            setTimeout(() => {
                messagesBox.scrollTop = messagesBox.scrollHeight;
            }, 60);
        }

        // Append Message Bubble
        function appendMessage(sender, text) {
            const msgDiv = document.createElement("div");
            msgDiv.className = `hpp-msg hpp-${sender}`;

            const now = new Date();
            const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            msgDiv.innerHTML = `
                <div class="hpp-msg-bubble">
                    ${text}
                    <div class="hpp-msg-time">${timeStr}</div>
                </div>
            `;
            messagesBox.appendChild(msgDiv);
            scrollToBottom();
        }

        // Show typing indicator
        function showTypingIndicator() {
            const typingDiv = document.createElement("div");
            typingDiv.id = "hpp-typing-indicator";
            typingDiv.className = "hpp-msg hpp-ai";
            typingDiv.innerHTML = `
                <div class="hpp-typing-indicator">
                    <span class="hpp-typing-dot"></span>
                    <span class="hpp-typing-dot"></span>
                    <span class="hpp-typing-dot"></span>
                </div>
            `;
            messagesBox.appendChild(typingDiv);
            scrollToBottom();
        }

        function removeTypingIndicator() {
            const el = document.getElementById("hpp-typing-indicator");
            if (el) el.remove();
        }

        // Cached voices for modern speech synthesis
        let availableVoices = [];

        function loadVoices() {
            if (!('speechSynthesis' in window)) return;
            availableVoices = window.speechSynthesis.getVoices() || [];
        }

        if ('speechSynthesis' in window) {
            loadVoices();
            if (window.speechSynthesis.onvoiceschanged !== undefined) {
                window.speechSynthesis.onvoiceschanged = loadVoices;
            }
        }

        // Voice Sanitizer & Real Estate Cadence Engine
        function prepareSpeechText(rawHtml) {
            if (!rawHtml) return "";

            let text = rawHtml;

            // 1. Replace button/link actions with spoken equivalent
            text = text.replace(/<a[^>]*>Open WhatsApp Chat<\/a>/gi, "You can message us directly on WhatsApp or call our executive anytime.");
            text = text.replace(/<a[^>]*>(.*?)<\/a>/gi, "$1");

            // 2. Format list items and line breaks with natural punctuation pauses
            text = text.replace(/<\/li>\s*<li>/gi, ". ");
            text = text.replace(/<li>/gi, " ");
            text = text.replace(/<\/li>/gi, ". ");
            text = text.replace(/<\/ul>/gi, ". ");
            text = text.replace(/<br\s*\/?>/gi, ". ");
            text = text.replace(/<\/p>/gi, ". ");

            // 3. Remove all remaining HTML tags
            text = text.replace(/<[^>]*>/g, " ");

            // 4. Remove URLs
            text = text.replace(/https?:\/\/\S+/gi, "");

            // 5. Remove emojis and special unicode symbols (preserve standard punctuation and alphanumeric)
            text = text.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{2300}-\u{23FF}\u{2B50}\u{200D}\u{FE0F}]/gu, "");

            // 6. Real estate acronyms & phrases spoken articulately
            text = text.replace(/Hoysala Prime Properties\s*\(\s*HPP\s*\)/gi, "Hoysala Prime Properties");
            text = text.replace(/underground drainage\s*\(\s*UGD\s*\)/gi, "underground drainage");
            text = text.replace(/\bUGD\b/g, "underground drainage");
            text = text.replace(/\bHPP\b/g, "H.P.P.");
            text = text.replace(/(\d+)\s*x\s*(\d+)/gi, "$1 by $2");
            text = text.replace(/\bsqft\b/gi, "square feet");
            text = text.replace(/\bsq\.?\s*ft\.?\b/gi, "square feet");
            text = text.replace(/\bDC\b/g, "D.C.");
            text = text.replace(/\bDTCP\b/g, "D.T.C.P.");
            text = text.replace(/\bEC\b/g, "E.C.");
            text = text.replace(/\bEMI\b/g, "E.M.I.");
            text = text.replace(/\bKarnataka 573201\b/gi, "Karnataka, 5 7 3, 2 0 1");

            // 7. Format phone number for natural speech cadence: +91 78996 97494 -> "plus 9 1, 7 8 9 9 6, 9 7 4 9 4"
            text = text.replace(/\+91\s*(\d)(\d)(\d)(\d)(\d)\s*(\d)(\d)(\d)(\d)(\d)/g, "plus 9 1, $1 $2 $3 $4 $5, $6 $7 $8 $9 $10");

            // 8. Clean up whitespace and punctuation
            text = text.replace(/&nbsp;/gi, " ");
            text = text.replace(/&amp;/gi, "and");
            text = text.replace(/[\*\_\#\~]/g, ""); // Markdown artifacts
            text = text.replace(/[:;]\s*[\.\,]/g, ". ");
            text = text.replace(/\s+/g, " ");
            text = text.replace(/\s*([,.:;])\s*/g, "$1 ");
            text = text.replace(/(\.\s*)+/g, ". ");
            text = text.replace(/(,\s*)+/g, ", ");
            text = text.replace(/\s+\./g, ".");

            return text.trim();
        }

        // Professional Voice Selector (Prioritizes Natural/Neural English voices)
        function getBestProfessionalVoice() {
            if (!('speechSynthesis' in window)) return null;
            if (!availableVoices || availableVoices.length === 0) {
                availableVoices = window.speechSynthesis.getVoices() || [];
            }
            if (!availableVoices || availableVoices.length === 0) return null;

            function scoreVoice(v) {
                let score = 0;
                const name = (v.name || "").toLowerCase();
                const lang = (v.lang || "").toLowerCase().replace("_", "-");

                // Discard non-English voices
                if (!lang.startsWith("en")) return -100;

                // Neural / Natural voices (Edge, Chrome, Windows 11, macOS)
                if (name.includes("natural") || name.includes("online")) score += 60;
                if (name.includes("neural")) score += 60;

                // Preferred Indian English accents (matches Hoysala / Karnataka context)
                if (lang === "en-in" || lang.startsWith("en-in")) {
                    score += 50;
                    if (name.includes("neerja") || name.includes("heera") || name.includes("veena") || name.includes("priya")) {
                        score += 35;
                    }
                }

                // Highly articulate executive voices
                if (name.includes("neerja") || name.includes("jenny") || name.includes("aria") || 
                    name.includes("sonia") || name.includes("libby") || name.includes("samantha") || 
                    name.includes("victoria") || name.includes("karen") || name.includes("google uk english female")) {
                    score += 30;
                }

                // British English (formal, articulate executive cadence)
                if (lang === "en-gb" || lang.startsWith("en-gb")) {
                    score += 25;
                }

                // US English
                if (lang === "en-us" || lang.startsWith("en-us")) {
                    score += 15;
                }

                // Google clean voices
                if (name.includes("google") && !name.includes("standard")) {
                    score += 20;
                }

                // Deprioritize legacy mechanical / desktop voices
                if (name.includes("david") || name.includes("desktop") || name.includes("mark") || name.includes("hazel") || name.includes("espeak")) {
                    score -= 30;
                }

                return score;
            }

            let bestVoice = null;
            let bestScore = -999;

            for (let i = 0; i < availableVoices.length; i++) {
                const score = scoreVoice(availableVoices[i]);
                if (score > bestScore) {
                    bestScore = score;
                    bestVoice = availableVoices[i];
                }
            }

            return bestVoice || availableVoices[0];
        }

        // Text-to-Speech function with executive tone & pacing
        function speakText(cleanText) {
            if (!voiceAudioEnabled || !('speechSynthesis' in window)) return;

            window.speechSynthesis.cancel(); // Stop any currently playing speech

            const plainText = prepareSpeechText(cleanText);
            if (!plainText) return;

            const utterance = new SpeechSynthesisUtterance(plainText);
            const bestVoice = getBestProfessionalVoice();

            if (bestVoice) {
                utterance.voice = bestVoice;
                utterance.lang = bestVoice.lang || "en-IN";
            } else {
                utterance.lang = "en-IN";
            }

            // Professional cadence & pitch:
            // Rate at 0.94 creates a poised, articulate executive pace (avoids rushed robotic delivery)
            utterance.rate = 0.94;
            // Pitch at 1.02 delivers a clear, confident, engaging advisor tone
            utterance.pitch = 1.02;
            utterance.volume = 1.0;

            // Visual feedback indicator while AI is speaking
            if (ttsToggle) {
                ttsToggle.classList.add("speaking");
                ttsToggle.title = "Speaking... Click to mute";
            }

            utterance.onend = function () {
                if (ttsToggle) {
                    ttsToggle.classList.remove("speaking");
                    ttsToggle.title = voiceAudioEnabled ? "Voice audio enabled (Click to mute)" : "Voice audio muted (Click to enable)";
                }
            };

            utterance.onerror = function (event) {
                console.warn("Speech synthesis notice:", event);
                if (ttsToggle) {
                    ttsToggle.classList.remove("speaking");
                }
            };

            window.speechSynthesis.speak(utterance);
        }

        // Handle Sending Message
        function handleUserSend(textToSend) {
            const query = (textToSend || inputField.value).trim();
            if (!query) return;

            // Clear input
            inputField.value = "";

            // Append user message
            appendMessage("user", query);

            // Show typing indicator
            showTypingIndicator();

            // Simulate realistic AI response delay
            setTimeout(() => {
                removeTypingIndicator();
                const reply = getAIResponse(query);
                appendMessage("ai", reply);
                speakText(reply);
            }, 500);
        }

        // Send button and Enter key listeners
        sendBtn.addEventListener("click", () => handleUserSend());
        inputField.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                e.preventDefault();
                handleUserSend();
            }
        });

        // Quick Suggestion Chips click listener (delegated)
        messagesBox.addEventListener("click", function (e) {
            const chip = e.target.closest(".hpp-chip");
            if (chip && chip.dataset.prompt) {
                handleUserSend(chip.dataset.prompt);
            }
        });

        // Web Speech API Voice Recognition (Speech-to-Text)
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (SpeechRecognition) {
            recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = "en-IN"; // English (India)

            recognition.onstart = function () {
                isRecording = true;
                micBtn.classList.add("recording");
                micBtn.title = "Listening... Speak now";
                inputField.placeholder = "Listening... Speak now...";
            };

            recognition.onresult = function (event) {
                const speechResult = event.results[0][0].transcript;
                inputField.value = speechResult;
                handleUserSend(speechResult);
            };

            recognition.onerror = function (event) {
                console.warn("Speech recognition error:", event.error);
                stopVoiceRecognition();
            };

            recognition.onend = function () {
                stopVoiceRecognition();
            };

            micBtn.addEventListener("click", function () {
                if (isRecording) {
                    stopVoiceRecognition();
                } else {
                    try {
                        recognition.start();
                    } catch (err) {
                        console.warn("Speech recognition start failed:", err);
                        stopVoiceRecognition();
                    }
                }
            });
        } else {
            // Speech Recognition not supported
            micBtn.title = "Voice recognition not supported in this browser. Please type.";
            micBtn.addEventListener("click", function () {
                alert("Voice recognition is not supported in this browser. You can type your message in the chat input!");
            });
        }

        function stopVoiceRecognition() {
            if (recognition && isRecording) {
                try {
                    recognition.stop();
                } catch (e) {}
            }
            isRecording = false;
            micBtn.classList.remove("recording");
            micBtn.title = "Click to speak (Voice Input)";
            inputField.placeholder = "Ask about plots, layouts, locations...";
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initHPPAssistant);
    } else {
        initHPPAssistant();
    }
})();
