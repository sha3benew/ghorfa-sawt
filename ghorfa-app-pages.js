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

  var hub = makePage('serviceHubPage', 'الخدمات', 'الشحن والإطارات وVIP في مكان واحد', '✦',
    '<div class="service-list">' +
      '<button class="service-row" type="button" data-page="coinShopPage"><span class="service-icon">🪙</span><span class="service-copy"><b>شحن الكوينز الذهبية</b><small>باقات مجانية ومهام تجمع منها كوينز افتراضية</small></span><span class="service-arrow">‹</span></button>' +
      '<button class="service-row" type="button" data-page="frameShopPage"><span class="service-icon">🖼️</span><span class="service-copy"><b>الإطارات</b><small>اختار إطار مجاني لصورتك في الغرف</small></span><span class="service-arrow">‹</span></button>' +
      '<button class="service-row" type="button" data-page="vipPage"><span class="service-icon">👑</span><span class="service-copy"><b>شارة VIP</b><small>شارة شكلية مجانية تظهر جنب اسمك</small></span><span class="service-arrow">‹</span></button>' +
    '</div><div class="hub-actions"><button class="hub-action" type="button" data-minimize>تصغير الغرفة</button><button class="hub-action" type="button" data-exit>خروج من الغرفة</button></div><p class="hub-note">الكوينز والإطارات والشارة افتراضية ومجانية. مفيش دفع أو شراء بفلوس حقيقية.</p>');

  var coinPage = makePage('coinShopPage', 'الكوينز الذهبية', 'كوينز افتراضية مجانية للهدايا داخل الغرفة', '🪙',
    '<div class="coin-balance"><div class="coin-balance-copy"><small>رصيد الكوينز الذهبية</small><strong id="coinPageBalance">0</strong></div><button class="coin-refresh" id="coinRefresh" type="button" aria-label="تحديث الرصيد" title="تحديث الرصيد">↻</button></div>' +
    '<div class="coin-promo"><span class="coin-promo-icon">🎁</span><span><b>اجمع كوينز مجانًا</b><small>من الباقات والمهام الأسبوعية والشهرية</small></span></div>' +
    '<p class="free-coin-note">كل الباقات مجانية، مرة واحدة يوميًا لكل باقة. مفيش سعر أو دفع أو تحويل لفلوس.</p>' +
    '<div class="task-tabs" role="tablist"><button class="task-tab active" type="button" data-period="week" aria-selected="true">المهام الأسبوعية</button><button class="task-tab" type="button" data-period="month" aria-selected="false">المهام الشهرية</button></div>' +
    '<div class="task-list" id="taskList"></div><h2 class="coin-section-title">باقات كوينز مجانية</h2><div class="package-grid" id="packageGrid"></div>' +
    '<p class="page-note">الرصيد بيتحفظ على الجهاز ده، ويتجدد رصيد البداية يوميًا.</p>');

  var framePage = makePage('frameShopPage', 'الإطارات', 'إطارات مجانية لصورتك في الغرف', '🖼️',
    '<div class="page-card" style="margin-bottom:11px;text-align:center"><b>اختار الإطار اللي تحبه</b><div class="page-note">الإطار بيظهر على صورتك واسمك في الغرف. كل الإطارات مجانية.</div></div><div class="frame-grid" id="frameGrid"></div>');

  var vipPage = makePage('vipPage', 'VIP', 'شارة شكلية مجانية', '👑',
    '<div class="vip-card"><div class="vip-large">VIP</div><h2>شارة VIP</h2><p>شارة شكلية جنب اسمك في الغرفة. مجانية، ومفيش دفع أو مزايا مدفوعة.</p><button class="vip-toggle" id="vipToggle" type="button">فعّل الشارة مجانًا</button></div>');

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
    shortcuts.innerHTML = '<button type="button" data-page="coinShopPage">🪙 الكوينز الذهبية</button><button type="button" data-page="serviceHubPage">🛍️ الخدمات</button>';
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
    {id:'none',name:'بدون إطار',description:'الشكل الأصلي'},
    {id:'gold',name:'ذهبي',description:'حافة ذهبية'},
    {id:'ocean',name:'أزرق',description:'لمعة زرقاء'},
    {id:'violet',name:'بنفسجي',description:'وهج بنفسجي'},
    {id:'rose',name:'وردي',description:'حافة وردية'},
    {id:'emerald',name:'أخضر',description:'وهج أخضر'}
  ];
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
  function renderFrames() {
    var grid=doc.getElementById('frameGrid'); if(!grid)return;
    var chosen=localStorage.getItem('ghorfa_frame')||'none';
    grid.innerHTML=frames.map(function(f){var active=chosen===f.id;return '<div class="frame-card"><div class="frame-preview '+(f.id==='none'?'none':'frame-'+f.id)+'">س</div><b>'+f.name+'</b><small>'+f.description+' · مجاني</small><button class="frame-select '+(active?'active':'')+'" type="button" data-frame="'+f.id+'">'+(active?'مفعّل':'البس الإطار')+'</button></div>';}).join('');
  }
  function renderVip() {
    var button=doc.getElementById('vipToggle'); if(!button)return;
    var on=localStorage.getItem('ghorfa_vip_badge')==='1';
    button.classList.toggle('active',on); button.textContent=on?'إخفاء الشارة':'فعّل الشارة مجانًا';
  }
  function pageIds() { return ['home','room','serviceHubPage','coinShopPage','frameShopPage','vipPage']; }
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
    if(id==='coinShopPage')refreshCoinsPage(); if(id==='frameShopPage')renderFrames(); if(id==='vipPage')renderVip();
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
  doc.getElementById('frameGrid').addEventListener('click',function(ev){var b=ev.target.closest('[data-frame]');if(!b)return;localStorage.setItem('ghorfa_frame',b.getAttribute('data-frame'));if(bridge.syncCosmetics)bridge.syncCosmetics();renderFrames();if(bridge.refreshProfile)bridge.refreshProfile();});
  doc.getElementById('vipToggle').addEventListener('click',function(){var on=localStorage.getItem('ghorfa_vip_badge')==='1';localStorage.setItem('ghorfa_vip_badge',on?'0':'1');if(bridge.syncCosmetics)bridge.syncCosmetics();if(bridge.refreshProfile)bridge.refreshProfile();renderVip();});
  doc.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&currentView!=='room')back();});
  global.addEventListener('ghorfa:room-entered',function(){history=[];currentView='room';hideViews();doc.getElementById('room').classList.remove('hidden');updateDock();});
  global.addEventListener('ghorfa:room-left',function(){history=[];currentView='home';hideViews();doc.getElementById('home').classList.remove('hidden');updateDock();});
  refreshCoinsPage();renderFrames();renderVip();updateDock();
})(window, document);
