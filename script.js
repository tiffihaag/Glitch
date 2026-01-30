// --- 1. THE LEARNING MATRIX (AI TRACKER) ---
let learningData = {
    corrupted: [],   
    stats: { vowels: 0, consonants: 0 }
};

// --- 2. MASTER AUDIO ENGINE ---
const SFX = {
    bg: new Audio('sinister-dark-techno.mp3'),
    riser: new Audio('synth-riser.mp3'),
    glitch: new Audio('static-burst.mp3'),
    init() { this.bg.loop = true; this.bg.volume = 0.4; },
    playMusic() { this.bg.play().catch(() => {}); },
    stopMusic() { this.bg.pause(); },
    playWin() { this.stopMusic(); this.riser.currentTime = 0; this.riser.play(); },
    playError() { this.glitch.currentTime = 0; this.glitch.play(); }
};
SFX.init();

// --- 3. THE MASTER WORD BUCKETS ---
const banks = {
    'S1': [
        {f:"THEY", l1:"TH_Y", a1:"E", t1:"VOWEL", l2:"T_EY", a2:"H", t2:"CONSONANT", h:"___ are watching the cameras.", r:"RULE: 'They' ends in -EY. Think: ThEY are over thEY-re."},
        {f:"FRIEND", l1:"FR_END", a1:"I", t1:"VOWEL", l2:"FRI_ND", a2:"E", t2:"VOWEL", h:"The ghost used to be my ___.", r:"RULE: i before e, except after c. He is a fri-end to the end!"},
        {f:"BECAUSE", l1:"BEC_USE", a1:"A", t1:"VOWEL", l2:"BECAU_E", a2:"S", t2:"CONSONANT", h:"I'm here ___ the lights are off.", r:"RULE: Big Elephants Can Always Understand Small Elephants!"},
        {f:"BEAUTIFUL", l1:"B_AUTIFUL", a1:"E", t1:"VOWEL", l2:"BEA_TIFUL", a2:"U", t2:"VOWEL", h:"The sunrise is ___.", r:"RULE: B-E-A-Utiful! (Think of a 'Bea' who is beautiful)."},
        {f:"PEOPLE", l1:"P_OPLE", a1:"E", t1:"VOWEL", l2:"PEOP_E", a2:"L", t2:"CONSONANT", h:"___ are trapped in the code.", r:"RULE: People Eat Orange Peel Like Eggs!"},
        {f:"THEIR", l1:"TH_IR", a1:"E", t1:"VOWEL", l2:"THE_R", a2:"I", t2:"VOWEL", h:"It is ___ ship now.", r:"RULE: 'Their' refers to people. It has 'HEIR' in it!"},
        {f:"SAID", l1:"S_ID", a1:"A", t1:"VOWEL", l2:"SA_D", a2:"I", t2:"VOWEL", h:"The ghost ___ to stay quiet.", r:"RULE: Don't let the sound fool you; it's spelled S-A-I-D."},
        {f:"COULD", l1:"C_ULD", a1:"O", t1:"VOWEL", l2:"COU_D", a2:"L", t2:"CONSONANT", h:"He wish he ___ remember.", r:"RULE: C-O-U-L-D. Oh U Lucky Duck!"},
        {f:"ALWAYS", l1:"ALW_YS", a1:"A", t1:"VOWEL", l2:"A_WAYS", a2:"L", t2:"CONSONANT", h:"The red light is ___ on.", r:"RULE: 'Always' only has one 'L', unlike 'All'."},
        {f:"SCHOOL", l1:"S_HOOL", a1:"C", t1:"CONSONANT", l2:"SCH_OL", a2:"O", t2:"VOWEL", h:"This is a haunted ___.", r:"RULE: The 'CH' makes a 'K' sound here, like in 'Echo'."},
        {f:"WANTED", l1:"W_NTED", a1:"A", t1:"VOWEL", l2:"WANT_D", a2:"E", t2:"VOWEL", h:"He ___ to be free.", r:"RULE: Listen for the -ED ending. He want-ED to leave."},
        {f:"WHERE", l1:"WH_RE", a1:"E", t1:"VOWEL", l2:"W_ERE", a2:"H", t2:"CONSONANT", h:"___ did he go?", r:"RULE: Where, Here, and There are all about location (place)."},
        {f:"THROUGH", l1:"THR_UGH", a1:"O", t1:"VOWEL", l2:"THROU_H", a2:"G", t2:"CONSONANT", h:"Crawl ___ the vents.", r:"RULE: O-U-G-H. Think: Rough, Tough, Through!"},
        {f:"KNIFE", l1:"K_IFE", a1:"N", t1:"CONSONANT", l2:"KNI_E", a2:"F", t2:"CONSONANT", h:"The phantom held a ___.", r:"RULE: The 'K' is silent, but it's always there watching."},
        {f:"NIGHT", l1:"N_GHT", a1:"I", t1:"VOWEL", l2:"NIG_T", a2:"H", t2:"CONSONANT", h:"Everything changes at ___.", r:"RULE: I-G-H-T is a common light-sound family."},
        {f:"WRONG", l1:"WR_NG", a1:"O", t1:"VOWEL", l2:"W_ONG", a2:"R", t2:"CONSONANT", h:"That answer is ___.", r:"RULE: Silent 'W' starts the word, like in 'Write'."},
        {f:"THOUGHT", l1:"TH_UGHT", a1:"O", t1:"VOWEL", l2:"THOU_HT", a2:"G", t2:"CONSONANT", h:"I ___ I heard footsteps.", r:"RULE: T-H-O-U-G-H-T. Think: I bought a thought!"},
        {f:"LAUGH", l1:"L_UGH", a1:"A", t1:"VOWEL", l2:"LAU_H", a2:"G", t2:"CONSONANT", h:"The phantom's ___.", r:"RULE: The 'GH' makes an 'F' sound. Laugh at the tough ghost!"},
        {f:"KNEW", l1:"KN_W", a1:"E", t1:"VOWEL", l2:"K_EW", a2:"N", t2:"CONSONANT", h:"I ___ you would come.", r:"RULE: Silent 'K'. I KNEW it with my KN-owledge."},
        {f:"OFTEN", l1:"OF_EN", a1:"T", t1:"CONSONANT", l2:"O_TEN", a2:"F", t2:"CONSONANT", h:"How ___ do you see him?", r:"RULE: The 'T' is silent. You 'offen' hear it 'often'."},
        {f:"PICTURE", l1:"PICT_RE", a1:"U", t1:"VOWEL", l2:"P_CTURE", a2:"I", t2:"VOWEL", h:"An old ___ of the lab.", r:"RULE: Ends in -TURE, like Nature or Future."},
        {f:"WHOLE", l1:"WH_LE", a1:"O", t1:"VOWEL", l2:"W_OLE", a2:"H", t2:"CONSONANT", h:"The ___ system is down.", r:"RULE: A 'whole' (total) has a 'W', a 'hole' in the ground does not."},
        {f:"YOUNG", l1:"Y_UNG", a1:"O", t1:"VOWEL", l2:"YOU_G", a2:"N", t2:"CONSONANT", h:"The ___ technician.", r:"RULE: Think of 'YOU' when you are young."},
        {f:"AGAINST", l1:"AG_INST", a1:"A", t1:"VOWEL", l2:"AGA_NST", a2:"I", t2:"VOWEL", h:"Lean ___ the door.", r:"RULE: A-G-A-I-N-S-T. It's 'again' with an 'st'!"},
        {f:"ENOUGH", l1:"EN_UGH", a1:"O", t1:"VOWEL", l2:"ENO_GH", a2:"U", t2:"VOWEL", h:"Is that ___ for you?", r:"RULE: E-N-O-U-G-H. Enough is rough!"}
    ],
    'S2': [
        {f:"SCIENCE", l1:"S_IENCE", a1:"C", t1:"CONSONANT", l2:"SC_ENCE", a2:"I", t2:"VOWEL", h:"The ___ of ghosts.", r:"RULE: Silent 'C' follows the 'S'. Sci-ence!"},
        {f:"HISTORY", l1:"HIST_RY", a1:"O", t1:"VOWEL", l2:"HIS_ORY", a2:"T", t2:"CONSONANT", h:"The ___ of the lab.", r:"RULE: History is 'HIS STORY'."},
        {f:"GRAMMAR", l1:"GRAMM_R", a1:"A", t1:"VOWEL", l2:"GR_MMAR", a2:"A", t2:"VOWEL", h:"Check the ___ in the code.", r:"RULE: Bad grammar is an 'ARM' (m-a-r) to writing. No 'E'!"},
        {f:"CALENDAR", l1:"CALEND_R", a1:"A", t1:"VOWEL", l2:"C_LENDAR", a2:"A", t2:"VOWEL", h:"Check the ___.", r:"RULE: Calendar ends in -AR, like a st-AR."},
        {f:"LIBRARY", l1:"LIBR_RY", a1:"A", t1:"VOWEL", l2:"L_BRARY", a2:"I", t2:"VOWEL", h:"The old ___.", r:"RULE: There is a 'BRA' in the li-bra-ry."},
        {f:"BUSINESS", l1:"BUS_NESS", a1:"I", t1:"VOWEL", l2:"BUSI_ESS", a2:"N", t2:"CONSONANT", h:"Mind your own ___.", r:"RULE: You are 'BUSY' in 'BUSI-ness'."},
        {f:"FAVORITE", l1:"FAV_RITE", a1:"O", t1:"VOWEL", l2:"FAVO_ITE", a2:"R", t2:"CONSONANT", h:"My ___ robot.", r:"RULE: It has 'FAVOR' inside it."},
        {f:"EXPERIMENT", l1:"EXP_RIMENT", a1:"E", t1:"VOWEL", l2:"EXPERI_ENT", a2:"M", t2:"CONSONANT", h:"A failed ___.", r:"RULE: Ex-peri-ment. Think of a 'period' of time for a test."},
        {f:"GOVERNMENT",l1:"GOVERN_ENT",a1:"M",t1:"CONSONANT",l2:"G_VERNMENT",a2:"O",t2:"VOWEL",h:"The ___ closed us.", r:"RULE: You 'Govern' the 'ment' (people). Don't forget the 'N'!"},
        {f:"DIFFERENT",l1:"DIFF_RENT",a1:"E",t1:"VOWEL",l2:"DIF_ERENT",a2:"F",t2:"CONSONANT",h:"This feels ___.", r:"RULE: Two 'F's for a big difference!"},
        {f:"ISLAND", l1:"I_LAND", a1:"S", t1:"CONSONANT", l2:"ISL_ND", a2:"A", t2:"VOWEL", h:"Trapped on an ___.", r:"RULE: An island IS LAND. The 'S' is silent."},
        {f:"MEDICINE", l1:"MED_CINE", a1:"I", t1:"VOWEL", l2:"MEDI_INE", a2:"C", t2:"CONSONANT", h:"No ___ for ghosts.", r:"RULE: Medi-cine. Ends in -INE like a line."},
        {f:"COMPLETE", l1:"COMPL_TE", a1:"E", t1:"VOWEL", l2:"C_MPLETE", a2:"O", t2:"VOWEL", h:"Is it ___?", r:"RULE: Ends in -ETE, like a 'concrete' wall."},
        {f:"SURPRISE", l1:"SURPR_SE", a1:"I", t1:"VOWEL", l2:"S_RPRISE", a2:"U", t2:"VOWEL", h:"A ghost ___.", r:"RULE: There is a 'SUR' (sir) at the start of 'surprise'."},
        {f:"ADDRESS", l1:"AD_RESS", a1:"D", t1:"CONSONANT", l2:"ADDR_SS", a2:"E", t2:"VOWEL", h:"The IP ___.", r:"RULE: 2 Doors (DD) and 2 Stairs (SS)."},
        {f:"ALTHOUGH", l1:"AL_HOUGH", a1:"T", t1:"CONSONANT", l2:"ALTHO_GH", a2:"U", t2:"VOWEL", h:"___ I am gone.", r:"RULE: AL-THOUGH. Think of 'though' with 'AL'!"},
        {f:"DECIDE", l1:"D_CIDE", a1:"E", t1:"VOWEL", l2:"DEC_DE", a2:"I", t2:"VOWEL", h:"___ my fate.", r:"RULE: De-Cide. Like 'Side'."},
        {f:"DESCRIBE", l1:"D_SCRIBE", a1:"E", t1:"VOWEL", l2:"DESCR_BE", a2:"I", t2:"VOWEL", h:"___ the ghost.", r:"RULE: A 'Scribe' is a writer. De-scribe!"},
        {f:"NOTICE", l1:"NOT_CE", a1:"I", t1:"VOWEL", l2:"N_TICE", a2:"O", t2:"VOWEL", h:"Did you ___?", r:"RULE: Ends in -ICE, like cold ice."},
        {f:"POSSIBLE", l1:"POS_IBLE", a1:"S", t1:"CONSONANT", l2:"POSSI_LE", a2:"B", t2:"CONSONANT", h:"It is ___.", r:"RULE: 2 'S's for double the possibility!"},
        {f:"QUESTION", l1:"QU_STION", a1:"E", t1:"VOWEL", l2:"QUES_ION", a2:"T", t2:"CONSONANT", h:"One last ___.", r:"RULE: Quest-ion. You are on a quest for an answer."},
        {f:"REMEMBER", l1:"REM_MBER", a1:"E", t1:"VOWEL", l2:"RE_EMBER", a2:"M", t2:"CONSONANT", h:"___ me.", r:"RULE: Re-mem-ber. Think of 'Member'."},
        {f:"SEPARATE", l1:"SEP_RATE", a1:"A", t1:"VOWEL", l2:"SEPAR_TE", a2:"A", t2:"VOWEL", h:"Don't ___ us.", r:"RULE: There is 'A RAT' in sep-a-rat-e!"},
        {f:"SPECIAL", l1:"SPEC_AL", a1:"I", t1:"VOWEL", l2:"SP_CIAL", a2:"E", t2:"VOWEL", h:"A ___ part.", r:"RULE: The 'CI' makes a 'SH' sound. Spe-ci-al."},
        {f:"STRAIGHT", l1:"STR_IGHT", a1:"A", t1:"VOWEL", l2:"STRA_GHT", a2:"I", t2:"VOWEL", h:"Walk ___.", r:"RULE: S-T-R-A-I-G-H-T. It's 'eight' with a 'str'!"}
    ],
    'S3': [
        {f:"PARALLEL", l1:"PAR_LLEL", a1:"A", t1:"VOWEL", l2:"PARA_LEL", a2:"L", t2:"CONSONANT", h:"Hallways are ___.", r:"RULE: Parallel has parallel 'LL' lines in the middle!"},
        {f:"NECESSARY", l1:"NECE_SARY", a1:"S", t1:"CONSONANT", l2:"NE_ESSARY", a2:"C", t2:"CONSONANT", h:"It is ___.", r:"RULE: 1 Collar (C), 2 Sleeves (SS)."},
        {f:"ACCOMMODATE",l1:"ACCO_MODATE",a1:"M",t1:"CONSONANT",l2:"ACCOMM_DATE",a2:"O",t2:"VOWEL",h:"To ___ him.", r:"RULE: 2 'C's, 2 'M's. Plenty of room!"},
        {f:"EMBARRASS", l1:"EMBAR_ASS", a1:"R", t1:"CONSONANT", l2:"EMBARRA_S", a2:"S", t2:"CONSONANT", h:"Don't ___ me.", r:"RULE: He turned Red (RR) and stayed Silent (SS)."},
        {f:"OCCURRENCE", l1:"OCCU_RENCE", a1:"R", t1:"CONSONANT", l2:"OCCURRE_CE", a2:"N", t2:"CONSONANT", h:"A strange ___.", r:"RULE: 2 'C's, 2 'R's. It occurs in doubles!"},
        {f:"COMMITTEE", l1:"COM_ITTEE", a1:"M", t1:"CONSONANT", l2:"COMMIT_EE", a2:"T", t2:"CONSONANT", h:"The ghost ___.", r:"RULE: 2 M's, 2 T's, 2 E's. A crowded word!"},
        {f:"EXAGGERATE", l1:"EXAG_ERATE", a1:"G", t1:"CONSONANT", l2:"EXAGGER_TE", a2:"A", t2:"VOWEL", h:"Don't ___.", r:"RULE: 2 'G's to make it sound bigger!"},
        {f:"AGGRESSIVE", l1:"AG_RESSIVE", a1:"G", t1:"CONSONANT", l2:"AGGRE_SIVE", a2:"S", t2:"CONSONANT", h:"The robot is ___.", r:"RULE: 2 'G's, 2 'S's. Very aggressive!"},
        {f:"PROCESSOR", l1:"PRO_ESSOR", a1:"C", t1:"CONSONANT", l2:"PROCE_SOR", a2:"S", t2:"CONSONANT", h:"The CPU ___.", r:"RULE: One 'C' but two 'S's to process data."},
        {f:"SUCCESS", l1:"SUC_ESS", a1:"C", t1:"CONSONANT", l2:"SUCCE_S", a2:"S", t2:"CONSONANT", h:"Assembly ___.", r:"RULE: 2 'C's, 2 'S's for success!"},
        {f:"COLLECT", l1:"COL_ECT", a1:"L", t1:"CONSONANT", l2:"CO_LECT", a2:"L", t2:"CONSONANT", h:"___ the parts.", r:"RULE: Two 'L's to collect everything."},
        {f:"POSSESSION", l1:"POS_ESSION", a1:"S", t1:"CONSONANT", l2:"POSSES_ION", a2:"S", t2:"CONSONANT", h:"Ghost ___.", r:"RULE: This word has four 'S's. It's possessed by them!"},
        {f:"CONSCIENCE", l1:"CONSC_ENCE", a1:"I", t1:"VOWEL", l2:"CON_CIENCE", a2:"S", t2:"CONSONANT", h:"Do you have a ___?", r:"RULE: Con-Science. Do you have 'Science' in your mind?"},
        {f:"ACKNOWLEDGMENT",l1:"ACKNOWL_DGMENT",a1:"E",t1:"VOWEL", l2:"ACK_NOWLEDGMENT",a2:"N",t2:"CONSONANT",h:"A nod of ___.", r:"RULE: Keep the 'D' and 'G' together. Acknowledge!"},
        {f:"RESTAURANT", l1:"REST_URANT", a1:"A", t1:"VOWEL", l2:"RESTAUR_NT", a2:"A", t2:"VOWEL", h:"The old ___.", r:"RULE: There is a 'TAU' (u) in the middle."},
        {f:"DEFINITELY", l1:"DEF_NITELY", a1:"I", t1:"VOWEL", l2:"DEFIN_TELY", a2:"I", t2:"VOWEL", h:"He is ___ here.", r:"RULE: It has 'FINITE' in the middle. De-finite-ly!"},
        {f:"QUARANTINE", l1:"QUAR_NTINE", a1:"A", t1:"VOWEL", l2:"QUARAN_INE", a2:"T", t2:"CONSONANT", h:"Security ___.", r:"RULE: Quaran-tine. Ends like 'time'."},
        {f:"GUARANTEE", l1:"G_ARANTEE", a1:"U", t1:"VOWEL", l2:"GUAR_NTEE", a2:"A", t2:"VOWEL", h:"No ___.", r:"RULE: G-U-A. Like a guard!"},
        {f:"IMMEDIATELY", l1:"IMM_DIATELY", a1:"E", t1:"VOWEL", l2:"IMMED_ATELY", a2:"I", t2:"VOWEL", h:"Do it ___.", r:"RULE: Im-media-tely. Think of 'Media'."},
        {f:"LANGUAGE", l1:"LAN_UAGE", a1:"G", t1:"CONSONANT", l2:"LANG_AGE", a2:"U", t2:"VOWEL", h:"The ghost ___.", r:"RULE: Lang-u-age. Don't forget the 'U'!"},
        {f:"PHYSICAL", l1:"PH_SICAL", a1:"Y", t1:"VOWEL", l2:"PHY_ICAL", a2:"S", t2:"CONSONANT", h:"A ___ form.", r:"RULE: PH makes the 'F' sound. P-H-Y!"},
        {f:"PRIVILEGE", l1:"PRIV_LEGE", a1:"I", t1:"VOWEL", l2:"PRIVIL_GE", a2:"E", t2:"VOWEL", h:"It is a ___.", r:"RULE: I-E-G-E. It's a privilege to help!"},
        {f:"RELEVANT", l1:"REL_VANT", a1:"E", t1:"VOWEL", l2:"RELEV_NT", a2:"A", t2:"VOWEL", h:"Is this ___?", r:"RULE: Re-le-vant. Think of an 'Ant'!"},
        {f:"SACRIFICE", l1:"S_CRIFICE", a1:"A", t1:"VOWEL", l2:"SACRIF_CE", a2:"I", t2:"VOWEL", h:"The ultimate ___.", r:"RULE: Sac-ri-fice. Like 'ice' at the end."},
        {f:"DETERMINED", l1:"DET_RMINED", a1:"E", t1:"VOWEL", l2:"DETERM_NED", a2:"I", t2:"VOWEL", h:"He is ___.", r:"RULE: De-term-ined. He has a 'term' to finish!"}
    ]
};

// --- 4. ENGINE STATE ---
let player = JSON.parse(localStorage.getItem('glitch_player')) || null;
const soulParts = ["SPRING-LOCK", "PHANTOM CORE", "LOGIC CHIP", "SIGHT SENSOR", "VOICE BOX", "SOUL SPARK"];
let currentSector = 'S1', activeBank = [...banks['S1']], mastered = 0, streak = 0, currentWord = null, step = 1, vaultCount = 0;

// --- 5. GHOST VOICE ENGINE ---
function ghostSpeak(text) {
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    msg.voice = voices.find(voice => voice.name.includes('Google') || voice.name.includes('Male')) || voices[0];
    msg.pitch = 0.5; 
    msg.rate = 0.8;  
    msg.volume = 0.8;
    window.speechSynthesis.speak(msg);
}

// --- 6. CORE GAMEPLAY HANDLERS ---
function handleError() {
    SFX.playError();
    streak = 0;
    if (!learningData.corrupted.includes(currentWord)) {
        learningData.corrupted.push(currentWord);
    }
    const box = document.getElementById('phantom-comm');
    const chatter = document.getElementById('chatter-text');
    box.classList.add('comm-glitch');
    chatter.innerHTML = `<span style="color:var(--glitch-red)">GHOST LESSON:</span> ${currentWord.r}`;
    ghostSpeak(`System error. ${currentWord.r}`);
    document.getElementById('game-container').classList.add('glitch-active');
    setTimeout(() => { 
        document.getElementById('game-container').classList.remove('glitch-active'); 
        box.classList.remove('comm-glitch');
        updateUI(); 
        nextWord(); 
    }, 5000);
}

function triggerHint() {
    streak = 0; 
    updateUI(); 
    const box = document.getElementById('phantom-comm');
    const chatter = document.getElementById('chatter-text');
    const type = (step === 1) ? currentWord.t1 : currentWord.t2;
    const sentence = currentWord.h.replace("___", `[${currentWord.f}]`);
    box.classList.add('comm-glitch');
    chatter.innerHTML = `
        <span style="color:var(--gold)">RULE:</span> ${currentWord.r}<br>
        <span style="color:var(--ecto)">SENTENCE:</span> ${sentence} (Missing a ${type})
    `;
    ghostSpeak(`Listen carefully. ${sentence}`);
    setTimeout(() => { box.classList.remove('comm-glitch'); }, 8000);
}

// --- 7. INITIALIZATION & FLOW ---
function checkProfile() {
    const term = document.getElementById('terminal-text');
    const btn = document.getElementById('boot-btn');
    if (!player) {
        term.innerHTML = "> ACCESS DENIED. NO CALLSIGN FOUND.<br>> IDENTIFY YOURSELF:";
        const input = document.createElement('input');
        input.id = "name-in"; input.type = "text"; term.appendChild(input); input.focus();
        btn.style.display = "block";
        btn.onclick = () => {
            player = { name: document.getElementById('name-in').value.toUpperCase() || "RECRUIT" };
            localStorage.setItem('glitch_player', JSON.stringify(player));
            runIntro();
        };
    } else { runIntro(); }
}

function runIntro() {
    const term = document.getElementById('terminal-text');
    const btn = document.getElementById('boot-btn');
    term.innerHTML = ""; btn.style.display = "none";
    const lines = [
        `> ACCESSING: ${player.name}`, 
        "> MISSION: REASSEMBLE THE PHANTOM VESSEL.", 
        "> CLEAR HALLWAYS TO FIND MECHANICAL PARTS.",
        "> [HINT: CLICK GHOST FOR LINGUISTIC ANALYSIS]"
    ];
    let l = 0;
    const typer = setInterval(() => {
        if(l < lines.length) { term.innerHTML += lines[l] + "<br>"; l++; }
        else { clearInterval(typer); btn.style.display = "block"; btn.onclick = startGame; }
    }, 600);
}

function startGame() {
    document.getElementById('terminal-loader').style.display = 'none';
    SFX.playMusic();
    nextWord();
}

// --- 8. LOOP LOGIC ---
function nextWord() {
    if (activeBank.length === 0) {
        if(currentSector === 'S1') { currentSector = 'S2'; activeBank = [...banks['S2']]; }
        else if(currentSector === 'S2') { currentSector = 'S3'; activeBank = [...banks['S3']]; }
        else { finalizeGame(); return; }
    }
    currentWord = activeBank[0]; step = 1; render();
}

function render() {
    const box = document.getElementById('word-box');
    document.getElementById('user-input').value = "";
    box.innerHTML = currentWord[step === 1 ? 'l1' : 'l2'].replace("_", "<span class='blank'>&nbsp;</span>");
}

document.getElementById('user-input').addEventListener('input', (e) => {
    const val = e.target.value.toUpperCase();
    if (step < 3 && val === currentWord['a'+step]) { step++; render(); }
    else if (step === 3 && val === currentWord.f) {
        mastered++; activeBank.shift(); streak++; updateUI();
        if (mastered % 25 === 0) showLoot(); else nextWord(); 
    } else if (val.length >= (step === 3 ? currentWord.f.length : 1)) {
        if (step === 3 && currentWord.f.startsWith(val)) return;
        handleError();
    }
});

function showLoot() {
    SFX.playWin(); vaultCount++;
    const loot = document.getElementById('loot-content');
    loot.innerHTML = `
        <h2>PART ${vaultCount}/6: ${soulParts[vaultCount-1]}</h2>
        <video width="100%" autoplay loop><source src="part${vaultCount}.mp4"></video>
        <button class="btn" onclick="closeLoot()">INSTALL INTO VESSEL</button>
    `;
    document.getElementById('overlay').style.display = 'flex';
}

function closeLoot() { document.getElementById('overlay').style.display = 'none'; SFX.playMusic(); nextWord(); }

function finalizeGame() {
    if (learningData.corrupted.length > 0) {
        alert("CRITICAL DATA PATCH REQUIRED. REDECRYPTING MISSES...");
        activeBank = [...learningData.corrupted];
        learningData.corrupted = [];
        nextWord();
    } else {
        alert("VESSEL ASCENDED. GENERATING CLEARANCE PAPERS...");
        generateCertificate();
    }
}

function generateCertificate() {
    const certHTML = `
        <div id="final-cert" style="width:800px; height:600px; background:#000; border:10px double var(--phantom); color:white; padding:50px; text-align:center; font-family:'Share Tech Mono';">
            <h1 style="color:var(--gold); font-size:3rem;">CERTIFICATE OF ASCENSION</h1>
            <p style="font-size:1.5rem;">THIS DOCUMENT CONFIRMS THAT</p>
            <h2 style="font-size:4rem; color:var(--ecto); text-decoration:underline;">${player.name}</h2>
            <p style="font-size:1.5rem;">HAS SUCCESSFULLY REASSEMBLED THE PHANTOM VESSEL</p>
            <div style="margin-top:50px; border-top:2px solid #333; padding-top:20px;">
                <p>SECTORS CLEARED: 01, 02, 03</p>
                <p>DATA INTEGRITY: 100% MASTERED</p>
                <p style="color:var(--phantom); font-style:italic;">"I can finally see again. Thank you, Technician."</p>
            </div>
        </div>
    `;
    const container = document.createElement('div');
    container.style.position = 'absolute'; container.style.left = '-9999px';
    container.innerHTML = certHTML;
    document.body.appendChild(container);

    html2canvas(document.querySelector("#final-cert")).then(canvas => {
        const link = document.createElement('a');
        link.download = `${player.name}_CLEARANCE.png`;
        link.href = canvas.toDataURL();
        link.click();
        document.body.removeChild(container);
        location.reload();
    });
}

function updateUI() {
    document.getElementById('streak-ui').innerText = streak;
    document.getElementById('progress-ui').innerText = Math.floor((vaultCount/6)*100);
}

window.speechSynthesis.onvoiceschanged = () => {
    // This pre-warms the voices so the Ghost is ready to speak
    console.log("Ghost vocal cords stabilized.");
};