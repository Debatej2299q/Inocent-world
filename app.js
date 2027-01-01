(function(){
  "use strict";
  /* Links come from config.js — edit them there only */
  const CONFIG = window.SITE_CONFIG || { groupLink: "#", channelLink: "#" };
  /* Wire every join/channel button from CONFIG */
  document.querySelectorAll('[data-link="group"]').forEach(function(a){ a.href = CONFIG.groupLink; });
  document.querySelectorAll('[data-link="channel"]').forEach(function(a){ a.href = CONFIG.channelLink; });
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById("themeBtn");
  function setTheme(t){
    document.documentElement.setAttribute("data-theme", t);
    themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  }
  setTheme("light"); /* always start light; toggle switches to dark */
  themeBtn.addEventListener("click", function(){
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ---------- IST clock ---------- */
  var clock = document.getElementById("clock");
  function tickClock(){
    clock.textContent = new Intl.DateTimeFormat("en-IN", {
      timeZone:"Asia/Kolkata", hour:"2-digit", minute:"2-digit", hour12:true
    }).format(new Date());
  }
  tickClock(); setInterval(tickClock, 20000);
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- toast ---------- */
  var toast = document.getElementById("toast"), toastTimer;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 2600);
  }

  /* ---------- simulated group chat ---------- */
  var chatBody = document.getElementById("chatBody");
  var COLORS = { Roman:"#E8590C", Database:"#C2255C", Inocent:"#1971C2", Mahendra:"#2B8A3E", Zarr:"#7048E8" };
  var SCRIPT = [
    { sys:"☀️ Today" },
    { who:"Roman", text:"good morning to everyone except my alarm clock 😤", time:"2:04 pm" },
    { who:"Database", text:"it's literally 2pm??", time:"2:04 pm" },
    { who:"Roman", text:"exactly. betrayal.", time:"2:05 pm" },
    { who:"Inocent", sticker:"🫠", time:"2:05 pm" },
    { who:"Mahendra", text:"song recs thread!! dropping mine first 🎧✨", time:"2:06 pm" },
    { sys:"👋 Zarr joined the group" },
    { who:"Zarr", text:"hi everyone… I'm new here 🥺👉👈", time:"2:07 pm" },
    { who:"Database", text:"WELCOMEEE 💚 rule one: you're family now", time:"2:07 pm" },
    { who:"Inocent", text:"rule two: your best meme. immediately.", time:"2:08 pm" },
    { out:true, text:"okay this group looks fun 👀", time:"2:08 pm" },
    { who:"Mahendra", text:"it is!! pull up a chair, stranger 🪑💚", time:"2:09 pm" }
  ];

  function bubbleHTML(m){
    if (m.sys) return '<div class="sys">' + m.sys + "</div>";
    if (m.out) return '<div class="msg out">' + m.text +
      '<span class="meta">' + m.time + ' <span class="ticks">✓✓</span></span></div>';
    if (m.sticker) return '<div class="msg in sticker-msg">' + m.sticker + "</div>";
    return '<div class="msg in"><span class="who" style="color:' + COLORS[m.who] + '">' + m.who +
      "</span>" + m.text + '<span class="meta">' + m.time + "</span></div>";
  }

  function playChat(){
    chatBody.innerHTML = "";
    if (reduced){
      chatBody.innerHTML = SCRIPT.map(bubbleHTML).join("");
      return;
    }
    var i = 0;
    function next(){
      if (i >= SCRIPT.length){
        setTimeout(playChat, 9000); /* gentle loop */
        return;
      }
      var m = SCRIPT[i++];
      if (m.sys || m.out){
        chatBody.insertAdjacentHTML("beforeend", bubbleHTML(m));
        chatBody.lastElementChild.classList.add("pop-in");
        setTimeout(next, m.sys ? 700 : 900);
        return;
      }
      var typing = document.createElement("div");
      typing.className = "typing pop-in";
      typing.innerHTML = "<i></i><i></i><i></i>";
      chatBody.appendChild(typing);
      setTimeout(function(){
        typing.remove();
        chatBody.insertAdjacentHTML("beforeend", bubbleHTML(m));
        chatBody.lastElementChild.classList.add("pop-in");
        setTimeout(next, 650);
      }, 750);
    }
    next();
  }
  playChat();

  /* ---------- floating reactions ---------- */
  var phoneZone = document.getElementById("phoneZone");
  document.querySelectorAll(".react-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
      for (var k = 0; k < 5; k++){
        var s = document.createElement("span");
        s.className = "float-emoji";
        s.textContent = btn.getAttribute("data-emoji");
        s.style.left = (18 + Math.random() * 64) + "%";
        s.style.bottom = (70 + Math.random() * 30) + "px";
        s.style.animationDelay = (k * 0.12) + "s";
        phoneZone.appendChild(s);
        (function(el){ setTimeout(function(){ el.remove(); }, 2400); })(s);
      }
    });
  });

  /* ---------- marquee ---------- */
  var WORDS = ["memes","late-night talks","random thoughts","new friends","song recommendations",
    "good morning spam","life updates","inside jokes","voice notes","zero judgement","chai opinions","birthday wishes"];
  var half = WORDS.map(function(w){ return "<span>" + w + '</span><span class="sep">✦</span>'; }).join("");
  document.getElementById("marqueeTrack").innerHTML = half + half;

  /* ---------- vibe picker ---------- */
  var VIBES = {
    shy:     { accent:"#128C7E", soft:"#D8F5DF",
               msg:"hi everyone 🥺 I'm new here… a little shy, but I brought virtual snacks. be gentle?" },
    chaos:   { accent:"#E8590C", soft:"#FFE8D6",
               msg:"HELLO BEAUTIFUL PEOPLE 🌪️ I have arrived and I bring absolutely no chill. who missed me (you don't know me yet)" },
    meme:    { accent:"#7048E8", soft:"#E7E0FF",
               msg:"greetings. I heard this group runs on memes, so I brought my finest collection 👑 rate my first drop" },
    thinker: { accent:"#1971C2", soft:"#D6EBFF",
               msg:"hey 🌙 quick 2 AM question to start: if you could have dinner with anyone, dead or alive… who's sitting across from you?" }
  };
  var ICEBREAKERS = [
    "hot take time 🔥: pineapple on pizza — yes or absolutely not?",
    "what's a song you can listen to on loop forever? 🎧",
    "describe your day using only emojis. go. 👀",
    "chai or coffee? defend your answer ☕",
    "what's the most random thing you learned this week? 🤯",
    "if our group had a theme song, what would it be? 🎶",
    "unpopular opinion you're willing to fight for? 🥊",
    "what's your comfort movie for bad days? 🍿",
    "morning person or night owl — and is it by choice? 🦉",
    "drop your current phone wallpaper. no context. 📱"
  ];
  var draftText = document.getElementById("draftText");
  var currentDraft = VIBES.shy.msg;
  function setDraft(text){
    currentDraft = text;
    draftText.textContent = text;
    var draft = draftText.parentElement;
    draft.classList.remove("pop-in"); void draft.offsetWidth; draft.classList.add("pop-in");
  }
  setDraft(currentDraft);

  document.querySelectorAll(".vibe-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
      document.querySelectorAll(".vibe-btn").forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      var v = VIBES[btn.getAttribute("data-vibe")];
      document.documentElement.style.setProperty("--accent", v.accent);
      document.documentElement.style.setProperty("--accent-soft",
        document.documentElement.getAttribute("data-theme") === "dark" ? "#123B33" : v.soft);
      setDraft(v.msg);
    });
  });

  document.getElementById("diceBtn").addEventListener("click", function(){
    var pick;
    do { pick = ICEBREAKERS[Math.floor(Math.random() * ICEBREAKERS.length)]; }
    while (pick === currentDraft);
    setDraft(pick);
  });

  document.getElementById("copyBtn").addEventListener("click", function(){
    function done(){ showToast("Copied! Now join & paste it 💚"); }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(currentDraft).then(done, function(){ fallback(); });
    } else fallback();
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = currentDraft; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); }
      catch(e){ showToast("Copy didn't work — long-press the message instead"); }
      ta.remove();
    }
  });

  /* ---------- FAQ as chat ---------- */
  var FAQ = [
    { q:"What even is Inocent World? 👀",
      a:"A friendly WhatsApp group for chatting, memes and making friends — a little escape from everyday chaos. That's it, that's the whole pitch. 💚" },
    { q:"Okay, how do I join?",
      a:'Tap any green join button (or the ➤ send button) and WhatsApp opens the invite. Confirm, say hi, done. <a data-link="group" href="' + CONFIG.groupLink + '" target="_blank" rel="noopener">Join right now ↗</a>' },
    { q:"Is everyone welcome here?",
      a:"Yes — as long as you're kind and follow the house rules above. Respectful humans of all backgrounds, come on in. 🤝" },
    { q:"Where do announcements live?",
      a:'On the noticeboard above, and on our <a data-link="channel" href="' + CONFIG.channelLink + '" target="_blank" rel="noopener">WhatsApp channel ↗</a> for updates you don\'t want to miss. 📣' },
    { q:"Can I actually make friends here? 🥺",
      a:"That's literally why this group exists. Join conversations, let it happen naturally — and protect your privacy while meeting new people online. 🔒" }
  ];
  var faqChat = document.getElementById("faqChat");
  var answerEl = null;

  FAQ.forEach(function(item, idx){
    var btn = document.createElement("button");
    btn.className = "faq-q";
    btn.innerHTML = item.q + '<span class="ticks">✓✓</span>';
    btn.addEventListener("click", function(){ answer(item, btn); });
    faqChat.appendChild(btn);
    if (idx === 0) answer(item, btn, true);
  });

  function answer(item, btn, instant){
    document.querySelectorAll(".faq-q").forEach(function(b){ b.classList.remove("active"); });
    btn.classList.add("active");
    if (answerEl) answerEl.remove();
    answerEl = document.createElement("div");
    if (instant || reduced){
      answerEl.className = "faq-a";
      answerEl.innerHTML = '<span class="who">Inocent World 💚</span>' + item.a;
      btn.after(answerEl);
      return;
    }
    answerEl.className = "typing";
    answerEl.innerHTML = "<i></i><i></i><i></i>";
    btn.after(answerEl);
    setTimeout(function(){
      answerEl.className = "faq-a pop-in";
      answerEl.innerHTML = '<span class="who">Inocent World 💚</span>' + item.a;
    }, 550);
  }

  /* ---------- noticeboard from updates.json ---------- */
  fetch("./updates.json").then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(items){
    if(!Array.isArray(items) || !items.length) return;
    var first = document.querySelector(".board .note");
    if(!first) return;
    var esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
    var holder = document.createElement("div");
    holder.innerHTML = items.map(function(it){
      return '<div class="note"><b>' + esc(it.title || "Community update") + "</b><p>" +
             esc(it.message || "") + "</p><small>" + esc(it.label || "COMMUNITY UPDATE") + "</small></div>";
    }).join("");
    var board = first.parentNode, old = board.querySelectorAll(".note");
    board.insertBefore(holder, old[0]);
    old.forEach(function(n){ n.remove(); });
    while(holder.firstChild) board.insertBefore(holder.firstChild, holder);
    holder.remove();
  }).catch(function(){});
})();
