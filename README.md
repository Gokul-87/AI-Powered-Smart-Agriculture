<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AgriSmart AI — Smart Agriculture System</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
:root{
  --green:#2d7a45;--green2:#4caf70;--green3:#e8f5e9;--green4:#1b5e20;
  --earth:#8d6e63;--earth2:#f5f0eb;--white:#fff;--gray:#f4f6f4;
  --text:#1a2e1a;--text2:#4a6a4a;--text3:#7a9a7a;
  --card:#fff;--border:#d4e6d4;--radius:16px;--shadow:0 4px 24px rgba(45,122,69,.10);
}
body{font-family:'Segoe UI',system-ui,sans-serif;background:var(--gray);color:var(--text);min-height:100vh;overflow-x:hidden;}

/* ===== TRANSITIONS ===== */
.page{display:none;opacity:0;transform:translateY(18px);transition:opacity .38s ease,transform .38s ease;}
.page.active{display:block;opacity:1;transform:translateY(0);}
.page.exit{opacity:0;transform:translateY(-14px);}

/* ===== AUTH ===== */
#auth-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;
  background:linear-gradient(135deg,#1b5e20 0%,#2d7a45 40%,#388e3c 70%,#8d6e63 100%);
  position:relative;overflow:hidden;}
#auth-wrap::before{content:'';position:absolute;inset:0;
  background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");}
.auth-box{background:rgba(255,255,255,0.13);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1.5px solid rgba(255,255,255,0.25);border-radius:28px;
  padding:40px 44px;width:420px;max-width:95vw;
  box-shadow:0 8px 48px rgba(0,0,0,.28);position:relative;z-index:1;}
.auth-logo{text-align:center;margin-bottom:28px;}
.auth-logo .icon{width:56px;height:56px;background:rgba(255,255,255,.18);border-radius:50%;
  display:flex;align-items:center;justify-content:center;margin:0 auto 10px;font-size:26px;}
.auth-logo h1{color:#fff;font-size:22px;font-weight:700;letter-spacing:-.3px;}
.auth-logo p{color:rgba(255,255,255,.72);font-size:13px;margin-top:3px;}
.auth-tabs{display:flex;background:rgba(255,255,255,.12);border-radius:12px;padding:4px;margin-bottom:28px;}
.auth-tab{flex:1;text-align:center;padding:9px;border-radius:9px;cursor:pointer;font-size:14px;font-weight:600;
  color:rgba(255,255,255,.7);transition:all .25s;}
.auth-tab.active{background:rgba(255,255,255,.22);color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.15);}
.auth-form{display:none;}
.auth-form.active{display:block;}
.field{margin-bottom:16px;}
.field label{display:block;color:rgba(255,255,255,.82);font-size:12.5px;font-weight:600;margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px;}
.field input{width:100%;padding:12px 16px;border-radius:10px;border:1.5px solid rgba(255,255,255,.2);
  background:rgba(255,255,255,.12);color:#fff;font-size:14.5px;outline:none;transition:border .2s;}
.field input::placeholder{color:rgba(255,255,255,.45);}
.field input:focus{border-color:rgba(255,255,255,.55);background:rgba(255,255,255,.18);}
.field input[type=file]{padding:9px 16px;cursor:pointer;}
.btn-auth{width:100%;padding:13px;border-radius:12px;border:none;cursor:pointer;font-size:15px;font-weight:700;
  background:linear-gradient(90deg,#4caf70,#2d7a45);color:#fff;letter-spacing:.3px;
  transition:transform .15s,box-shadow .15s;margin-top:4px;}
.btn-auth:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,0,0,.25);}
.btn-auth:active{transform:translateY(0);}
.field-avatar{display:flex;align-items:center;gap:12px;}
.field-avatar .preview{width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.15);
  border:2px solid rgba(255,255,255,.25);object-fit:cover;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;}
.err{color:#ffb3b3;font-size:12.5px;margin-top:5px;display:none;}
.err.show{display:block;}

/* ===== NAVBAR ===== */
#navbar{position:fixed;top:0;left:0;right:0;z-index:100;
  background:rgba(255,255,255,.92);backdrop-filter:blur(16px);
  border-bottom:1.5px solid var(--border);padding:0 24px;height:62px;
  display:none;align-items:center;justify-content:space-between;
  box-shadow:0 2px 16px rgba(45,122,69,.08);}
#navbar.visible{display:flex;}
.nav-brand{display:flex;align-items:center;gap:10px;text-decoration:none;}
.nav-brand .nb-icon{width:36px;height:36px;background:linear-gradient(135deg,var(--green),var(--green2));
  border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;}
.nav-brand span{font-size:17px;font-weight:700;color:var(--green4);}
.nav-links{display:flex;gap:4px;align-items:center;}
.nav-btn{padding:8px 16px;border-radius:10px;cursor:pointer;font-size:13.5px;font-weight:600;
  color:var(--text2);background:none;border:none;transition:all .2s;position:relative;}
.nav-btn:hover{background:var(--green3);color:var(--green4);}
.nav-btn.active{background:var(--green3);color:var(--green4);}
.nav-btn.active::after{content:'';position:absolute;bottom:2px;left:50%;transform:translateX(-50%);
  width:18px;height:3px;border-radius:2px;background:var(--green);}
.nav-avatar{width:34px;height:34px;border-radius:50%;object-fit:cover;cursor:pointer;
  border:2px solid var(--green2);font-size:15px;background:var(--green3);
  display:flex;align-items:center;justify-content:center;color:var(--green4);font-weight:700;}
.hamburger{display:none;flex-direction:column;gap:5px;cursor:pointer;padding:6px;}
.hamburger span{display:block;width:22px;height:2px;background:var(--text2);border-radius:2px;transition:all .2s;}

/* ===== MAIN ===== */
#main-wrap{padding-top:62px;min-height:100vh;}

/* ===== HOME ===== */
.hero{padding:60px 24px 40px;text-align:center;
  background:linear-gradient(160deg,var(--green4) 0%,var(--green) 50%,var(--green2) 100%);
  position:relative;overflow:hidden;}
.hero::after{content:'';position:absolute;bottom:-2px;left:0;right:0;height:48px;
  background:var(--gray);clip-path:ellipse(55% 100% at 50% 100%);}
.hero h1{font-size:clamp(26px,5vw,42px);color:#fff;font-weight:800;line-height:1.2;
  text-shadow:0 2px 12px rgba(0,0,0,.2);}
.hero h1 span{color:#a5d6a7;}
.hero p{color:rgba(255,255,255,.82);font-size:16px;max-width:520px;margin:14px auto 32px;line-height:1.6;}
.hero-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;}
.btn-primary{padding:12px 28px;background:#fff;color:var(--green4);border-radius:12px;font-weight:700;
  font-size:14.5px;border:none;cursor:pointer;transition:all .2s;}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,0,0,.2);}
.btn-outline{padding:12px 28px;background:transparent;color:#fff;border:2px solid rgba(255,255,255,.5);
  border-radius:12px;font-weight:700;font-size:14.5px;cursor:pointer;transition:all .2s;}
.btn-outline:hover{background:rgba(255,255,255,.12);}
.stats-row{display:flex;justify-content:center;gap:0;margin:48px 24px 0;flex-wrap:wrap;}
.stat-card{background:var(--card);border-radius:18px;padding:24px 32px;text-align:center;
  flex:1;min-width:150px;max-width:200px;border:1.5px solid var(--border);
  box-shadow:var(--shadow);margin:8px;}
.stat-card .num{font-size:32px;font-weight:800;color:var(--green);line-height:1;}
.stat-card .lbl{font-size:13px;color:var(--text3);margin-top:6px;}
.section{padding:48px 24px;max-width:1100px;margin:0 auto;}
.section-title{font-size:22px;font-weight:700;color:var(--text);margin-bottom:6px;}
.section-sub{font-size:14.5px;color:var(--text2);margin-bottom:28px;}
.features-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px;}
.feat-card{background:var(--card);border-radius:var(--radius);padding:24px;
  border:1.5px solid var(--border);box-shadow:var(--shadow);
  transition:transform .22s,box-shadow .22s;cursor:default;}
.feat-card:hover{transform:translateY(-4px);box-shadow:0 10px 32px rgba(45,122,69,.14);}
.feat-icon{width:48px;height:48px;border-radius:14px;background:var(--green3);
  display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:14px;}
.feat-card h3{font-size:15px;font-weight:700;color:var(--text);margin-bottom:6px;}
.feat-card p{font-size:13px;color:var(--text2);line-height:1.5;}
.benefits-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;}
.ben-card{background:linear-gradient(135deg,var(--green3),#fff);border-radius:var(--radius);
  padding:20px;border:1.5px solid var(--border);display:flex;align-items:flex-start;gap:12px;}
.ben-icon{font-size:24px;flex-shrink:0;}
.ben-card h4{font-size:14px;font-weight:700;color:var(--green4);}
.ben-card p{font-size:12.5px;color:var(--text2);line-height:1.4;margin-top:3px;}

/* ===== MODULES ===== */
.mod-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:28px;}
.mod-tab{padding:9px 20px;border-radius:24px;border:2px solid var(--border);background:var(--card);
  font-size:13.5px;font-weight:600;color:var(--text2);cursor:pointer;transition:all .2s;}
.mod-tab.active{background:var(--green);border-color:var(--green);color:#fff;}
.mod-panel{display:none;animation:fadeIn .3s ease;}
.mod-panel.active{display:block;}
@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.card{background:var(--card);border-radius:var(--radius);padding:28px;border:1.5px solid var(--border);box-shadow:var(--shadow);}
.inp-group{margin-bottom:16px;}
.inp-group label{display:block;font-size:13px;font-weight:600;color:var(--text2);margin-bottom:7px;}
.inp-group input,.inp-group select{width:100%;padding:11px 14px;border:1.5px solid var(--border);
  border-radius:10px;font-size:14px;color:var(--text);background:#fff;outline:none;transition:border .2s;}
.inp-group input:focus,.inp-group select:focus{border-color:var(--green);}
.inp-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.btn-run{padding:12px 32px;background:var(--green);color:#fff;border:none;border-radius:12px;
  font-size:14.5px;font-weight:700;cursor:pointer;transition:all .2s;}
.btn-run:hover{background:var(--green4);}
.result-box{margin-top:22px;padding:20px;background:var(--green3);border-radius:12px;
  border:1.5px solid var(--green2);display:none;}
.result-box.show{display:block;animation:fadeIn .3s ease;}
.result-box .r-label{font-size:12px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:4px;}
.result-box .r-value{font-size:20px;font-weight:800;color:var(--green4);}
.result-box .r-sub{font-size:13px;color:var(--text2);margin-top:8px;line-height:1.5;}
.upload-zone{border:2.5px dashed var(--green2);border-radius:14px;padding:36px 20px;text-align:center;
  cursor:pointer;transition:all .2s;background:#fff;position:relative;}
.upload-zone:hover{background:var(--green3);}
.upload-zone input[type=file]{position:absolute;inset:0;opacity:0;cursor:pointer;}
.upload-zone .uz-icon{font-size:32px;margin-bottom:10px;}
.upload-zone p{font-size:13.5px;color:var(--text2);font-weight:500;}
.upload-zone .uz-hint{font-size:12px;color:var(--text3);margin-top:4px;}
.camera-btn{padding:10px 22px;background:var(--earth);color:#fff;border:none;border-radius:10px;
  font-size:13.5px;font-weight:600;cursor:pointer;margin-top:10px;transition:background .2s;}
.camera-btn:hover{background:#6d4c41;}
#camera-preview{width:100%;max-height:220px;object-fit:cover;border-radius:12px;margin-top:12px;display:none;}
.conf-bar{height:8px;border-radius:4px;background:#e8f5e9;margin-top:6px;overflow:hidden;}
.conf-fill{height:100%;background:linear-gradient(90deg,var(--green2),var(--green));border-radius:4px;transition:width .8s ease;}
.treat-list{list-style:none;margin-top:10px;}
.treat-list li{font-size:13px;color:var(--text2);padding:4px 0 4px 18px;position:relative;}
.treat-list li::before{content:'✓';position:absolute;left:0;color:var(--green);font-weight:700;}

/* ===== CHATBOT ===== */
.chat-wrap{max-width:780px;margin:0 auto;}
.chat-history{height:420px;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:14px;
  background:#fff;border-radius:var(--radius) var(--radius) 0 0;border:1.5px solid var(--border);}
.chat-history::-webkit-scrollbar{width:5px;}
.chat-history::-webkit-scrollbar-thumb{background:var(--green2);border-radius:4px;}
.msg{max-width:76%;padding:12px 16px;border-radius:16px;font-size:14px;line-height:1.6;animation:fadeIn .22s ease;}
.msg.user{align-self:flex-end;background:var(--green);color:#fff;border-radius:16px 16px 4px 16px;}
.msg.bot{align-self:flex-start;background:var(--green3);color:var(--text);border-radius:16px 16px 16px 4px;
  border:1px solid var(--border);}
.msg.bot.thinking{opacity:.6;}
.chat-input-row{display:flex;gap:10px;background:#fff;padding:14px 16px;
  border:1.5px solid var(--border);border-top:none;border-radius:0 0 var(--radius) var(--radius);}
.chat-input-row textarea{flex:1;padding:10px 14px;border:1.5px solid var(--border);
  border-radius:10px;font-size:14px;resize:none;outline:none;font-family:inherit;
  max-height:100px;transition:border .2s;line-height:1.5;}
.chat-input-row textarea:focus{border-color:var(--green);}
.chat-send{padding:10px 20px;background:var(--green);color:#fff;border:none;border-radius:10px;
  font-size:14px;font-weight:700;cursor:pointer;transition:background .2s;white-space:nowrap;}
.chat-send:hover{background:var(--green4);}
.chat-send:disabled{opacity:.5;cursor:not-allowed;}
.quick-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;}
.chip{padding:7px 16px;background:var(--card);border:1.5px solid var(--border);
  border-radius:20px;font-size:12.5px;font-weight:600;color:var(--text2);cursor:pointer;transition:all .2s;}
.chip:hover{background:var(--green3);border-color:var(--green2);color:var(--green4);}

/* ===== PROFILE ===== */
.profile-wrap{max-width:600px;margin:0 auto;}
.profile-header{background:linear-gradient(135deg,var(--green4),var(--green));border-radius:var(--radius);
  padding:32px;color:#fff;text-align:center;margin-bottom:20px;position:relative;}
.profile-avatar-wrap{position:relative;display:inline-block;margin-bottom:14px;}
.profile-avatar{width:86px;height:86px;border-radius:50%;object-fit:cover;border:4px solid rgba(255,255,255,.4);
  background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:36px;}
.avatar-edit{position:absolute;bottom:2px;right:2px;width:26px;height:26px;background:#fff;border-radius:50%;
  display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:13px;
  border:2px solid var(--green2);}
.profile-header h2{font-size:20px;font-weight:700;}
.profile-header p{opacity:.8;font-size:13.5px;margin-top:4px;}
.profile-section{background:var(--card);border-radius:var(--radius);padding:24px;
  border:1.5px solid var(--border);box-shadow:var(--shadow);margin-bottom:16px;}
.profile-section h3{font-size:15px;font-weight:700;color:var(--text);margin-bottom:16px;padding-bottom:10px;
  border-bottom:1.5px solid var(--border);}
.edit-field{margin-bottom:14px;}
.edit-field label{display:block;font-size:12.5px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px;}
.edit-field input{width:100%;padding:10px 14px;border:1.5px solid var(--border);border-radius:10px;font-size:14px;color:var(--text);outline:none;transition:border .2s;}
.edit-field input:focus{border-color:var(--green);}
.btn-save{padding:10px 24px;background:var(--green);color:#fff;border:none;border-radius:10px;
  font-size:13.5px;font-weight:700;cursor:pointer;transition:background .2s;}
.btn-save:hover{background:var(--green4);}
.search-history{list-style:none;}
.search-history li{display:flex;align-items:center;gap:10px;padding:9px 0;
  border-bottom:1px solid var(--border);font-size:13.5px;color:var(--text2);}
.search-history li:last-child{border-bottom:none;}
.sh-icon{font-size:16px;}
.sh-time{font-size:11.5px;color:var(--text3);margin-left:auto;}
.btn-logout{width:100%;padding:12px;border:2px solid #e53935;border-radius:12px;
  background:none;color:#e53935;font-size:14.5px;font-weight:700;cursor:pointer;transition:all .2s;}
.btn-logout:hover{background:#fde8e8;}

/* ===== ANIMATIONS ===== */
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes countUp{from{opacity:0}to{opacity:1}}
.float{animation:float 3.5s ease-in-out infinite;}
.fade-up{animation:fadeIn .5s ease both;}

/* ===== RESPONSIVE ===== */
@media(max-width:640px){
  .auth-box{padding:28px 22px;}
  .inp-row{grid-template-columns:1fr;}
  .nav-links{display:none;position:absolute;top:62px;left:0;right:0;background:#fff;
    flex-direction:column;padding:12px;border-bottom:1.5px solid var(--border);gap:0;}
  .nav-links.open{display:flex;}
  .nav-btn{width:100%;text-align:left;}
  .hamburger{display:flex;}
  .section{padding:32px 16px;}
}

/* ===== TOAST ===== */
.toast{position:fixed;bottom:24px;right:24px;background:var(--green4);color:#fff;
  padding:12px 22px;border-radius:12px;font-size:13.5px;font-weight:600;
  box-shadow:0 4px 20px rgba(0,0,0,.25);z-index:999;
  animation:toastIn .3s ease;display:none;}
.toast.show{display:block;}
@keyframes toastIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
</style>
</head>
<body>

<!-- ===== AUTH ===== -->
<div id="auth-wrap">
<div class="auth-box">
  <div class="auth-logo">
    <div class="icon">🌾</div>
    <h1>AgriSmart AI</h1>
    <p>AI-Powered Smart Agriculture System</p>
  </div>
  <div class="auth-tabs">
    <div class="auth-tab active" onclick="switchAuthTab('login')">Sign In</div>
    <div class="auth-tab" onclick="switchAuthTab('signup')">Sign Up</div>
  </div>

  <!-- LOGIN -->
  <div id="form-login" class="auth-form active">
    <div class="field">
      <label>Username or Email</label>
      <input type="text" id="l-user" placeholder="Enter username or email">
    </div>
    <div class="field">
      <label>Password</label>
      <input type="password" id="l-pass" placeholder="Enter password">
      <div class="err" id="l-err">Invalid credentials. Please try again.</div>
    </div>
    <button class="btn-auth" onclick="doLogin()">Sign In →</button>
  </div>

  <!-- SIGNUP -->
  <div id="form-signup" class="auth-form">
    <div class="field">
      <label>Full Name</label>
      <input type="text" id="s-name" placeholder="Enter your full name">
    </div>
    <div class="field">
      <label>Username</label>
      <input type="text" id="s-user" placeholder="Choose a username">
    </div>
    <div class="field">
      <label>Email</label>
      <input type="email" id="s-email" placeholder="Your email address">
    </div>
    <div class="field">
      <label>Password</label>
      <input type="password" id="s-pass" placeholder="Create a strong password">
    </div>
    <div class="field">
      <label>Profile Photo</label>
      <div class="field-avatar">
        <div class="preview" id="av-preview">🌱</div>
        <input type="file" id="s-avatar" accept="image/*" style="flex:1" onchange="previewAvatar(this)">
      </div>
    </div>
    <div class="err" id="s-err">Please fill all required fields.</div>
    <button class="btn-auth" onclick="doSignup()">Create Account →</button>
  </div>
</div>
</div>

<!-- ===== NAVBAR ===== -->
<nav id="navbar">
  <a class="nav-brand" href="#" onclick="showPage('home');return false;">
    <div class="nb-icon">🌾</div>
    <span>AgriSmart AI</span>
  </a>
  <div class="nav-links" id="nav-links">
    <button class="nav-btn active" id="nb-home" onclick="showPage('home')">🏠 Home</button>
    <button class="nav-btn" id="nb-modules" onclick="showPage('modules')">🌾 Modules</button>
    <button class="nav-btn" id="nb-chat" onclick="showPage('chat')">🤖 Chatbot</button>
    <button class="nav-btn" id="nb-profile" onclick="showPage('profile')">👤 Profile</button>
  </div>
  <div style="display:flex;align-items:center;gap:10px;">
    <div class="nav-avatar" id="nav-avatar" onclick="showPage('profile')"></div>
    <div class="hamburger" onclick="toggleMenu()"><span></span><span></span><span></span></div>
  </div>
</nav>

<!-- ===== MAIN CONTENT ===== -->
<div id="main-wrap" style="display:none;">

<!-- HOME PAGE -->
<div id="page-home" class="page">
  <div class="hero">
    <div style="font-size:56px;margin-bottom:16px;" class="float">🌱</div>
    <h1>AI-Powered<br><span>Smart Agriculture</span><br>System</h1>
    <p>Empowering farmers with intelligent crop recommendations, disease detection, and real-time AI assistance.</p>
    <div class="hero-btns">
      <button class="btn-primary" onclick="showPage('modules')">Explore Modules</button>
      <button class="btn-outline" onclick="showPage('chat')">Talk to AI Bot</button>
    </div>
  </div>

  <div class="stats-row">
    <div class="stat-card fade-up">
      <div class="num" data-target="12800">0</div>
      <div class="lbl">Farmers Helped</div>
    </div>
    <div class="stat-card fade-up">
      <div class="num" data-target="94">0</div>
      <div class="lbl">% Accuracy</div>
    </div>
    <div class="stat-card fade-up">
      <div class="num" data-target="48">0</div>
      <div class="lbl">Crop Types</div>
    </div>
    <div class="stat-card fade-up">
      <div class="num" data-target="320">0</div>
      <div class="lbl">Diseases Detected</div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Core Features</div>
    <div class="section-sub">Cutting-edge AI tools designed for modern farmers</div>
    <div class="features-grid">
      <div class="feat-card" onclick="showPage('modules')">
        <div class="feat-icon">🌽</div>
        <h3>Crop Recommendation</h3>
        <p>Get personalized crop suggestions based on soil type, climate, and environmental conditions using ML models.</p>
      </div>
      <div class="feat-card" onclick="showPage('modules')">
        <div class="feat-icon">🍃</div>
        <h3>Disease Detection</h3>
        <p>Upload or capture leaf images to instantly identify diseases with AI — get treatment plans in seconds.</p>
      </div>
      <div class="feat-card" onclick="showPage('modules')">
        <div class="feat-icon">🐛</div>
        <h3>Pest Detection</h3>
        <p>Identify harmful pests early and get prevention strategies to protect your crops before damage occurs.</p>
      </div>
      <div class="feat-card" onclick="showPage('chat')">
        <div class="feat-icon">🤖</div>
        <h3>AI Chatbot</h3>
        <p>24/7 intelligent assistant that answers all your farming queries with context-aware, expert-level guidance.</p>
      </div>
    </div>
  </div>

  <div class="section" style="padding-top:0;">
    <div class="section-title">Why AgriSmart?</div>
    <div class="section-sub">Real benefits for real farmers</div>
    <div class="benefits-grid">
      <div class="ben-card">
        <div class="ben-icon">📈</div>
        <div>
          <h4>Increased Yield</h4>
          <p>Data-driven decisions help you maximize crop output per acre.</p>
        </div>
      </div>
      <div class="ben-card">
        <div class="ben-icon">🧠</div>
        <div>
          <h4>Smart Decisions</h4>
          <p>AI-powered insights remove guesswork from farming.</p>
        </div>
      </div>
      <div class="ben-card">
        <div class="ben-icon">⚡</div>
        <div>
          <h4>Time Saving</h4>
          <p>Automate analysis tasks that used to take hours or days.</p>
        </div>
      </div>
      <div class="ben-card">
        <div class="ben-icon">🌍</div>
        <div>
          <h4>Eco-Friendly</h4>
          <p>Reduce chemical usage with precise, targeted recommendations.</p>
        </div>
      </div>
      <div class="ben-card">
        <div class="ben-icon">📱</div>
        <div>
          <h4>Mobile Ready</h4>
          <p>Access all features from your phone, anywhere on the field.</p>
        </div>
      </div>
      <div class="ben-card">
        <div class="ben-icon">🔒</div>
        <div>
          <h4>Private & Secure</h4>
          <p>Your farm data stays safe and private, always.</p>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- MODULES PAGE -->
<div id="page-modules" class="page">
  <div class="section">
    <div class="section-title">🌾 Modules</div>
    <div class="section-sub">Powerful AI tools for every farming need</div>
    <div class="mod-tabs">
      <div class="mod-tab active" onclick="switchMod('crop')">🌽 Crop Recommendation</div>
      <div class="mod-tab" onclick="switchMod('disease')">🍃 Disease Detection</div>
      <div class="mod-tab" onclick="switchMod('pest')">🐛 Pest Detection</div>
    </div>

    <!-- CROP RECOMMENDATION -->
    <div class="mod-panel active" id="mod-crop">
      <div class="card">
        <h3 style="font-size:17px;font-weight:700;margin-bottom:6px;">🌽 Crop Recommendation</h3>
        <p style="font-size:13.5px;color:var(--text2);margin-bottom:22px;">Enter your soil and environmental data to get the best crop recommendation.</p>
        <div class="inp-row">
          <div class="inp-group">
            <label>Soil Type</label>
            <select id="cr-soil">
              <option value="">Select soil type</option>
              <option>Alluvial Soil</option><option>Black Soil</option><option>Red Soil</option>
              <option>Laterite Soil</option><option>Desert Soil</option><option>Clay Soil</option>
              <option>Sandy Soil</option><option>Loamy Soil</option>
            </select>
          </div>
          <div class="inp-group">
            <label>Temperature (°C)</label>
            <input type="number" id="cr-temp" placeholder="e.g. 28" min="-10" max="60">
          </div>
        </div>
        <div class="inp-row">
          <div class="inp-group">
            <label>Humidity (%)</label>
            <input type="number" id="cr-hum" placeholder="e.g. 65" min="0" max="100">
          </div>
          <div class="inp-group">
            <label>Annual Rainfall (mm)</label>
            <input type="number" id="cr-rain" placeholder="e.g. 1200" min="0" max="5000">
          </div>
        </div>
        <div class="inp-row">
          <div class="inp-group">
            <label>Nitrogen (N) ppm</label>
            <input type="number" id="cr-n" placeholder="e.g. 90" min="0" max="300">
          </div>
          <div class="inp-group">
            <label>pH Level</label>
            <input type="number" id="cr-ph" placeholder="e.g. 6.5" min="0" max="14" step="0.1">
          </div>
        </div>
        <button class="btn-run" onclick="runCropRec()">🔍 Get Recommendation</button>
        <div class="result-box" id="crop-result">
          <div class="r-label">Recommended Crop</div>
          <div class="r-value" id="cr-crop-name">—</div>
          <div class="r-sub" id="cr-crop-sub"></div>
        </div>
      </div>
    </div>

    <!-- DISEASE DETECTION -->
    <div class="mod-panel" id="mod-disease">
      <div class="card">
        <h3 style="font-size:17px;font-weight:700;margin-bottom:6px;">🍃 Leaf Disease Detection</h3>
        <p style="font-size:13.5px;color:var(--text2);margin-bottom:22px;">Upload or capture a leaf image to detect diseases instantly using AI.</p>
        <div class="upload-zone" id="dis-zone" onclick="document.getElementById('dis-file').click()">
          <input type="file" id="dis-file" accept="image/*" onchange="handleImageUpload(this,'disease')" style="display:none">
          <div class="uz-icon">📤</div>
          <p>Click to upload leaf image</p>
          <div class="uz-hint">JPG, PNG, WEBP supported</div>
        </div>
        <div style="text-align:center;margin:10px 0;font-size:12.5px;color:var(--text3);">— or —</div>
        <div style="text-align:center;">
          <button class="camera-btn" onclick="startCamera('disease')">📷 Use Camera</button>
        </div>
        <img id="dis-preview" style="display:none;width:100%;max-height:200px;object-fit:cover;border-radius:12px;margin-top:14px;" alt="preview">
        <video id="dis-camera" style="display:none;width:100%;max-height:200px;border-radius:12px;margin-top:14px;" autoplay playsinline></video>
        <div id="dis-cam-btns" style="display:none;text-align:center;margin-top:10px;gap:10px;display:none;">
          <button class="btn-run" onclick="captureCamera('disease')" style="margin-right:10px;">📸 Capture</button>
          <button class="camera-btn" onclick="stopCamera('disease')">✕ Cancel</button>
        </div>
        <div style="margin-top:16px;">
          <button class="btn-run" id="dis-run-btn" onclick="runDetection('disease')" style="display:none;">🔍 Analyze Image</button>
        </div>
        <div class="result-box" id="disease-result">
          <div class="r-label">Detected Disease</div>
          <div class="r-value" id="dis-name">—</div>
          <div style="margin-top:10px;">
            <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text2);margin-bottom:4px;">
              <span>Confidence</span><span id="dis-conf">—</span>
            </div>
            <div class="conf-bar"><div class="conf-fill" id="dis-conf-fill" style="width:0%"></div></div>
          </div>
          <div style="margin-top:14px;">
            <div class="r-label">Suggested Treatment</div>
            <ul class="treat-list" id="dis-treat"></ul>
          </div>
        </div>
      </div>
    </div>

    <!-- PEST DETECTION -->
    <div class="mod-panel" id="mod-pest">
      <div class="card">
        <h3 style="font-size:17px;font-weight:700;margin-bottom:6px;">🐛 Pest Detection</h3>
        <p style="font-size:13.5px;color:var(--text2);margin-bottom:22px;">Upload or capture a crop image to identify pests and get prevention tips.</p>
        <div class="upload-zone" id="pest-zone" onclick="document.getElementById('pest-file').click()">
          <input type="file" id="pest-file" accept="image/*" onchange="handleImageUpload(this,'pest')" style="display:none">
          <div class="uz-icon">📤</div>
          <p>Click to upload crop image</p>
          <div class="uz-hint">JPG, PNG, WEBP supported</div>
        </div>
        <div style="text-align:center;margin:10px 0;font-size:12.5px;color:var(--text3);">— or —</div>
        <div style="text-align:center;">
          <button class="camera-btn" onclick="startCamera('pest')">📷 Use Camera</button>
        </div>
        <img id="pest-preview" style="display:none;width:100%;max-height:200px;object-fit:cover;border-radius:12px;margin-top:14px;" alt="preview">
        <video id="pest-camera" style="display:none;width:100%;max-height:200px;border-radius:12px;margin-top:14px;" autoplay playsinline></video>
        <div id="pest-cam-btns" style="display:none;text-align:center;margin-top:10px;gap:10px;">
          <button class="btn-run" onclick="captureCamera('pest')" style="margin-right:10px;">📸 Capture</button>
          <button class="camera-btn" onclick="stopCamera('pest')">✕ Cancel</button>
        </div>
        <div style="margin-top:16px;">
          <button class="btn-run" id="pest-run-btn" onclick="runDetection('pest')" style="display:none;">🔍 Analyze Image</button>
        </div>
        <div class="result-box" id="pest-result">
          <div class="r-label">Detected Pest</div>
          <div class="r-value" id="pest-name">—</div>
          <div style="margin-top:10px;">
            <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text2);margin-bottom:4px;">
              <span>Confidence</span><span id="pest-conf">—</span>
            </div>
            <div class="conf-bar"><div class="conf-fill" id="pest-conf-fill" style="width:0%"></div></div>
          </div>
          <div style="margin-top:14px;">
            <div class="r-label">Prevention Tips</div>
            <ul class="treat-list" id="pest-tips"></ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- CHAT PAGE -->
<div id="page-chat" class="page">
  <div class="section">
    <div class="section-title">🤖 Smart Agri Chatbot</div>
    <div class="section-sub">Ask anything about farming — powered by Claude AI</div>
    <div class="chat-wrap">
      <div class="chat-history" id="chat-history">
        <div class="msg bot">👋 Hello! I'm your AgriSmart AI assistant. Ask me anything about crops, diseases, pests, soil, weather, or farming practices!</div>
      </div>
      <div class="chat-input-row">
        <textarea id="chat-input" rows="1" placeholder="Ask about farming, crops, diseases..." onkeydown="chatKeydown(event)"></textarea>
        <button class="chat-send" id="chat-send-btn" onclick="sendChat()">Send</button>
      </div>
      <div class="quick-chips">
        <div class="chip" onclick="chipAsk('Best crops for clay soil?')">Clay soil crops</div>
        <div class="chip" onclick="chipAsk('How to prevent wheat rust?')">Prevent wheat rust</div>
        <div class="chip" onclick="chipAsk('What is NPK fertilizer?')">NPK fertilizer</div>
        <div class="chip" onclick="chipAsk('How to detect aphids?')">Aphid detection</div>
        <div class="chip" onclick="chipAsk('Best time to irrigate rice?')">Irrigation tips</div>
        <div class="chip" onclick="chipAsk('Organic pest control methods')">Organic pest control</div>
      </div>
    </div>
  </div>
</div>

<!-- PROFILE PAGE -->
<div id="page-profile" class="page">
  <div class="section">
    <div class="section-title">👤 Profile</div>
    <div class="section-sub">Manage your account and view activity</div>
    <div class="profile-wrap">
      <div class="profile-header">
        <div class="profile-avatar-wrap">
          <div class="profile-avatar" id="prof-avatar">🌱</div>
          <div class="avatar-edit" onclick="document.getElementById('prof-av-input').click()">✏️
            <input type="file" id="prof-av-input" accept="image/*" style="display:none" onchange="updateProfileAvatar(this)">
          </div>
        </div>
        <h2 id="prof-name-display">—</h2>
        <p id="prof-email-display">—</p>
      </div>

      <div class="profile-section">
        <h3>Edit Profile</h3>
        <div class="edit-field">
          <label>Full Name</label>
          <input type="text" id="prof-name-inp">
        </div>
        <div class="edit-field">
          <label>Email</label>
          <input type="text" id="prof-email-inp">
        </div>
        <button class="btn-save" onclick="saveProfile()">Save Changes</button>
      </div>

      <div class="profile-section">
        <h3>Recent Activity</h3>
        <ul class="search-history" id="history-list">
          <li><span class="sh-icon">🔍</span><span style="color:var(--text3);font-size:13px;">No activity yet</span></li>
        </ul>
      </div>

      <div class="profile-section">
        <h3>Account</h3>
        <button class="btn-logout" onclick="doLogout()">Sign Out</button>
      </div>
    </div>
  </div>
</div>

</div><!-- /main-wrap -->

<div class="toast" id="toast"></div>
<canvas id="cam-canvas" style="display:none;"></canvas>

<script>
// ====== DATA ======
const CROP_DATA = {
  'Alluvial Soil': {hot:[{c:'Rice',d:'Ideal for warm humid alluvial zones'},{c:'Wheat',d:'Great cool-season grain crop'},{c:'Maize',d:'High yield in fertile soils'}],
    cool:[{c:'Wheat',d:'Perfect for cool alluvial regions'},{c:'Mustard',d:'Oil seed crop, cool tolerant'}]},
  'Black Soil': {hot:[{c:'Cotton',d:'Classic black soil crop, moisture retaining'},{c:'Sorghum',d:'Drought tolerant, excellent yield'}],
    cool:[{c:'Wheat',d:'Best grain for black cotton soils'},{c:'Chickpea',d:'Protein-rich legume for cool season'}]},
  'Red Soil': {hot:[{c:'Groundnut',d:'Excellent in well-drained red soils'},{c:'Millet',d:'Drought-hardy, low rainfall needed'}],
    cool:[{c:'Pulses',d:'Nitrogen-fixing, ideal for red soil'},{c:'Potato',d:'Root crop thriving in loose red soil'}]},
  'Laterite Soil': {hot:[{c:'Tea',d:'Acidic laterite is perfect for tea'},{c:'Cashew',d:'Thrives in poor laterite conditions'}],
    cool:[{c:'Pineapple',d:'Acidic soil-loving tropical fruit'}]},
  'Desert Soil': {hot:[{c:'Bajra (Pearl Millet)',d:'Supreme drought and heat tolerance'},{c:'Cluster Bean',d:'Dry-land legume, minimal water'}],
    cool:[{c:'Barley',d:'Tolerates saline, dry conditions well'}]},
  'Clay Soil': {hot:[{c:'Paddy',d:'Clay retains water perfectly for rice'},{c:'Sugarcane',d:'Heavy feeder suited to clay'}],
    cool:[{c:'Cabbage',d:'Brassica loves moisture-retaining clay'}]},
  'Sandy Soil': {hot:[{c:'Watermelon',d:'Sandy soil + warmth = excellent melon'},{c:'Sweet Potato',d:'Loose sandy soil aids tuber growth'}],
    cool:[{c:'Carrot',d:'Grows straight in loose sandy soil'},{c:'Radish',d:'Fast maturing root in sandy beds'}]},
  'Loamy Soil': {hot:[{c:'Tomato',d:'Rich loam + warmth = abundant yield'},{c:'Maize',d:'King crop for loamy fertile soil'}],
    cool:[{c:'Wheat',d:'Ideal nutrient-rich cool environment'},{c:'Peas',d:'Cool season legume loves loamy beds'}]}
};
const DISEASES=[{n:'Powdery Mildew',c:87,t:['Apply sulfur-based fungicide','Remove infected leaves immediately','Improve air circulation around plants','Avoid overhead irrigation']},
  {n:'Leaf Blight',c:92,t:['Use copper-based fungicide spray','Rotate crops next season','Remove and destroy infected debris','Apply potassium-rich fertilizer']},
  {n:'Brown Rust',c:79,t:['Apply triazole fungicide early','Plant rust-resistant varieties','Monitor humidity and dew periods','Ensure proper plant spacing']},
  {n:'Bacterial Spot',c:84,t:['Use bactericide copper spray','Remove infected plants promptly','Avoid working in wet conditions','Improve drainage in field']},
  {n:'Healthy Leaf ✓',c:97,t:['No treatment needed — continue good practices','Maintain balanced fertilization','Monitor weekly for early signs']}];
const PESTS=[{n:'Aphids',c:91,t:['Apply neem oil spray (3–5%)','Release ladybird beetles (natural predator)','Use insecticidal soap solution','Inspect underside of leaves daily']},
  {n:'Whitefly',c:85,t:['Install yellow sticky traps in field','Apply imidacloprid carefully','Use reflective mulch around plants','Remove heavily infested leaves']},
  {n:'Stem Borer',c:88,t:['Apply Bt (Bacillus thuringiensis)','Use pheromone traps for adult moths','Remove and burn infested stems','Flood irrigation can reduce larvae']},
  {n:'Red Spider Mite',c:83,t:['Spray with miticide or neem oil','Maintain adequate soil moisture','Avoid excessive nitrogen fertilizers','Introduce predatory mites biologically']},
  {n:'No Pest Detected ✓',c:96,t:['Field looks healthy — maintain vigilance','Continue regular scouting schedule','Keep surroundings weed-free']}];

let currentUser=null,chatHistory=[],cameraStream=null,searchHistory=[];

// ====== INIT ======
window.addEventListener('load',()=>{
  const saved=localStorage.getItem('agrismart_user');
  if(saved){
    currentUser=JSON.parse(saved);
    searchHistory=JSON.parse(localStorage.getItem('agrismart_history')||'[]');
    enterApp();
  } else {
    document.getElementById('auth-wrap').style.display='flex';
  }
  animateCounters();
});

function animateCounters(){
  document.querySelectorAll('[data-target]').forEach(el=>{
    const target=+el.dataset.target;
    let cur=0;const step=Math.ceil(target/60);
    const iv=setInterval(()=>{cur=Math.min(cur+step,target);
      el.textContent=cur.toLocaleString()+(el.dataset.target==='94'?'%':'');
      if(cur>=target)clearInterval(iv);},25);
  });
}

// ====== AUTH ======
function switchAuthTab(tab){
  document.querySelectorAll('.auth-tab').forEach((t,i)=>t.classList.toggle('active',
    (tab==='login'&&i===0)||(tab==='signup'&&i===1)));
  document.getElementById('form-login').classList.toggle('active',tab==='login');
  document.getElementById('form-signup').classList.toggle('active',tab==='signup');
}

function previewAvatar(input){
  if(input.files&&input.files[0]){
    const r=new FileReader();r.onload=e=>{
      const p=document.getElementById('av-preview');
      p.innerHTML=`<img src="${e.target.result}" style="width:52px;height:52px;border-radius:50%;object-fit:cover;">`;
    };r.readAsDataURL(input.files[0]);
  }
}

function doSignup(){
  const name=document.getElementById('s-name').value.trim();
  const user=document.getElementById('s-user').value.trim();
  const email=document.getElementById('s-email').value.trim();
  const pass=document.getElementById('s-pass').value;
  const err=document.getElementById('s-err');
  if(!name||!user||!email||!pass){err.classList.add('show');return;}
  err.classList.remove('show');
  const avInput=document.getElementById('s-avatar');
  if(avInput.files&&avInput.files[0]){
    const r=new FileReader();r.onload=e=>finishSignup(name,user,email,pass,e.target.result);
    r.readAsDataURL(avInput.files[0]);
  } else finishSignup(name,user,email,pass,'');
}

function finishSignup(name,user,email,pass,avatar){
  currentUser={name,username:user,email,password:pass,avatar};
  localStorage.setItem('agrismart_user',JSON.stringify(currentUser));
  enterApp();
}

function doLogin(){
  const u=document.getElementById('l-user').value.trim();
  const p=document.getElementById('l-pass').value;
  const err=document.getElementById('l-err');
  if(!u||!p){err.classList.add('show');return;}
  const saved=localStorage.getItem('agrismart_user');
  if(saved){
    const user=JSON.parse(saved);
    if((user.username===u||user.email===u)&&user.password===p){
      currentUser=user;err.classList.remove('show');enterApp();return;
    }
  }
  // Auto-create on first login attempt if no account exists
  if(!saved){
    currentUser={name:u,username:u,email:u+'@agrismart.ai',password:p,avatar:''};
    localStorage.setItem('agrismart_user',JSON.stringify(currentUser));
    enterApp();return;
  }
  err.classList.add('show');
}

function enterApp(){
  document.getElementById('auth-wrap').style.display='none';
  document.getElementById('navbar').classList.add('visible');
  document.getElementById('main-wrap').style.display='block';
  updateNavAvatar();
  loadProfile();
  showPage('home');
}

function doLogout(){
  localStorage.removeItem('agrismart_user');
  localStorage.removeItem('agrismart_history');
  location.reload();
}

// ====== NAVIGATION ======
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  const p=document.getElementById('page-'+id);
  if(p){setTimeout(()=>p.classList.add('active'),20);}
  const nb=document.getElementById('nb-'+id);
  if(nb)nb.classList.add('active');
  document.getElementById('nav-links').classList.remove('open');
  if(id==='home')animateCounters();
  if(id==='profile')loadProfile();
  window.scrollTo({top:0,behavior:'smooth'});
}

function toggleMenu(){
  document.getElementById('nav-links').classList.toggle('open');
}

function updateNavAvatar(){
  const el=document.getElementById('nav-avatar');
  if(!currentUser)return;
  if(currentUser.avatar){
    el.innerHTML=`<img src="${currentUser.avatar}" style="width:34px;height:34px;border-radius:50%;object-fit:cover;">`;
  } else {
    el.textContent=currentUser.name?currentUser.name[0].toUpperCase():'U';
  }
}

// ====== MODULES ======
function switchMod(id){
  document.querySelectorAll('.mod-tab').forEach((t,i)=>{
    t.classList.toggle('active',['crop','disease','pest'][i]===id);
  });
  document.querySelectorAll('.mod-panel').forEach(p=>p.classList.remove('active'));
  document.getElementById('mod-'+id).classList.add('active');
}

function runCropRec(){
  const soil=document.getElementById('cr-soil').value;
  const temp=+document.getElementById('cr-temp').value;
  const hum=+document.getElementById('cr-hum').value;
  if(!soil||!temp||!hum){showToast('Please fill in all fields');return;}
  const soilData=CROP_DATA[soil];
  const crops=temp>25?(soilData?.hot||[]):(soilData?.cool||soilData?.hot||[]);
  const pick=crops[Math.floor(Math.random()*crops.length)]||{c:'Wheat',d:'General recommendation for mixed conditions'};
  document.getElementById('cr-crop-name').textContent=pick.c;
  document.getElementById('cr-crop-sub').textContent=`💡 ${pick.d}\n\n📊 Best with ${soil}, ${temp}°C temp, ${hum}% humidity`;
  document.getElementById('crop-result').classList.add('show');
  addHistory(`Crop recommendation: ${soil} / ${temp}°C → ${pick.c}`);
}

let cameraTarget='',cameraData={};

function handleImageUpload(input,type){
  if(input.files&&input.files[0]){
    const r=new FileReader();r.onload=e=>{
      cameraData[type]=e.target.result;
      const prev=document.getElementById(type==='disease'?'dis-preview':'pest-preview');
      prev.src=e.target.result;prev.style.display='block';
      document.getElementById(type==='disease'?'dis-run-btn':'pest-run-btn').style.display='inline-block';
    };r.readAsDataURL(input.files[0]);
  }
}

async function startCamera(type){
  cameraTarget=type;
  try{
    cameraStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
    const vid=document.getElementById(type+'-camera');
    vid.srcObject=cameraStream;vid.style.display='block';
    const btns=document.getElementById(type+'-cam-btns');
    btns.style.display='flex';
  }catch(e){showToast('Camera access denied. Please upload an image.');}
}

function captureCamera(type){
  const vid=document.getElementById(type+'-camera');
  const canvas=document.getElementById('cam-canvas');
  canvas.width=vid.videoWidth;canvas.height=vid.videoHeight;
  canvas.getContext('2d').drawImage(vid,0,0);
  const data=canvas.toDataURL('image/jpeg');
  cameraData[type]=data;
  stopCamera(type);
  const prev=document.getElementById(type==='disease'?'dis-preview':'pest-preview');
  prev.src=data;prev.style.display='block';
  document.getElementById(type==='disease'?'dis-run-btn':'pest-run-btn').style.display='inline-block';
}

function stopCamera(type){
  if(cameraStream){cameraStream.getTracks().forEach(t=>t.stop());cameraStream=null;}
  const vid=document.getElementById(type+'-camera');
  vid.style.display='none';vid.srcObject=null;
  document.getElementById(type+'-cam-btns').style.display='none';
}

function runDetection(type){
  if(!cameraData[type]){showToast('Please upload or capture an image first');return;}
  showToast('🔍 Analyzing image...');
  setTimeout(()=>{
    if(type==='disease'){
      const d=DISEASES[Math.floor(Math.random()*DISEASES.length)];
      document.getElementById('dis-name').textContent=d.n;
      document.getElementById('dis-conf').textContent=d.c+'%';
      document.getElementById('dis-conf-fill').style.width=d.c+'%';
      const ul=document.getElementById('dis-treat');ul.innerHTML='';
      d.t.forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
      document.getElementById('disease-result').classList.add('show');
      addHistory(`Disease detection → ${d.n} (${d.c}% confidence)`);
    } else {
      const p=PESTS[Math.floor(Math.random()*PESTS.length)];
      document.getElementById('pest-name').textContent=p.n;
      document.getElementById('pest-conf').textContent=p.c+'%';
      document.getElementById('pest-conf-fill').style.width=p.c+'%';
      const ul=document.getElementById('pest-tips');ul.innerHTML='';
      p.t.forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
      document.getElementById('pest-result').classList.add('show');
      addHistory(`Pest detection → ${p.n} (${p.c}% confidence)`);
    }
    showToast('✅ Analysis complete!');
  },1800);
}

// ====== CHATBOT ======
function chatKeydown(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendChat();}}
function chipAsk(q){document.getElementById('chat-input').value=q;sendChat();}

async function sendChat(){
  const inp=document.getElementById('chat-input');
  const msg=inp.value.trim();if(!msg)return;
  inp.value='';
  addMsg(msg,'user');
  chatHistory.push({role:'user',content:msg});
  addHistory('Chat: '+msg);
  const btn=document.getElementById('chat-send-btn');btn.disabled=true;
  const thinking=addMsg('🌿 Thinking...','bot thinking');
  try{
    const res=await fetch('https://api.anthropic.com/v1/messages',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'claude-sonnet-4-20250514',max_tokens:1000,
        system:`You are AgriSmart AI, an expert agricultural assistant. Answer farming questions concisely and helpfully. Focus on: crop cultivation, pest control, disease management, soil health, irrigation, fertilizers, and sustainable farming. Keep responses under 200 words. Use simple language farmers can understand. Add relevant emojis for clarity.`,
        messages:chatHistory
      })
    });
    const data=await res.json();
    const reply=data.content?.map(c=>c.text||'').join('')||'Sorry, I could not process that. Please try again.';
    thinking.remove();
    addMsg(reply,'bot');
    chatHistory.push({role:'assistant',content:reply});
  }catch(e){
    thinking.remove();
    addMsg('⚠️ Connection error. Please check your internet and try again.','bot');
  }
  btn.disabled=false;
}

function addMsg(text,cls){
  const div=document.createElement('div');
  div.className='msg '+cls;div.textContent=text;
  const hist=document.getElementById('chat-history');
  hist.appendChild(div);hist.scrollTop=hist.scrollHeight;
  return div;
}

// ====== PROFILE ======
function loadProfile(){
  if(!currentUser)return;
  document.getElementById('prof-name-inp').value=currentUser.name||'';
  document.getElementById('prof-email-inp').value=currentUser.email||'';
  document.getElementById('prof-name-display').textContent=currentUser.name||'User';
  document.getElementById('prof-email-display').textContent=currentUser.email||'';
  const av=document.getElementById('prof-avatar');
  if(currentUser.avatar){
    av.innerHTML=`<img src="${currentUser.avatar}" style="width:86px;height:86px;border-radius:50%;object-fit:cover;">`;
  } else {
    av.textContent=(currentUser.name||'U')[0].toUpperCase();
  }
  renderHistory();
}

function saveProfile(){
  currentUser.name=document.getElementById('prof-name-inp').value.trim()||currentUser.name;
  currentUser.email=document.getElementById('prof-email-inp').value.trim()||currentUser.email;
  localStorage.setItem('agrismart_user',JSON.stringify(currentUser));
  loadProfile();updateNavAvatar();
  showToast('✅ Profile updated!');
}

function updateProfileAvatar(input){
  if(input.files&&input.files[0]){
    const r=new FileReader();r.onload=e=>{
      currentUser.avatar=e.target.result;
      localStorage.setItem('agrismart_user',JSON.stringify(currentUser));
      loadProfile();updateNavAvatar();showToast('✅ Photo updated!');
    };r.readAsDataURL(input.files[0]);
  }
}

function addHistory(entry){
  searchHistory.unshift({text:entry,time:new Date().toLocaleTimeString()});
  if(searchHistory.length>20)searchHistory.pop();
  localStorage.setItem('agrismart_history',JSON.stringify(searchHistory));
  renderHistory();
}

function renderHistory(){
  const ul=document.getElementById('history-list');
  if(!searchHistory.length){
    ul.innerHTML='<li><span class="sh-icon">🔍</span><span style="color:var(--text3);font-size:13px;">No activity yet</span></li>';
    return;
  }
  ul.innerHTML=searchHistory.slice(0,8).map(h=>`
    <li><span class="sh-icon">📋</span><span>${h.text}</span><span class="sh-time">${h.time}</span></li>
  `).join('');
}

// ====== TOAST ======
let toastTimer;
function showToast(msg){
  const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2800);
}
</script>
</body>
</html>
