(function (global, doc) {
  'use strict';

  var app = doc.getElementById('app');
  if (!app) return;

  var keys = ['rose','heart','fire','note','gift','balloon','coffee','teddy','cake','crown','diamond','ring','rocket','car','trophy','cat','lion','monkey','dog','bunny','owl','fox','dolphin','parrot','horse','dragon','elephant'];
  var peaks = {rose:0,heart:1000,fire:950,note:300,gift:850,balloon:700,coffee:1950,teddy:950,cake:700,crown:1000,diamond:700,ring:50,rocket:300,car:600,trophy:1200,cat:950,lion:1000,monkey:650,dog:550,bunny:1000,owl:900,fox:50,dolphin:400,parrot:350,horse:400,dragon:200,elephant:0};
  var poses = {};
  function posePosition(index) { return { x: (index % 6) * 20 + '%', y: Math.floor(index / 6) * 12.5 + '%' }; }
  keys.forEach(function (key, i) {
    poses[key] = { a: posePosition(i * 2), b: posePosition(i * 2 + 1) };
  });
  global.GIFT_MOTION_DATA = { peaks: peaks, poses: poses, peakAt: 2950, motionMs: 5200 };

  var style = doc.createElement('style');
  style.id = 'ghorfa-pages-style';
  style.textContent = `
    .profile-shortcuts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:-3px 0 14px}
    .profile-shortcuts button,.room-menu-button,.hub-action{border:1px solid #3a4858;border-radius:12px;background:linear-gradient(160deg,#283545,#17212c);color:#eaf1f8;font-weight:700;font-size:12px;padding:10px 9px;box-shadow:0 1px 0 #ffffff16 inset,0 7px 14px -10px #000}
    .profile-shortcuts button:active,.room-menu-button:active,.hub-action:active{transform:translateY(1px)}
    .room-top-actions{display:flex;align-items:center;gap:7px;flex:0 0 auto}
    .room-menu-button{width:42px;height:42px;padding:0;font-size:19px}
    .page-screen{max-width:520px;margin:0 auto;min-height:100dvh;padding:14px 14px 94px;background:transparent}
    .page-head{display:flex;align-items:center;gap:10px;margin:3px 0 16px}
    .page-head .page-back{flex:0 0 auto;width:40px;height:40px;border-radius:13px;border:1px solid #354354;background:#1b2531;color:#f4f6f9;font-size:21px}
    .page-head .page-title{flex:1;min-width:0}
    .page-head h1{font-size:19px;margin:0}
    .page-head p{margin:3px 0 0;color:#97a8ba;font-size:11.5px}
    .page-head .page-mark{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(145deg,#725021,#2c2114);border:1px solid #876331;font-size:19px}
    .page-card{padding:14px;border:1px solid #2c3a49;border-radius:17px;background:linear-gradient(160deg,#1c2735,#111821);box-shadow:0 1px 0 #ffffff12 inset,0 12px 24px -18px #000}
    .service-list{display:grid;gap:9px}
    .service-row{display:flex;align-items:center;gap:11px;width:100%;padding:13px;text-align:right;color:#f1f5f9;border:1px solid #344354;border-radius:15px;background:linear-gradient(160deg,#202d3b,#141c26);box-shadow:0 1px 0 #ffffff12 inset}
    .service-row:active{transform:translateY(1px)}
    .service-icon{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:#27384a;font-size:22px;flex:0 0 auto}
    .service-copy{flex:1;min-width:0}.service-copy b{display:block;font-size:14px}.service-copy small{display:block;margin-top:3px;color:#98a8b9;font-size:11px;line-height:1.45}
    .service-arrow{font-size:18px;color:#aebbc8}
    .hub-actions{display:flex;gap:8px;margin-top:13px}.hub-actions button{flex:1}
    .hub-note,.page-note{font-size:11px;line-height:1.6;color:#a6b4c3;text-align:center;margin:12px 4px 2px}
    .coin-balance{display:flex;align-items:center;gap:10px;padding:15px;border-radius:17px;border:1px solid #725425;background:radial-gradient(120% 150% at 0% 0%,#604617,#23202a 70%);box-shadow:0 1px 0 #fff2 inset,0 10px 24px -16px #000}
    .coin-balance-copy{flex:1;min-width:0}.coin-balance-copy small{display:block;color:#e6c783;font-size:11px}.coin-balance-copy strong{display:block;margin-top:3px;color:#fff0bb;font-size:25px;letter-spacing:.3px}
    .coin-refresh{width:40px;height:40px;border-radius:13px;border:1px solid #8c6d35;background:#3e301b;color:#ffe9a6;font-size:23px}
    .coin-promo{display:flex;align-items:center;gap:10px;margin-top:11px;padding:12px;border-radius:15px;background:linear-gradient(110deg,#14384a,#192b3c 55%,#392d17);border:1px solid #31546a}
    .coin-promo-icon{font-size:24px}.coin-promo b{display:block;font-size:13px}.coin-promo small{display:block;color:#b7c9d9;font-size:10.5px;margin-top:3px}
    .free-coin-note{margin:10px 2px 2px;color:#aab8c7;font-size:11px;line-height:1.5;text-align:center}
    .task-tabs{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:15px 0 9px}
    .task-tab{padding:10px 7px;border:1px solid #344354;border-radius:12px;background:#161e28;color:#aebccc;font-weight:600;font-size:12px}
    .task-tab.active{color:#ffe6a0;border-color:#88692e;background:linear-gradient(150deg,#4a371b,#24212a)}
    .task-list{display:grid;gap:8px}.task-card{padding:11px 12px;border:1px solid #2c3a49;border-radius:14px;background:linear-gradient(160deg,#1b2531,#121920)}
    .task-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.task-top b{font-size:12px}.task-count{font-size:10.5px;color:#9eafc0;white-space:nowrap}
    .task-track{height:7px;margin:9px 0 8px;border-radius:999px;background:#0b1118;overflow:hidden;border:1px solid #ffffff0c}.task-fill{height:100%;border-radius:inherit;background:linear-gradient(90deg,#16a34a,#86efac);transition:width .25s ease}
    .task-reward{display:flex;justify-content:space-between;align-items:center;gap:8px;color:#dfc47d;font-size:11px}.task-claim{padding:7px 10px;border:1px solid #74602e;border-radius:9px;background:#3a2e1b;color:#ffe7a5;font-weight:700;font-size:10.5px}.task-claim:disabled{opacity:.48}
    .coin-section-title{font-size:14px;margin:16px 2px 8px}.package-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}
    .coin-pack{min-width:0;padding:12px 9px;border-radius:15px;border:1px solid #3a3b32;background:linear-gradient(160deg,#202a33,#151b22);text-align:center;box-shadow:0 1px 0 #ffffff12 inset}
    .coin-pile{height:40px;display:flex;align-items:center;justify-content:center;margin-bottom:4px;position:relative}.coin-pile i{font-style:normal;font-size:22px;filter:drop-shadow(0 2px 2px #000);margin-inline:-4px}.coin-pile i:nth-child(2){transform:translateY(-6px) rotate(12deg)}.coin-pile i:nth-child(3){transform:translateY(3px) rotate(-12deg)}
    .coin-pack b{display:block;color:#ffe6a0;font-size:15px}.coin-pack small{display:block;color:#9eb0c1;margin:3px 0 9px;font-size:10px}
    .pack-claim{width:100%;padding:9px 6px;border-radius:10px;border:1px solid #287246;background:linear-gradient(150deg,#1c8c4b,#12613b);color:#effff5;font-weight:700;font-size:11px}.pack-claim:disabled{background:#28313a;border-color:#3a4651;color:#a3aeb9;opacity:.75}
    .frame-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}.frame-card{padding:12px 9px;text-align:center;border:1px solid #334252;border-radius:15px;background:linear-gradient(160deg,#1d2835,#121a22)}
    .frame-preview{width:68px;height:68px;margin:0 auto 8px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#35506d,#172535);color:#fff;font-weight:800;font-size:23px;position:relative;box-shadow:inset 0 1px 0 #ffffff36,0 6px 14px -10px #000}
    .frame-preview::after{content:'';position:absolute;inset:2px;border-radius:50%;border:4px solid var(--frame-color,#d6b35d);box-shadow:0 0 12px var(--frame-glow,#d6b35d88),inset 0 0 0 1px #ffffff80;pointer-events:none}
    .frame-preview.none::after{border-color:#78899b;box-shadow:none;border-style:dashed}
    .frame-card b{display:block;font-size:12px}.frame-card small{display:block;color:#9caebf;font-size:10px;margin:3px 0 9px}
    .frame-select{width:100%;padding:8px;border:1px solid #44624f;border-radius:10px;background:#183527;color:#dbffe8;font-weight:700;font-size:10.5px}.frame-select.active{border-color:#927538;background:#3d321d;color:#ffe6a2}
    .frame-preview.frame-gold,.ava.frame-gold{--frame-color:#f4c969;--frame-glow:#f4c96988}.frame-preview.frame-ocean,.ava.frame-ocean{--frame-color:#38bdf8;--frame-glow:#38bdf888}.frame-preview.frame-violet,.ava.frame-violet{--frame-color:#c084fc;--frame-glow:#c084fc88}.frame-preview.frame-rose,.ava.frame-rose{--frame-color:#fb7185;--frame-glow:#fb718588}.frame-preview.frame-emerald,.ava.frame-emerald{--frame-color:#4ade80;--frame-glow:#4ade8088}
    .ava[class*="frame-"]{position:relative;overflow:visible!important;box-shadow:0 0 0 1px var(--frame-color,#f4c969),0 0 12px var(--frame-glow,#f4c96966)}
    .ava[class*="frame-"]::before{content:'';position:absolute;inset:1px;border-radius:50%;border:2px solid var(--frame-color,#f4c969);box-shadow:inset 0 0 0 1px #ffffff55;pointer-events:none;z-index:2}
    .vip-pill{display:inline-flex;align-items:center;justify-content:center;margin-inline-start:5px;padding:1px 6px;border-radius:999px;border:1px solid #f2cd70;background:linear-gradient(135deg,#795619,#382810);color:#ffe9aa;font-size:9px;font-weight:900;letter-spacing:.4px;vertical-align:1px;box-shadow:0 0 9px #f7d77855}
    .vip-card{padding:20px 14px;text-align:center;border:1px solid #765d2c;border-radius:18px;background:radial-gradient(130% 120% at 50% 0%,#513b16,#171b22 72%);box-shadow:0 0 28px -16px #f5cc66}
    .vip-large{display:inline-grid;place-items:center;min-width:88px;height:58px;padding:0 17px;border:2px solid #ffe5a0;border-radius:16px;background:linear-gradient(145deg,#b28127,#533a12);color:#fff1bd;font-size:24px;font-weight:1000;letter-spacing:2px;text-shadow:0 2px 6px #2a1a00;box-shadow:0 0 20px #f7d77866,inset 0 1px 0 #fff8}
    .vip-card h2{font-size:16px;margin:12px 0 5px}.vip-card p{font-size:11px;color:#c6b98e;line-height:1.6;margin:0 0 14px}
    .vip-toggle{width:100%;padding:11px;border:1px solid #8d6c2d;border-radius:12px;background:linear-gradient(145deg,#71531b,#493514);color:#ffecb1;font-weight:800;font-size:12px}.vip-toggle.active{border-color:#356949;background:linear-gradient(145deg,#1b8b4e,#135d39);color:#e8fff0}
    .room-mini-dock{position:fixed;z-index:310;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(92vw,470px);display:flex;align-items:center;gap:8px;padding:8px;border:1px solid #3d5369;border-radius:15px;background:#101820f2;box-shadow:0 10px 28px #000b;backdrop-filter:blur(10px)}
    .room-mini-title{flex:1;min-width:0;color:#e6edf5;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.room-mini-dock button{padding:8px 10px;border:1px solid #46617b;border-radius:10px;background:#203447;color:#e9f5ff;font-weight:700;font-size:10px}
    #seats .seat.speaking{border-color:#2c3a49!important;box-shadow:0 1px 0 #ffffff14 inset,0 -2px 0 #00000055 inset,0 10px 18px -12px #000000cc,0 2px 5px -2px #00000088!important}
    #seats .seat.speaking::after{content:none!important;display:none!important;animation:none!important}
    #seats .seat.speaking .ava::after{border-radius:50%;}
    #giftShow.gshow.moving .gsrun{position:absolute;inset:0;top:0;left:0;right:0;bottom:0;height:auto;overflow:hidden;perspective:none}
    #giftShow.gshow.moving .gsrunner{left:50%;top:54%;width:min(78vw,56vh,450px);height:min(78vw,56vh,450px);transform-origin:50% 80%;animation:gsForwardCharge var(--dur,5200ms) cubic-bezier(.2,.7,.25,1) forwards}
    #giftShow.gshow.moving .gsanimal{animation:gsBodyImpact var(--dur,5200ms) ease-out forwards;overflow:visible}
    #giftShow.gshow.moving .gsanimal .gift-image{mix-blend-mode:screen;-webkit-mask-image:radial-gradient(ellipse 57% 57% at center,rgba(0,0,0,1) 72%,rgba(0,0,0,0) 100%);mask-image:radial-gradient(ellipse 57% 57% at center,rgba(0,0,0,1) 72%,rgba(0,0,0,0) 100%)}
    #giftShow.gshow.moving .gsaction{position:absolute;inset:0;display:block;background-image:url('./gift-motion-atlas.webp');background-repeat:no-repeat;background-size:600% 900%;background-position:var(--pose-x,0%) var(--pose-y,0%);opacity:0;mix-blend-mode:screen;-webkit-mask-image:radial-gradient(ellipse 57% 57% at center,rgba(0,0,0,1) 72%,rgba(0,0,0,0) 100%);mask-image:radial-gradient(ellipse 57% 57% at center,rgba(0,0,0,1) 72%,rgba(0,0,0,0) 100%);pointer-events:none}
    #giftShow.gshow.moving .gsaction-a{animation:gsPoseAttack var(--dur,5200ms) ease-out forwards}
    #giftShow.gshow.moving .gsaction-b{animation:gsPoseRecover var(--dur,5200ms) ease-out forwards}
    @keyframes gsPoseAttack{0%,33%{opacity:0;transform:scale(.78)}42%{opacity:.35;transform:scale(.94)}48%,64%{opacity:1;transform:scale(1)}70%,100%{opacity:0;transform:scale(1)}}
    @keyframes gsPoseRecover{0%,63%{opacity:0;transform:scale(.95)}72%{opacity:.65;transform:scale(1.02)}78%,100%{opacity:1;transform:scale(1)}}
    #giftShow.gshow.moving .gsanimal.gift-rose{animation-name:gsRoseSway}
    #giftShow.gshow.moving .gsanimal.gift-heart{animation-name:gsHeartHit}
    #giftShow.gshow.moving .gsanimal.gift-fire{animation-name:gsFireFlare}
    #giftShow.gshow.moving .gsanimal.gift-note{animation-name:gsNoteSpin}
    #giftShow.gshow.moving .gsanimal.gift-gift{animation-name:gsGiftPop}
    #giftShow.gshow.moving .gsanimal.gift-balloon{animation-name:gsBalloonBob}
    #giftShow.gshow.moving .gsanimal.gift-coffee{animation-name:gsCoffeeTilt}
    #giftShow.gshow.moving .gsanimal.gift-teddy,#giftShow.gshow.moving .gsanimal.gift-cake,#giftShow.gshow.moving .gsanimal.gift-trophy,#giftShow.gshow.moving .gsanimal.gift-bunny{animation-name:gsSmallHop}
    #giftShow.gshow.moving .gsanimal.gift-crown{animation-name:gsCrownTurn}
    #giftShow.gshow.moving .gsanimal.gift-diamond,#giftShow.gshow.moving .gsanimal.gift-ring{animation-name:gsGemTurn}
    #giftShow.gshow.moving .gsanimal.gift-cat,#giftShow.gshow.moving .gsanimal.gift-lion,#giftShow.gshow.moving .gsanimal.gift-monkey,#giftShow.gshow.moving .gsanimal.gift-dog,#giftShow.gshow.moving .gsanimal.gift-fox{animation-name:gsPounceHit}
    #giftShow.gshow.moving .gsanimal.gift-owl,#giftShow.gshow.moving .gsanimal.gift-parrot,#giftShow.gshow.moving .gsanimal.gift-dragon{animation-name:gsWingHit}
    #giftShow.gshow.moving .gsanimal.gift-horse{animation-name:gsGallopHit}
    #giftShow.gshow.moving .gsanimal.gift-dolphin{animation-name:gsDolphinHit}
    #giftShow.gshow.moving .gsanimal.gift-elephant{animation-name:gsStompHit}
    #giftShow.gshow.moving .gsanimal.gift-car{animation-name:gsCarHit}
    @keyframes gsRoseSway{0%,35%{transform:rotate(0)}48%{transform:rotate(-5deg) scale(1.04)}58%{transform:rotate(4deg) scale(1.08)}72%,100%{transform:rotate(0) scale(1)}}
    @keyframes gsHeartHit{0%,40%{transform:scale(.95)}54%{transform:scale(1.08)}58%{transform:scale(1.16)}66%,100%{transform:scale(1)}}
    @keyframes gsFireFlare{0%,43%{transform:scale(.9,.94)}56%{transform:scale(1.14,1.18)}62%{transform:scale(1.05,1.08)}72%,100%{transform:scale(1)}}
    @keyframes gsNoteSpin{0%,42%{transform:rotate(0)}54%{transform:rotate(-14deg) scale(1.04)}60%{transform:rotate(12deg) scale(1.08)}72%,100%{transform:rotate(0) scale(1)}}
    @keyframes gsGiftPop{0%,42%{transform:rotate(0) scale(.96)}53%{transform:rotate(-6deg) scale(1.08)}60%{transform:rotate(4deg) scale(1.1)}73%,100%{transform:rotate(0) scale(1)}}
    @keyframes gsBalloonBob{0%,43%{transform:translateY(5px) rotate(-2deg)}55%{transform:translateY(-8px) rotate(5deg) scale(1.05)}63%{transform:translateY(3px) rotate(-4deg)}76%,100%{transform:translateY(0) rotate(0)}}
    @keyframes gsCoffeeTilt{0%,44%{transform:rotate(0)}56%{transform:rotate(-8deg) translateY(-4px)}63%{transform:rotate(5deg)}76%,100%{transform:rotate(0)}}
    @keyframes gsSmallHop{0%,43%{transform:translateY(4px) scaleY(.98)}56%{transform:translateY(-9px) scaleY(1.04)}63%{transform:translateY(2px) scaleY(.98)}76%,100%{transform:translateY(0) scaleY(1)}}
    @keyframes gsCrownTurn{0%,43%{transform:rotate(0)}56%{transform:rotate(-9deg) translateY(-4px)}63%{transform:rotate(5deg)}76%,100%{transform:rotate(0)}}
    @keyframes gsGemTurn{0%,43%{transform:rotateY(0)}56%{transform:rotateY(20deg) scale(1.06)}64%{transform:rotateY(-12deg)}76%,100%{transform:rotateY(0)}}
    @keyframes gsPounceHit{0%,45%{transform:translateY(4px) scale(1)}56%{transform:translateY(-9px) scale(1.05)}62%{transform:translateY(2px) scale(.98)}76%,100%{transform:translateY(0) scale(1)}}
    @keyframes gsWingHit{0%,45%{transform:translateY(-3px) scale(1)}56%{transform:translateY(5px) scale(1.04)}63%{transform:translateY(-3px)}76%,100%{transform:translateY(0)}}
    @keyframes gsGallopHit{0%,45%{transform:translateY(4px) scale(1)}56%{transform:translateY(-8px) scale(1.04)}62%{transform:translateY(3px) scale(.99)}76%,100%{transform:translateY(0) scale(1)}}
    @keyframes gsDolphinHit{0%,44%{transform:rotate(0) translateY(4px)}56%{transform:rotate(-6deg) translateY(-8px)}64%{transform:rotate(4deg) translateY(2px)}76%,100%{transform:rotate(0) translateY(0)}}
    @keyframes gsStompHit{0%,46%{transform:translateY(0)}56%{transform:translateY(-5px) scale(1.04)}63%{transform:translateY(4px) scale(.98)}76%,100%{transform:translateY(0) scale(1)}}
    @keyframes gsCarHit{0%,45%{transform:translateX(0)}53%{transform:translateX(-3px)}56%{transform:translateX(4px) scale(1.02)}62%{transform:translateX(-2px)}74%,100%{transform:translateX(0)}}
    @keyframes gsForwardCharge{0%{transform:translate3d(-50%,34vh,0) scale(.18);opacity:.1}10%{transform:translate3d(-50%,27vh,0) scale(.23);opacity:1}34%{transform:translate3d(-50%,17vh,0) scale(.34)}51%{transform:translate3d(-50%,8vh,0) scale(.52)}57%{transform:translate3d(-50%,4vh,0) scale(.8)}65%,100%{transform:translate3d(-50%,4vh,0) scale(.82);opacity:1}}
    @keyframes gsBodyImpact{0%,51%{transform:translateY(0) scale(1)}56%{transform:translateY(-5px) scale(1.025)}60%{transform:translateY(1px) scale(.985)}66%,100%{transform:translateY(0) scale(1)}}
    @keyframes gsPoseReveal{0%,48%{opacity:0;transform:scale(.78)}56%{opacity:.55;transform:scale(1.06)}60%,100%{opacity:1;transform:scale(1)}}
    #giftShow.gshow.moving .gsrunner.gift-parrot,#giftShow.gshow.moving .gsrunner.gift-owl{animation-name:gsBirdDive}
    @keyframes gsBirdDive{0%{transform:translate3d(-50%,-44vh,0) scale(.17);opacity:.1}13%{transform:translate3d(-50%,-30vh,0) scale(.23);opacity:1}38%{transform:translate3d(-50%,-16vh,0) scale(.36)}51%{transform:translate3d(-50%,-7vh,0) scale(.54)}57%{transform:translate3d(-50%,4vh,0) scale(.8)}65%,100%{transform:translate3d(-50%,4vh,0) scale(.82)}}
    #giftShow.gshow.moving .gsrunner.gift-rocket{animation-name:gsRocketLaunch}
    @keyframes gsRocketLaunch{0%{transform:translate3d(-50%,38vh,0) scale(.17)}18%{transform:translate3d(-50%,27vh,0) scale(.25)}43%{transform:translate3d(-50%,15vh,0) scale(.4)}55%{transform:translate3d(-50%,3vh,0) scale(.7) rotate(-2deg)}60%,100%{transform:translate3d(-50%,0,0) scale(.82) rotate(0)}}
    #giftShow.gshow.moving .gsrunner.gift-dolphin{animation-name:gsDolphinLeap}
    @keyframes gsDolphinLeap{0%{transform:translate3d(-50%,38vh,0) scale(.18)}35%{transform:translate3d(-50%,18vh,0) scale(.35) rotate(-7deg)}53%{transform:translate3d(-50%,7vh,0) scale(.58) rotate(3deg)}57%{transform:translate3d(-50%,3vh,0) scale(.8) rotate(0)}65%,100%{transform:translate3d(-50%,3vh,0) scale(.82)}}
    #giftShow.gshow.moving .gsrunner.gift-car{animation-name:gsCarCharge}
    @keyframes gsCarCharge{0%{transform:translate3d(-50%,34vh,0) scale(.18)}40%{transform:translate3d(-50%,15vh,0) scale(.4)}54%{transform:translate3d(calc(-50% - 5px),5vh,0) scale(.68)}58%{transform:translate3d(calc(-50% + 5px),4vh,0) scale(.82)}64%,100%{transform:translate3d(-50%,4vh,0) scale(.82)}}
    #giftShow.gshow.moving .gsrunner.gift-balloon{animation-name:gsBalloonFloat}
    @keyframes gsBalloonFloat{0%{transform:translate3d(-50%,34vh,0) scale(.18)}25%{transform:translate3d(-50%,22vh,0) scale(.3)}44%{transform:translate3d(-50%,12vh,0) scale(.45)}53%{transform:translate3d(-50%,7vh,0) scale(.6)}57%{transform:translate3d(-50%,4vh,0) scale(.8)}65%,100%{transform:translate3d(-50%,4vh,0) scale(.82)}}
    .service-row[data-page="lucky777Page"] .service-icon{background:linear-gradient(145deg,#9b661b,#38230b);color:#ffe49a}
    .profile-shortcuts button{min-height:42px}
    .tool-store-page .page-head{margin:-14px -14px 12px;padding:12px 14px;background:linear-gradient(135deg,#25a85b,#137540);color:#fff;border-radius:0 0 18px 18px;box-shadow:0 6px 16px #0003}
    .tool-store-page .page-head p{color:#d2f7df}.tool-store-page .page-head .page-back{background:#ffffff20;border-color:#ffffff55;color:#fff}.tool-store-page .page-head .page-title{text-align:center}.tool-store-page .page-head .page-mark{background:#ffffff20;border-color:#ffffff55}
    .frame-profile{display:flex;align-items:center;gap:12px;margin:2px 0 12px;padding:10px 12px;border-radius:15px;background:linear-gradient(150deg,#202d39,#121920);border:1px solid #334354}
    .frame-profile-ava{width:72px;height:72px;position:relative;display:grid;place-items:center;flex:0 0 auto}.frame-profile-ava .ava{width:44px;height:44px}.frame-profile-ava .ava.frame-royal::before{inset:-11px}
    .frame-profile b{display:block;font-size:13px}.frame-tier{display:inline-block;margin-top:5px;padding:3px 8px;border-radius:99px;background:#433210;color:#ffe4a1;border:1px solid #90713a;font-size:10px}
    .store-tabs{display:flex;gap:4px;overflow-x:auto;margin:2px -2px 11px;padding:0 2px;border-bottom:1px solid #ffffff22;scrollbar-width:none}.store-tabs::-webkit-scrollbar{display:none}
    .store-tab{flex:1 0 auto;min-width:58px;padding:9px 7px 8px;background:transparent;color:#a8b7c5;border:0;border-bottom:2px solid transparent;font-family:inherit;font-size:11px;font-weight:700;white-space:nowrap}
    .store-tab.active{color:#dcffe7;border-bottom-color:#33db79}
    .frame-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.frame-card{padding:8px 5px 9px;min-width:0;color:#f2f6f8}.frame-preview{width:100%;height:auto;aspect-ratio:1/1;margin:0 auto 6px;background:radial-gradient(circle,#0e141a 0 33%,#24313d 35% 54%,transparent 55%);border:0;box-shadow:none;overflow:visible}.frame-preview::after{inset:8%;border-width:3px}.frame-preview.none{border:1px dashed #566477;border-radius:50%;background:transparent}.frame-preview.none::after{display:none}.frame-preview.frame-royal::after{display:none}.frame-preview .frame-art{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:2;pointer-events:none}
    .frame-card b{font-size:10px;line-height:1.35;min-height:28px}.frame-card small{color:#f5d679;font-size:9.5px;margin:3px 0 0}.frame-price{display:block;color:#f4d780;font-size:10px;font-weight:800;margin-top:4px}.frame-owned{display:block;color:#96e4ad;font-size:9px;margin-top:3px}
    .frame-footer{position:sticky;bottom:calc(7px + env(safe-area-inset-bottom));z-index:12;display:flex;align-items:center;gap:8px;margin:12px -4px 0;padding:9px 10px;border:1px solid #435c46;border-radius:13px;background:#101b15f2;box-shadow:0 8px 20px #0008;backdrop-filter:blur(10px)}.frame-footer span{flex:1;min-width:0;color:#d9e8dc;font-size:10.5px;line-height:1.4}.frame-footer button{padding:8px 13px;border:1px solid #68bc7d;border-radius:10px;background:#1d7b3e;color:#fff;font-size:11px;font-weight:800}
    .frame-details-panel{position:fixed;inset:auto 50% calc(12px + env(safe-area-inset-bottom));transform:translateX(50%);z-index:420;width:min(92vw,470px);padding:16px;border:1px solid #657b69;border-radius:17px;background:#111c18;box-shadow:0 16px 44px #000c}.frame-details-panel h3{margin:0 0 7px;font-size:15px}.frame-details-panel p{font-size:11px;color:#bac8bc;line-height:1.55}.frame-detail-actions{display:flex;gap:8px;margin-top:12px}.frame-detail-actions button{flex:1;padding:10px;border-radius:10px;border:1px solid #438f59;background:#216c38;color:#fff;font-weight:800;font-size:11px}.frame-detail-actions button.secondary{border-color:#495a4c;background:#1c2820;color:#dfe9e1}.store-placeholder{min-height:170px;display:grid;place-items:center;text-align:center;color:#adbdaf;font-size:12px;line-height:1.65}
    .ava.frame-royal{position:relative;overflow:visible!important;box-shadow:none!important;z-index:1}.ava.frame-royal::before{content:'';position:absolute;inset:-15px;z-index:4;background:url('./frame-royal.png') center/contain no-repeat;pointer-events:none}.ava.frame-royal::after{content:'';position:absolute;inset:-14px;z-index:5;border-radius:50%;background:conic-gradient(from 15deg,transparent 0 63%,#fff0 68%,#fff8 72%,#fff3af 75%,#fff0 80%,transparent 100%);mask:radial-gradient(circle,transparent 62%,#000 66% 74%,transparent 79%);opacity:0;pointer-events:none;transform:rotate(0deg)}
    #seats .seat:not(.free) .ava.frame-royal::after{opacity:.95;animation:frameRingSweep 2.8s linear infinite}
    @keyframes frameRingSweep{to{transform:rotate(360deg)}}
    .ava.frame-royal img{position:relative;z-index:1}
    .slot-shell{--gold:#f6d36a;--green:#30df70;max-width:520px;margin:0 auto;padding:10px;border:3px solid #b98923;border-radius:22px;background:radial-gradient(140% 110% at 50% 0%,#153927 0,#081811 50%,#06110d 100%);box-shadow:0 0 0 2px #381e05,0 0 28px #d4a33155,inset 0 0 0 2px #f9e39a55;color:#f8f2d7;overflow:hidden}
    .slot-topbar{display:flex;align-items:center;justify-content:space-between;gap:6px;direction:ltr}.slot-balance-pill{padding:7px 11px;border:1px solid #77ca82;border-radius:999px;background:#102b1b;color:#ffe990;font-size:13px;font-weight:900;box-shadow:inset 0 1px #fff3}.slot-controls-top{display:flex;gap:5px}.slot-icon{width:32px;height:32px;border-radius:50%;border:1px solid #c59b3f;background:radial-gradient(circle at 30% 20%,#4f7748,#163221);color:#ffe7a0;font-size:16px;font-weight:900}.slot-titlebar{text-align:center;margin:4px 0 8px}.slot-titlebar h2{font-family:Georgia,serif;margin:2px 0;color:#ffe57d;font-size:28px;letter-spacing:1px;text-shadow:0 2px #58380d,0 0 16px #f2bd3a77}.slot-titlebar h2 strong{color:#fff09c}.slot-local-label{font-size:9px;color:#8fb298;letter-spacing:1px;text-transform:uppercase}
    .slot-jackpot{display:flex;align-items:center;gap:8px;padding:8px;border:1px solid #d5aa4e;border-radius:13px;background:linear-gradient(100deg,#633f12,#173b22 48%,#603d11);box-shadow:inset 0 1px #fff3}.slot-trophy{font-size:27px;filter:drop-shadow(0 2px 2px #000)}.slot-jackpot>div:nth-child(2){flex:1;text-align:center}.slot-jackpot small{display:block;color:#f5d783;font-size:9px}.slot-jackpot b{color:#fff3a4;font-size:19px}.slot-jackpot span{font-size:13px}.slot-players{min-width:70px;text-align:center;border-inline-start:1px solid #ffffff35;padding-inline-start:7px}.slot-players b{display:block;color:#baffc9;font-size:14px}.slot-players small{font-size:8px;color:#b4d8b9;line-height:1.2}
    .slot-leaderboard{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:7px 0;padding:6px 8px;border-radius:9px;background:#07140d;border:1px solid #34573c;color:#b5d7a7;font-size:9px}.slot-leaderboard b{color:#f2d56f;white-space:nowrap}.slot-leaderboard span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .slot-machine{display:flex;align-items:stretch;gap:4px;padding:7px 4px;border:2px solid #d5a341;border-radius:16px;background:linear-gradient(180deg,#a47b28,#36230c 10%,#07130d 20%,#07130d 80%,#52370e 100%);box-shadow:inset 0 0 0 2px #fff3,0 7px 13px #0008}.slot-paymarks{display:flex;flex-direction:column;justify-content:space-around;width:20px;flex:0 0 20px}.slot-paymarks span{display:grid;place-items:center;width:19px;height:19px;border-radius:50%;background:#8b5e14;border:1px solid #ffdc76;color:#fff1a2;font-size:9px;font-weight:900}.slot-window{position:relative;flex:1;min-width:0;height:174px;overflow:hidden;border:2px solid #f2d06d;border-radius:10px;background:#f4efdc;box-shadow:inset 0 0 18px #0006}.slot-reels{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);z-index:1}.slot-reel{display:flex;flex-direction:column;align-items:stretch;justify-content:center;overflow:hidden;border-inline-start:1px solid #bcae8a}.slot-reel:first-child{border-inline-start:0}.slot-symbol{height:58px;display:grid;place-items:center;color:#172118;font-size:34px;font-weight:1000;text-shadow:0 1px #fff}.slot-symbol.red-seven{color:#df1722;font-family:Arial,sans-serif;font-size:46px;font-style:italic;text-shadow:0 1px #fff,0 3px #6a070a}.slot-symbol.center-symbol{border-block:1px solid #ceb44e;background:linear-gradient(90deg,#fff8d9,#fffaf0 55%,#fff8d9)}.slot-reel.spinning .slot-symbol{animation:slotReelBlur .13s linear infinite alternate}.slot-reel.spinning{filter:blur(.6px)}@keyframes slotReelBlur{from{transform:translateY(-18px);opacity:.55}to{transform:translateY(18px);opacity:1}}
    .slot-paylines{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}.payline{fill:none;stroke:#ffcf30;stroke-width:3;opacity:0;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 4px #ffdf56)}.slot-shell.win-line-0 .p0,.slot-shell.win-line-1 .p1,.slot-shell.win-line-2 .p2,.slot-shell.win-line-3 .p3,.slot-shell.win-line-4 .p4{opacity:.96;animation:paylineBlink .6s ease-in-out infinite alternate}@keyframes paylineBlink{to{opacity:.35}}
    .slot-message{min-height:28px;margin:6px 0;text-align:center;color:#ffe899;font-size:11px;font-weight:700}.slot-message.win{color:#9cffb1}.slot-message.loss{color:#ffd0a1}.slot-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:6px 0}.slot-stats>div{padding:7px 5px;text-align:center;border:1px solid #725628;border-radius:9px;background:#0e2015}.slot-stats small{display:block;color:#b7c89e;font-size:8.5px}.slot-stats b{display:block;margin-top:2px;color:#ffe697;font-size:13px}
    .slot-controls-bottom{display:grid;grid-template-columns:.85fr .85fr .9fr 1.5fr;gap:6px;align-items:stretch}.slot-controls-bottom button{min-height:42px;border-radius:10px;font-size:10px;font-weight:900}.slot-bet-btn{border:1px solid #c9a44c;background:linear-gradient(#425d38,#1c3b25);color:#fff0aa}.slot-auto-btn{border:1px solid #68be74;background:linear-gradient(#218945,#11502c);color:#e5ffe7}.slot-auto-btn.active{background:#8b3219;border-color:#f2a35c}.slot-spin-btn{border:2px solid #ffe6a0;background:linear-gradient(180deg,#ffb235,#e65316);box-shadow:0 3px #792b0a,inset 0 1px #fff8;color:#fff6d2;font-size:16px!important;text-shadow:0 1px #73350d}.slot-controls-bottom button:disabled{opacity:.48}.slot-disclaimer{margin:8px 3px 0;color:#9db69b;text-align:center;font-size:8.5px;line-height:1.4}
    .slot-overlay{position:fixed;inset:0;z-index:500;display:grid;place-items:center;padding:18px;background:#000b}.slot-dialog{position:relative;width:min(92vw,430px);max-height:78vh;overflow:auto;padding:18px;border:1px solid #c79e3e;border-radius:16px;background:linear-gradient(160deg,#1c3525,#09150d);color:#f5f1d6;box-shadow:0 12px 38px #000c}.slot-dialog h3{margin:0 0 10px;color:#ffe28a;font-size:16px}.slot-dialog p,.slot-history-row{font-size:11px;line-height:1.6;color:#c6d3bd}.slot-dialog-close{position:absolute;top:8px;left:8px;width:29px;height:29px;border-radius:50%;border:1px solid #916d2c;background:#39280e;color:#fff1af;font-size:17px}.slot-history-row{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid #ffffff18}
    @media(max-width:360px){.slot-shell{padding:7px}.slot-titlebar h2{font-size:24px}.slot-window{height:150px}.slot-symbol{height:50px;font-size:29px}.slot-symbol.red-seven{font-size:40px}.slot-icon{width:29px;height:29px}.slot-controls-bottom{gap:4px}.slot-controls-bottom button{min-height:38px;font-size:9px}}
    @media(prefers-reduced-motion:reduce){.slot-reel.spinning .slot-symbol{animation-duration:.5s!important}.ava.frame-royal::after{animation-duration:5s!important}}
    @media(max-width:420px){.page-screen{padding-left:12px;padding-right:12px}.room-mini-dock{width:calc(100vw - 20px)}#giftShow.gshow.moving .gsrunner{width:min(78vw,50vh,360px);height:min(78vw,50vh,360px)}}
    @media(prefers-reduced-motion:reduce){#giftShow.gshow.moving .gsrunner,#giftShow.gshow.moving .gsanimal,#giftShow.gshow.moving .gsaction{animation-duration:1ms!important}}
  `;
  doc.head.appendChild(style);

  function makePage(id, title, subtitle, icon, body) {
    var section = doc.createElement('section');
    section.id = id;
    section.className = 'screen page-screen hidden';
    section.setAttribute('aria-labelledby', id + 'Title');
    section.innerHTML = '<header class="page-head"><button class="page-back" type="button" data-back aria-label="رجوع">‹</button><div class="page-title"><h1 id="' + id + 'Title">' + title + '</h1><p>' + subtitle + '</p></div><div class="page-mark" aria-hidden="true">' + icon + '</div></header>' + body;
    app.appendChild(section);
    return section;
  }

  var hub = makePage('serviceHubPage', 'الخدمات', 'الشحن والإطارات وVIP وLucky 777', '✦',
    '<div class="service-list">' +
      '<button class="service-row" type="button" data-page="coinShopPage"><span class="service-icon">🪙</span><span class="service-copy"><b>شحن الكوينز الذهبية</b><small>باقات ومهام مجانية تجمع منها كوينز افتراضية</small></span><span class="service-arrow">‹</span></button>' +
      '<button class="service-row" type="button" data-page="frameShopPage"><span class="service-icon">🛍️</span><span class="service-copy"><b>متجر الأدوات</b><small>إطارات للمايك وتابات المتجر</small></span><span class="service-arrow">‹</span></button>' +
      '<button class="service-row" type="button" data-page="vipPage"><span class="service-icon">👑</span><span class="service-copy"><b>شارة VIP</b><small>شارة شكلية افتراضية على اسمك</small></span><span class="service-arrow">‹</span></button>' +
      '<button class="service-row" type="button" data-page="lucky777Page"><span class="service-icon">🎰</span><span class="service-copy"><b>Lucky 777</b><small>لعبة محلية بكوينز افتراضية فقط، بدون شراء أو سحب</small></span><span class="service-arrow">‹</span></button>' +
    '</div><div class="hub-actions"><button class="hub-action" type="button" data-minimize>تصغير الغرفة</button><button class="hub-action" type="button" data-exit>خروج من الغرفة</button></div><p class="hub-note">الكوينز والإطارات والشارة افتراضية. لا يوجد شراء بفلوس حقيقية أو سحب.</p>');

  var coinPage = makePage('coinShopPage', 'الكوينز الذهبية', 'كوينز افتراضية مجانية للهدايا داخل الغرفة', '🪙',
    '<div class="coin-balance"><div class="coin-balance-copy"><small>رصيد الكوينز الذهبية</small><strong id="coinPageBalance">0</strong></div><button class="coin-refresh" id="coinRefresh" type="button" aria-label="تحديث الرصيد" title="تحديث الرصيد">↻</button></div>' +
    '<div class="coin-promo"><span class="coin-promo-icon">🎁</span><span><b>اجمع كوينز مجانًا</b><small>من الباقات والمهام الأسبوعية والشهرية</small></span></div>' +
    '<p class="free-coin-note">كل الباقات مجانية، مرة واحدة يوميًا لكل باقة. مفيش سعر أو دفع أو تحويل لفلوس.</p>' +
    '<div class="task-tabs" role="tablist"><button class="task-tab active" type="button" data-period="week" aria-selected="true">المهام الأسبوعية</button><button class="task-tab" type="button" data-period="month" aria-selected="false">المهام الشهرية</button></div>' +
    '<div class="task-list" id="taskList"></div><h2 class="coin-section-title">باقات كوينز مجانية</h2><div class="package-grid" id="packageGrid"></div>' +
    '<p class="page-note">الرصيد بيتحفظ على الجهاز ده، ويتجدد رصيد البداية يوميًا.</p>');

  var framePage = makePage('frameShopPage', 'متجر الأدوات', 'إطارات تتحرك على صورة المايك', '🛍️',
    '<div class="frame-profile"><div class="frame-profile-ava" id="frameProfilePreview"></div><div><b id="frameProfileName">صورتك في الغرف</b><span class="frame-tier">شارة المستوى 1</span></div></div>' +
    '<nav class="store-tabs" role="tablist" aria-label="أقسام متجر الأدوات">' +
      '<button class="store-tab active" type="button" data-store-tab="frames" aria-selected="true">الإطارات</button>' +
      '<button class="store-tab" type="button" data-store-tab="ride" aria-selected="false">ركوب</button>' +
      '<button class="store-tab" type="button" data-store-tab="ludo" aria-selected="false">لودو</button>' +
      '<button class="store-tab" type="button" data-store-tab="intimacy" aria-selected="false">حميمية</button>' +
      '<button class="store-tab" type="button" data-store-tab="bubble" aria-selected="false">فقاعة</button>' +
    '</nav><div id="frameGrid" class="frame-grid"></div><div id="storePlaceholder" class="page-card store-placeholder hidden"></div>' +
    '<div class="frame-footer"><span id="frameStatus">اختار إطارًا لعرض التفاصيل</span><button id="frameDetailsBtn" type="button">تفاصيل</button></div>' +
    '<div id="frameDetailsPanel" class="frame-details-panel hidden" role="dialog" aria-label="تفاصيل الإطار"></div>');
  framePage.classList.add('tool-store-page');

  var vipPage = makePage('vipPage', 'VIP', 'شارة شكلية مجانية', '👑',
    '<div class="vip-card"><div class="vip-large">VIP</div><h2>شارة VIP</h2><p>شارة شكلية جنب اسمك في الغرفة. مجانية، ومفيش دفع أو مزايا مدفوعة.</p><button class="vip-toggle" id="vipToggle" type="button">فعّل الشارة مجانًا</button></div>');

  var slotPage = makePage('lucky777Page', 'Lucky 777', 'كوينز افتراضية فقط، بدون شراء أو سحب', '🎰',
    '<div class="slot-shell" id="slotShell">' +
      '<div class="slot-topbar"><div class="slot-balance-pill">🪙 <b id="slotBalance">0</b></div><div class="slot-controls-top">' +
        '<button type="button" class="slot-icon" data-slot-action="history" aria-label="السجل" title="السجل">◷</button>' +
        '<button type="button" class="slot-icon" data-slot-action="sound" aria-label="الصوت" title="الصوت">🔊</button>' +
        '<button type="button" class="slot-icon" data-slot-action="help" aria-label="مساعدة" title="مساعدة">?</button>' +
        '<button type="button" class="slot-icon" data-slot-action="close" aria-label="إغلاق" title="إغلاق">×</button>' +
      '</div></div>' +
      '<header class="slot-titlebar"><h2>Lucky <strong>777</strong></h2><span class="slot-local-label">لعبة محلية</span></header>' +
      '<div class="slot-jackpot"><div class="slot-trophy">🏆</div><div><small>الجائزة الكبرى</small><b id="slotJackpot">25,000</b> <span>🪙</span></div><div class="slot-players"><b id="slotPlayers">1</b><small>على هذا الجهاز الآن</small></div></div>' +
      '<div class="slot-leaderboard"><b>🏆 أفضل النتائج</b><span id="slotLeaders">لسه مفيش فائزين</span></div>' +
      '<div class="slot-machine"><div class="slot-paymarks left"><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span></div>' +
        '<div class="slot-window"><svg class="slot-paylines" viewBox="0 0 300 180" aria-hidden="true"><polyline class="payline p0" points="0,90 150,90 300,90"/><polyline class="payline p1" points="0,30 150,30 300,30"/><polyline class="payline p2" points="0,150 150,150 300,150"/><polyline class="payline p3" points="0,30 150,90 300,150"/><polyline class="payline p4" points="0,150 150,90 300,30"/></svg>' +
          '<div class="slot-reels"><div class="slot-reel" data-reel="0"></div><div class="slot-reel" data-reel="1"></div><div class="slot-reel" data-reel="2"></div></div></div>' +
        '<div class="slot-paymarks right"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div></div>' +
      '<div id="slotMessage" class="slot-message" aria-live="polite">اختار قيمة الرهان واضغط SPIN</div>' +
      '<div class="slot-stats"><div><small>الرهان</small><b id="slotBetReadout">100</b></div><div><small>مكاسب اليوم</small><b id="slotWonReadout">0</b></div><div><small>الصافي</small><b id="slotProfitReadout">0</b></div></div>' +
      '<div class="slot-controls-bottom"><button type="button" class="slot-bet-btn" data-slot-action="bet-down">BET −</button><button type="button" class="slot-bet-btn" data-slot-action="bet-up">BET +</button><button type="button" class="slot-auto-btn" data-slot-action="auto">AUTO</button><button type="button" class="slot-spin-btn" data-slot-action="spin">SPIN</button></div>' +
      '<p class="slot-disclaimer">كوينز مجانية داخل اللعبة فقط. لا شراء، لا قيمة حقيقية، ولا سحب.</p>' +
      '<div id="slotOverlay" class="slot-overlay hidden" role="dialog" aria-modal="true"><div class="slot-dialog"><button type="button" class="slot-dialog-close" data-slot-action="dialog-close" aria-label="إغلاق">×</button><h3 id="slotDialogTitle"></h3><div id="slotDialogBody"></div></div></div>' +
    '</div>');


  var dock = doc.createElement('div');
  dock.id = 'roomMiniDock';
  dock.className = 'room-mini-dock hidden';
  dock.innerHTML = '<span class="room-mini-title">الغرفة مصغّرة، الصوت مستمر</span><button type="button" data-restore-room>رجوع للغرفة</button>';
  doc.body.appendChild(dock);

  var prof = doc.querySelector('.profbar');
  if (prof && !doc.getElementById('profileShortcuts')) {
    var shortcuts = doc.createElement('div');
    shortcuts.id = 'profileShortcuts';
    shortcuts.className = 'profile-shortcuts';
    shortcuts.innerHTML = '<button type="button" data-page="serviceHubPage">🛍️ متجر الأدوات والخدمات</button>';
    prof.insertAdjacentElement('afterend', shortcuts);
  }

  var leave = doc.getElementById('leaveBtn');
  if (leave && leave.parentNode && !doc.getElementById('roomMenuBtn')) {
    var actions = doc.createElement('div');
    actions.className = 'room-top-actions';
    leave.parentNode.insertBefore(actions, leave);
    actions.appendChild(leave);
    var menu = doc.createElement('button');
    menu.id = 'roomMenuBtn';
    menu.className = 'room-menu-button';
    menu.type = 'button';
    menu.setAttribute('aria-label', 'الخدمات');
    menu.setAttribute('title', 'الشحن والإطارات وVIP');
    menu.textContent = '☰';
    actions.insertBefore(menu, leave);
    menu.addEventListener('click', function () { go('serviceHubPage'); });
  }

  var bridge = global.GhorfaBridge || {};
  var currentView = 'home';
  var history = [];
  var activePeriod = 'week';
  var packages = [500,1000,2500,5000,10000,20000];
  var frames = [
    {id:'royal',name:'التاج والورد',description:'تاج ذهبي وماسات وورد',price:3000,art:true},
    {id:'gold',name:'ذهبي',description:'إطار ذهبي لامع',price:1800},
    {id:'ocean',name:'أزرق المحيط',description:'حافة زرقاء',price:1000},
    {id:'violet',name:'بنفسجي',description:'وهج بنفسجي',price:1500},
    {id:'rose',name:'وردي',description:'حافة وردية',price:1200},
    {id:'emerald',name:'زمردي',description:'وهج أخضر',price:1800},
    {id:'silver',name:'فضي',description:'لمعة فضية',price:2000},
    {id:'sunset',name:'غروب',description:'تدرّج دافئ',price:2200},
    {id:'none',name:'بدون إطار',description:'الشكل الأصلي',price:0}
  ];
  var selectedFrameId = 'royal';
  var storeTab = 'frames';
  var slotBet = 100, slotBusy = false, slotAutoRemaining = 0, slotAutoTimer = null, slotSoundOn = true;
  var slotTabId = 'slot-' + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  var slotSymbols = [
    {id:'bell',mark:'🔔',name:'جرس',mult:4},
    {id:'seven',mark:'7',name:'سبعة',mult:12},
    {id:'grapes',mark:'🍇',name:'عنب',mult:7},
    {id:'cherry',mark:'🍒',name:'كرز',mult:5},
    {id:'star',mark:'⭐',name:'نجمة',mult:9}
  ];
  var slotLines = [[1,1,1],[0,0,0],[2,2,2],[0,1,2],[2,1,0]];
  var slotInitialJackpot = 25000;
  var taskDefs = {
    week:[{id:'week-room',counter:'rooms',goal:3,reward:150,label:'ادخل غرفة صوتية 3 مرات'},{id:'week-gift',counter:'gifts',goal:5,reward:250,label:'ابعت 5 هدايا'}],
    month:[{id:'month-room',counter:'rooms',goal:10,reward:500,label:'ادخل غرفة صوتية 10 مرات'},{id:'month-gift',counter:'gifts',goal:20,reward:1200,label:'ابعت 20 هدية'}]
  };
  var econKey = 'ghorfa_coin_progress_v1';

  function safeName(value) { return String(value || '').replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function dateParts() {
    var parts = new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    var out = {}; parts.forEach(function (p) { if (p.type !== 'literal') out[p.type]=p.value; });
    return out;
  }
  function periods() {
    var p=dateParts(), day=p.year+'-'+p.month+'-'+p.day, d=new Date(Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day)));
    d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));
    return {day:day,week:d.toISOString().slice(0,10),month:p.year+'-'+p.month};
  }
  function economy() {
    var now=periods(), data=null;
    try { data=JSON.parse(localStorage.getItem(econKey)||'null'); } catch(e) {}
    if (!data || typeof data!=='object') data={};
    if (data.day!==now.day) data.day=now.day,data.packages=[];
    if (data.week!==now.week) data.week=now.week,data.weekly={rooms:0,gifts:0,claimed:[]};
    if (data.month!==now.month) data.month=now.month,data.monthly={rooms:0,gifts:0,claimed:[]};
    data.weekly=data.weekly||{rooms:0,gifts:0,claimed:[]}; data.monthly=data.monthly||{rooms:0,gifts:0,claimed:[]};
    if(!Array.isArray(data.weekly.claimed))data.weekly.claimed=[];if(!Array.isArray(data.monthly.claimed))data.monthly.claimed=[];
    if(!Array.isArray(data.packages))data.packages=[];
    return data;
  }
  function saveEconomy(data) { localStorage.setItem(econKey,JSON.stringify(data)); }
  function balance() { return bridge.getBalance ? bridge.getBalance() : 0; }
  function updateBalance() { var el=doc.getElementById('coinPageBalance'); if(el)el.textContent=Number(balance()).toLocaleString('en-US'); }
  function addCoins(amount) { if(bridge.addCoins)bridge.addCoins(amount); updateBalance(); renderTasks(); }
  function recordActivity(kind) {
    var d=economy();
    if(kind==='room'||kind==='gift') { d.weekly[kind]=(Number(d.weekly[kind])||0)+1; d.monthly[kind]=(Number(d.monthly[kind])||0)+1; saveEconomy(d); renderTasks(); }
  }
  global.GhorfaEconomy={record:recordActivity};

  function renderTasks() {
    var box=doc.getElementById('taskList'); if(!box)return;
    var d=economy(), row=activePeriod==='week'?d.weekly:d.monthly, defs=taskDefs[activePeriod];
    box.innerHTML=defs.map(function(t){
      var count=Math.max(0,Number(row[t.counter])||0), pct=Math.min(100,Math.round(count/t.goal*100)), claimed=row.claimed.indexOf(t.id)>=0, ready=count>=t.goal&&!claimed;
      var label=claimed?'اتجمعت':(ready?'استلم':'مكمل '+Math.min(count,t.goal)+'/'+t.goal);
      return '<div class="task-card"><div class="task-top"><b>'+t.label+'</b><span class="task-count">'+Math.min(count,t.goal)+' / '+t.goal+'</span></div><div class="task-track" role="progressbar" aria-valuemin="0" aria-valuemax="'+t.goal+'" aria-valuenow="'+Math.min(count,t.goal)+'"><div class="task-fill" style="width:'+pct+'%"></div></div><div class="task-reward"><span>المكافأة: 🪙 '+t.reward+'</span><button class="task-claim" type="button" data-task="'+t.id+'" '+(ready?'':'disabled')+'>'+label+'</button></div></div>';
    }).join('');
  }
  function renderPackages() {
    var box=doc.getElementById('packageGrid'); if(!box)return;
    var d=economy();
    box.innerHTML=packages.map(function(value,i){var claimed=d.packages.indexOf(i)>=0;return '<div class="coin-pack"><div class="coin-pile" aria-hidden="true"><i>🪙</i><i>🪙</i><i>🪙</i></div><b>'+value.toLocaleString('en-US')+' كوينز</b><small>مجاني يوميًا</small><button class="pack-claim" type="button" data-pack="'+i+'" '+(claimed?'disabled':'')+'>'+(claimed?'اتجمعت النهارده':'اجمع مجانًا')+'</button></div>';}).join('');
  }
  function refreshCoinsPage() { updateBalance(); renderTasks(); renderPackages(); }
  function renderVip() {
    var button=doc.getElementById('vipToggle'); if(!button)return;
    var on=localStorage.getItem('ghorfa_vip_badge')==='1';
    button.classList.toggle('active',on); button.textContent=on?'إخفاء الشارة':'فعّل الشارة مجانًا';
  }

  function ownedFrames() {
    var value;
    try { value=JSON.parse(localStorage.getItem('ghorfa_owned_frames')||'null'); } catch(e) { value=null; }
    if(!Array.isArray(value)) value=['none','gold','ocean','violet','rose','emerald'];
    var worn=localStorage.getItem('ghorfa_frame')||'none';
    if(value.indexOf(worn)<0)value.push(worn);
    if(value.indexOf('none')<0)value.push('none');
    localStorage.setItem('ghorfa_owned_frames',JSON.stringify(value));
    return value;
  }
  function frameById(id) { return frames.find(function(f){return f.id===id;})||frames[0]; }
  function renderStoreProfile() {
    var box=doc.getElementById('frameProfilePreview'); if(!box)return;
    var worn=localStorage.getItem('ghorfa_frame')||'none';
    var source=doc.querySelector('#profAva .ava');
    box.innerHTML='';
    if(source){var clone=source.cloneNode(true);clone.classList.remove('frame-gold','frame-ocean','frame-violet','frame-rose','frame-emerald','frame-royal','frame-silver','frame-sunset');if(worn!=='none')clone.classList.add('frame-'+worn);box.appendChild(clone);}
    else {var fallback=doc.createElement('div');fallback.className='ava profile-ava'+(worn!=='none'?' frame-'+worn:'');fallback.textContent=(doc.getElementById('profName')||{}).textContent||'س';box.appendChild(fallback);}
    var name=doc.getElementById('frameProfileName');if(name)name.textContent=(doc.getElementById('profName')||{}).textContent||'صورتك في الغرف';
  }
  function renderStorePlaceholder() {
    var empty=doc.getElementById('storePlaceholder'),grid=doc.getElementById('frameGrid'); if(!empty||!grid)return;
    grid.classList.toggle('hidden',storeTab!=='frames');empty.classList.toggle('hidden',storeTab==='frames');
    if(storeTab!=='frames'){
      var labels={ride:'قسم الركوب',ludo:'قسم لودو',intimacy:'قسم الحميمية',bubble:'فقاعة الدردشة'};
      empty.innerHTML='<div><b>'+labels[storeTab]+'</b><br><span>العناصر في القسم ده هتضاف بعدين.</span></div>';
    }
    doc.querySelectorAll('[data-store-tab]').forEach(function(b){var on=b.getAttribute('data-store-tab')===storeTab;b.classList.toggle('active',on);b.setAttribute('aria-selected',on?'true':'false');});
  }
  function renderFrames() {
    var grid=doc.getElementById('frameGrid'); if(!grid)return;
    var chosen=localStorage.getItem('ghorfa_frame')||'none',owned=ownedFrames();
    grid.innerHTML=frames.map(function(f){
      var active=chosen===f.id,has=owned.indexOf(f.id)>=0;
      var preview=f.art?'<img class="frame-art" src="./frame-royal.png" alt="إطار التاج والورد">':'<span class="frame-orbit '+(f.id==='none'?'empty':'frame-'+f.id)+'"></span>';
      return '<button class="frame-card '+(selectedFrameId===f.id?'selected':'')+'" type="button" data-select-frame="'+f.id+'" aria-pressed="'+(selectedFrameId===f.id)+'"><div class="frame-preview '+(f.art?'frame-royal':(f.id==='none'?'none':'frame-'+f.id))+'">'+preview+'</div><b>'+f.name+'</b><small>'+f.description+'</small><span class="frame-price">'+(f.price===0?'مجاني':'🪙 '+f.price.toLocaleString('en-US'))+'</span>'+(active?'<span class="frame-owned">لابسه</span>':(has?'<span class="frame-owned">مملوك</span>':''))+'</button>';
    }).join('');
    renderStoreProfile();renderStorePlaceholder();renderFrameStatus();
  }
  function renderFrameStatus() {
    var status=doc.getElementById('frameStatus');if(!status)return;
    var f=frameById(selectedFrameId),owned=ownedFrames().indexOf(f.id)>=0,worn=(localStorage.getItem('ghorfa_frame')||'none')===f.id;
    status.textContent=worn?'الإطار ده لابسه':(owned?'الإطار مملوك، اختار تفاصيل عشان تلبسه':'السعر: '+f.price.toLocaleString('en-US')+' كوينز');
  }
  function showFrameDetails() {
    var panel=doc.getElementById('frameDetailsPanel');if(!panel)return;
    var f=frameById(selectedFrameId),owned=ownedFrames().indexOf(f.id)>=0,worn=(localStorage.getItem('ghorfa_frame')||'none')===f.id;
    var action=owned?'<button type="button" data-wear-frame="'+f.id+'" '+(worn?'disabled':'')+'>'+(worn?'لابسه دلوقتي':'البس الإطار')+'</button>':'<button type="button" data-buy-frame="'+f.id+'">اشتري بـ '+f.price.toLocaleString('en-US')+' كوينز</button>';
    panel.innerHTML='<h3>'+f.name+'</h3><p>'+f.description+'<br>الإطار بيظهر على صورة المايك وبيتحرك بلمعة خفيفة لما الشخص يقعد على المايك.</p><div class="frame-detail-actions">'+action+'<button type="button" class="secondary" data-close-frame-details>رجوع</button></div>';
    panel.classList.remove('hidden');
  }
  function buyFrame(id) {
    var f=frameById(id),owned=ownedFrames();if(owned.indexOf(id)>=0)return;
    if(!bridge.spendCoins||!bridge.spendCoins(f.price)){if(bridge.notify)bridge.notify('رصيد الكوينز مش مكفي');return;}
    owned.push(id);localStorage.setItem('ghorfa_owned_frames',JSON.stringify(owned));
    if(bridge.notify)bridge.notify('اشتريت '+f.name+' بالكوينز الافتراضية');
    renderFrames();showFrameDetails();
  }
  function wearFrame(id) {
    if(ownedFrames().indexOf(id)<0)return;
    localStorage.setItem('ghorfa_frame',id);
    if(bridge.syncCosmetics)bridge.syncCosmetics();
    if(bridge.refreshProfile)bridge.refreshProfile();
    renderFrames();showFrameDetails();
  }

  var slotKey='ghorfa_lucky777_v1';
  function slotData() {
    var day=periods().day,d=null;
    try{d=JSON.parse(localStorage.getItem(slotKey)||'null');}catch(e){}
    if(!d||d.day!==day)d={day:day,wins:0,staked:0,spins:0,jackpot:slotInitialJackpot,history:[],leaders:[]};
    if(!Array.isArray(d.history))d.history=[];if(!Array.isArray(d.leaders))d.leaders=[];
    if(!Number.isFinite(Number(d.jackpot)))d.jackpot=slotInitialJackpot;
    return d;
  }
  function saveSlot(d){try{localStorage.setItem(slotKey,JSON.stringify(d));}catch(e){}}
  function symbolById(id){return slotSymbols.find(function(s){return s.id===id;})||slotSymbols[0];}
  function slotReelHtml(rows){return rows.map(function(id,i){var s=symbolById(id);return '<div class="slot-symbol '+(s.id==='seven'?'red-seven ':'')+(i===1?'center-symbol':'')+'" data-symbol="'+s.id+'">'+s.mark+'</div>';}).join('');}
  function refreshSlot() {
    var bal=doc.getElementById('slotBalance');if(bal)bal.textContent=Number(bridge.getBalance?bridge.getBalance():0).toLocaleString('en-US');
    var d=slotData(),jp=doc.getElementById('slotJackpot');if(jp)jp.textContent=Number(d.jackpot).toLocaleString('en-US');
    var betEl=doc.getElementById('slotBetReadout');if(betEl)betEl.textContent=slotBet.toLocaleString('en-US');
    var won=doc.getElementById('slotWonReadout');if(won)won.textContent=Number(d.wins).toLocaleString('en-US');
    var profit=doc.getElementById('slotProfitReadout');if(profit)profit.textContent=(Number(d.wins)-Number(d.staked)).toLocaleString('en-US');
    var leaders=doc.getElementById('slotLeaders');if(leaders){var top=d.leaders.slice().sort(function(a,b){return b.won-a.won;}).slice(0,3);leaders.textContent=top.length?top.map(function(x,i){return (i+1)+'. '+x.name+' '+Number(x.won).toLocaleString('en-US')+' 🪙';}).join(' · '):'لسه مفيش فائزين';}
    var auto=doc.querySelector('[data-slot-action="auto"]');if(auto){auto.classList.toggle('active',slotAutoRemaining>0);auto.textContent=slotAutoRemaining>0?'إيقاف AUTO':'AUTO';}
    var spin=doc.querySelector('[data-slot-action="spin"]');if(spin)spin.disabled=slotBusy||slotAutoRemaining>0;
    var sound=doc.querySelector('[data-slot-action="sound"]');if(sound){sound.textContent=slotSoundOn?'🔊':'🔇';sound.setAttribute('aria-pressed',slotSoundOn?'true':'false');}
  }
  function slotPlayerName(){var n=localStorage.getItem('ghorfa_name')||'';return n.trim()||'لاعب';}
  function slotPresence() {
    var key='ghorfa_slot_presence_v1',now=Date.now(),items={};
    try{items=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){items={};}
    Object.keys(items).forEach(function(id){if(now-Number(items[id])>9000)delete items[id];});
    if(doc.getElementById('lucky777Page')&&!doc.getElementById('lucky777Page').classList.contains('hidden'))items[slotTabId]=now;else delete items[slotTabId];
    try{localStorage.setItem(key,JSON.stringify(items));}catch(e){}
    var count=doc.getElementById('slotPlayers');if(count)count.textContent=String(Math.max(1,Object.keys(items).length));
  }
  function slotSound(freq,duration){if(!slotSoundOn)return;try{var C=global.AudioContext||global.webkitAudioContext;if(!C)return;var c=slotSound.context||(slotSound.context=new C()),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(.035,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+duration);}catch(e){}}
  function slotOverlay(title,body){var o=doc.getElementById('slotOverlay'),h=doc.getElementById('slotDialogTitle'),b=doc.getElementById('slotDialogBody');if(!o||!h||!b)return;h.textContent=title;b.innerHTML=body;o.classList.remove('hidden');}
  function slotShowHistory(){var d=slotData(),rows=d.history.length?d.history.slice().reverse().map(function(x){return '<div class="slot-history-row"><span>'+safeName(x.when)+' · '+safeName(x.result)+'</span><b>'+(x.win>0?'+':'')+Number(x.win).toLocaleString('en-US')+' 🪙</b></div>';}).join(''):'<p>لسه مفيش لفات. أول رهان يبدأ بعد ما تدوس SPIN.</p>';slotOverlay('سجل اللفات',rows);}
  function slotShowHelp(){slotOverlay('مساعدة Lucky 777','<p>اختار قيمة الرهان من BET − و BET +، وبعدها اضغط SPIN. في 5 خطوط للفوز. تلات رموز متطابقة على أي خط تكسب مكافأة حسب الرمز، وثلاث سبعات على الخط الأوسط تاخد الجائزة الكبرى.</p><p>الكوينز افتراضية ومجانية داخل اللعبة فقط. كل لفة تخصم الرهان من نفس رصيد الكوينز الموجود في الغرفة. مفيش شراء أو سحب أو قيمة نقدية.</p>');}
  function slotGrid(){return [0,1,2].map(function(){return [0,1,2].map(function(){return slotSymbols[Math.floor(Math.random()*slotSymbols.length)].id;});});}
  function slotPay(grid) {
    var wins=[],base=0,sevenJackpot=false;
    slotLines.forEach(function(line,i){var a=grid[0][line[0]],b=grid[1][line[1]],c=grid[2][line[2]];if(a===b&&b===c){var sym=symbolById(a),amount=slotBet*sym.mult;base+=amount;wins.push({line:i,symbol:a,amount:amount});if(a==='seven'&&i===0)sevenJackpot=true;}});
    return {wins:wins,base:base,jackpot:sevenJackpot};
  }
  function setSlotMessage(text,tone){var m=doc.getElementById('slotMessage');if(!m)return;m.textContent=text;m.classList.remove('win','loss');if(tone)m.classList.add(tone);}
  function slotFinish(grid) {
    slotBusy=false;
    var d=slotData(),result=slotPay(grid),jackpot=0;
    d.spins=(Number(d.spins)||0)+1;d.staked=(Number(d.staked)||0)+slotBet;d.jackpot=(Number(d.jackpot)||slotInitialJackpot)+Math.floor(slotBet*.05);
    if(result.jackpot){jackpot=d.jackpot;d.jackpot=slotInitialJackpot;}
    var won=result.base+jackpot;
    if(won>0){if(bridge.addCoins)bridge.addCoins(won);d.wins=(Number(d.wins)||0)+won;var name=slotPlayerName(),rec=d.leaders.find(function(x){return x.name===name;});if(!rec){rec={name:name,won:0};d.leaders.push(rec);}rec.won+=won;}
    var symbols=result.wins.map(function(x){return symbolById(x.symbol).mark;}).join(' ');
    var msg=won?'كسبت '+won.toLocaleString('en-US')+' كوينز! '+(symbols||'')+(jackpot?' · JACKPOT!':''):'مفيش فوز المرة دي — جرّب تاني';
    setSlotMessage(msg,won?'win':'loss');
    d.history.push({when:new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}),result:grid.map(function(col){return col[1];}).map(function(id){return symbolById(id).mark;}).join(' · '),win:won});if(d.history.length>15)d.history.shift();
    saveSlot(d);
    var shell=doc.getElementById('slotShell');if(shell){for(var i=0;i<slotLines.length;i++)shell.classList.remove('win-line-'+i);result.wins.forEach(function(w){shell.classList.add('win-line-'+w.line);});}
    refreshSlot();slotSound(won?880:320,.18);
    if(slotAutoRemaining>0){slotAutoRemaining--;refreshSlot();if(slotAutoRemaining>0)slotAutoTimer=global.setTimeout(function(){slotSpin(true);},900);else setSlotMessage('AUTO خلصت بعد 10 لفات','win');}
  }
  function slotSpin(fromAuto) {
    if(slotBusy)return;
    var spend=bridge.spendCoins;
    if(!spend||!spend(slotBet)){slotAutoRemaining=0;refreshSlot();setSlotMessage('رصيد الكوينز مش مكفي الرهان ده','loss');return;}
    slotBusy=true;slotAutoRemaining=fromAuto?slotAutoRemaining:0;refreshSlot();setSlotMessage('اللفّات بتدور…');slotSound(540,.18);
    var grid=slotGrid(),reels=doc.querySelectorAll('#lucky777Page .slot-reel'),stopped=0;
    var shell=doc.getElementById('slotShell');if(shell){for(var i=0;i<slotLines.length;i++)shell.classList.remove('win-line-'+i);}
    Array.prototype.forEach.call(reels,function(reel,i){reel.classList.add('spinning');global.setTimeout(function(){reel.classList.remove('spinning');reel.innerHTML=slotReelHtml(grid[i]);stopped++;slotSound(420+i*110,.12);if(stopped===3)slotFinish(grid);},700+i*520);});
  }
  function renderSlot() {
    var reels=doc.querySelectorAll('#lucky777Page .slot-reel');if(!reels.length)return;
    if(!slotBusy){var grid=slotGrid();Array.prototype.forEach.call(reels,function(reel,i){reel.innerHTML=slotReelHtml(grid[i]);});}
    var s=localStorage.getItem('ghorfa_slot_sound');slotSoundOn=s!=='0';refreshSlot();slotPresence();
  }
  function pageIds() { return ['home','room','serviceHubPage','coinShopPage','frameShopPage','vipPage','lucky777Page']; }
  function hideViews() { pageIds().forEach(function(id){var e=doc.getElementById(id);if(e)e.classList.add('hidden');}); }
  function updateDock() {
    var show=!!(bridge.hasRoom&&bridge.hasRoom()&&currentView!=='room');
    dock.classList.toggle('hidden',!show);
    if(show){var title=doc.getElementById('roomTitle');dock.querySelector('.room-mini-title').textContent='الغرفة مصغّرة: '+((title&&title.textContent)||'غرفة')+' · الصوت مستمر';}
    var hasRoom=!!(bridge.hasRoom&&bridge.hasRoom());
    hub.querySelectorAll('[data-minimize],[data-exit]').forEach(function(b){b.classList.toggle('hidden',!hasRoom);});
  }
  function go(id,push) {
    if(!doc.getElementById(id))return;
    if(push!==false)history.push(currentView);
    if(currentView==='room'&&id!=='room'&&bridge.minimizeRoom)bridge.minimizeRoom();
    hideViews();
    if(id==='room') { if(bridge.restoreRoom)bridge.restoreRoom(); }
    else { var target=doc.getElementById(id); if(target)target.classList.remove('hidden'); }
    currentView=id; updateDock();
    if(id==='coinShopPage')refreshCoinsPage(); if(id==='frameShopPage'){renderFrames();} if(id==='vipPage')renderVip(); if(id==='lucky777Page'){renderSlot();slotPresence();}
  }
  function back() { var prev=history.pop()||'home'; go(prev,false); }

  doc.addEventListener('click',function(ev){
    var page=ev.target.closest('[data-page]'); if(page){ev.preventDefault();go(page.getAttribute('data-page'));return;}
    if(ev.target.closest('[data-back]')){back();return;}
    if(ev.target.closest('[data-minimize]')){if(bridge.minimizeRoom)bridge.minimizeRoom();go('home',false);history=[];return;}
    if(ev.target.closest('[data-exit]')){if(bridge.leaveRoom)bridge.leaveRoom();return;}
    if(ev.target.closest('[data-restore-room]')){history=[];go('room',false);return;}
  });
  doc.getElementById('coinRefresh').addEventListener('click',refreshCoinsPage);
  doc.querySelectorAll('[data-period]').forEach(function(b){b.addEventListener('click',function(){activePeriod=b.getAttribute('data-period');doc.querySelectorAll('[data-period]').forEach(function(x){var on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-selected',on?'true':'false');});renderTasks();});});
  doc.getElementById('taskList').addEventListener('click',function(ev){var b=ev.target.closest('[data-task]');if(!b||b.disabled)return;var d=economy(),row=activePeriod==='week'?d.weekly:d.monthly,t=taskDefs[activePeriod].find(function(x){return x.id===b.getAttribute('data-task');});if(!t||row[t.counter]<t.goal||row.claimed.indexOf(t.id)>=0)return;row.claimed.push(t.id);saveEconomy(d);addCoins(t.reward);});
  doc.getElementById('packageGrid').addEventListener('click',function(ev){var b=ev.target.closest('[data-pack]');if(!b||b.disabled)return;var id=Number(b.getAttribute('data-pack')),d=economy();if(!Number.isInteger(id)||id<0||id>=packages.length||d.packages.indexOf(id)>=0)return;d.packages.push(id);saveEconomy(d);addCoins(packages[id]);renderPackages();});
  doc.getElementById('frameGrid').addEventListener('click',function(ev){var b=ev.target.closest('[data-select-frame]');if(!b)return;selectedFrameId=b.getAttribute('data-select-frame');renderFrames();});
  doc.querySelectorAll('[data-store-tab]').forEach(function(b){b.addEventListener('click',function(){storeTab=b.getAttribute('data-store-tab');renderStorePlaceholder();});});
  doc.getElementById('frameDetailsBtn').addEventListener('click',showFrameDetails);
  doc.getElementById('frameDetailsPanel').addEventListener('click',function(ev){var buy=ev.target.closest('[data-buy-frame]'),wear=ev.target.closest('[data-wear-frame]');if(buy){buyFrame(buy.getAttribute('data-buy-frame'));return;}if(wear){wearFrame(wear.getAttribute('data-wear-frame'));return;}if(ev.target.closest('[data-close-frame-details]'))doc.getElementById('frameDetailsPanel').classList.add('hidden');});
  doc.getElementById('slotShell').addEventListener('click',function(ev){var b=ev.target.closest('[data-slot-action]');if(!b)return;var action=b.getAttribute('data-slot-action');
    if(action==='spin'){if(slotAutoTimer)global.clearTimeout(slotAutoTimer);slotAutoRemaining=0;slotSpin(false);}
    else if(action==='bet-down'){if(!slotBusy)slotBet=Math.max(50,slotBet-50);refreshSlot();}
    else if(action==='bet-up'){if(!slotBusy)slotBet=Math.min(10000,slotBet+50);refreshSlot();}
    else if(action==='auto'){if(slotBusy)return;if(slotAutoRemaining>0){slotAutoRemaining=0;if(slotAutoTimer)global.clearTimeout(slotAutoTimer);refreshSlot();setSlotMessage('تم إيقاف AUTO');}else{slotAutoRemaining=10;slotSpin(true);}}
    else if(action==='sound'){slotSoundOn=!slotSoundOn;localStorage.setItem('ghorfa_slot_sound',slotSoundOn?'1':'0');refreshSlot();slotSound(650,.1);}
    else if(action==='history')slotShowHistory();else if(action==='help')slotShowHelp();else if(action==='dialog-close')doc.getElementById('slotOverlay').classList.add('hidden');else if(action==='close'){if(slotAutoTimer)global.clearTimeout(slotAutoTimer);slotAutoRemaining=0;back();}
  });
  doc.getElementById('slotOverlay').addEventListener('click',function(ev){if(ev.target===this)this.classList.add('hidden');});
  global.addEventListener('ghorfa:open-slot',function(){go('lucky777Page');});
  global.addEventListener('storage',function(ev){if(ev.key==='ghorfa_slot_presence_v1')slotPresence();});
  global.setInterval(slotPresence,3000);
  global.addEventListener('beforeunload',function(){try{var key='ghorfa_slot_presence_v1',items=JSON.parse(localStorage.getItem(key)||'{}');delete items[slotTabId];localStorage.setItem(key,JSON.stringify(items));}catch(e){}});
  doc.getElementById('vipToggle').addEventListener('click',function(){var on=localStorage.getItem('ghorfa_vip_badge')==='1';localStorage.setItem('ghorfa_vip_badge',on?'0':'1');if(bridge.syncCosmetics)bridge.syncCosmetics();if(bridge.refreshProfile)bridge.refreshProfile();renderVip();});
  doc.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&currentView!=='room')back();});
  global.addEventListener('ghorfa:room-entered',function(){history=[];currentView='room';hideViews();doc.getElementById('room').classList.remove('hidden');updateDock();});
  global.addEventListener('ghorfa:room-left',function(){history=[];currentView='home';hideViews();doc.getElementById('home').classList.remove('hidden');updateDock();});
  global.GhorfaPages={open:function(id){go(id);},back:back};
  refreshCoinsPage();renderFrames();renderVip();updateDock();slotPresence();
})(window, document);
