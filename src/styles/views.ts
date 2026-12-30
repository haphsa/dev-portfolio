export const viewCss = `
.expanded{position:fixed;inset:8px;z-index:20;background:var(--panel);border:1px solid var(--line-hi);border-radius:4px;display:flex;flex-direction:column;overflow:hidden;outline:none}
.ex-bar{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:12px 18px;border-bottom:1px solid var(--line);font-size:13px}
.ex-bar nav{display:flex;gap:28px;overflow-x:auto;scrollbar-width:none;min-width:0}
.ex-bar .pill,.ex-bar .round{min-height:40px}
.ex-bar .round{width:40px;height:40px;font-size:20px}
.ex-body{flex:1;overflow-y:auto;padding:clamp(22px,5vw,76px)}
.ex-content{max-width:1320px;margin:0 auto;animation:rise .6s .18s var(--ease) both}
@keyframes rise{from{opacity:0;transform:translateY(22px)}}
.ex-foot{display:flex;gap:10px;align-items:center;max-width:1320px;margin:64px auto 0;font-size:12px;color:var(--muted);border-top:1px solid var(--line);padding-top:18px}
.display{font-family:var(--display);font-weight:500;font-size:clamp(40px,6.4vw,96px);line-height:.92;letter-spacing:-.04em;color:var(--text)}
.display.huge{font-size:clamp(52px,10.5vw,164px);line-height:.86}
.lede{font-size:clamp(15px,1.35vw,19px);line-height:1.65;color:var(--silver);max-width:60ch;margin-top:22px}
.kicker{font-size:13px;color:var(--violet-hi);margin-bottom:14px}
.note{font-size:12.5px;color:var(--muted);line-height:1.6}
.recognition{margin-top:16px;color:var(--silver);font-size:14px}
.recognition b{color:var(--violet-hi);font-weight:500;margin-right:8px}
.ex-content h3{font-family:var(--display);font-weight:500;font-size:19px;margin-bottom:14px}
.tags{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.tags li{border:1px solid var(--line);padding:6px 12px;font-size:13px;color:var(--silver)}

.tabs{display:grid;grid-template-columns:repeat(3,1fr) .72fr;border:1px solid var(--line);margin-bottom:clamp(28px,4vw,56px)}
.tabs button{text-align:left;padding:14px 16px;font-family:var(--display);font-size:clamp(17px,2.2vw,30px);color:var(--muted);border-right:1px solid var(--line)}
.tabs button:last-child{border:0}
.tabs small{display:block;font:11px var(--sans);margin-bottom:4px}
.tabs button[aria-selected=true]{color:#fff;background:#111116;box-shadow:inset 0 -2px var(--violet)}
.tabs button.tab-other{font-size:clamp(14px,1.35vw,19px)}
.tabs .tab-other small{margin-bottom:8px}
.case{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line);border:1px solid var(--line);animation:rise .45s var(--ease)}
.case>*{background:var(--panel);padding:clamp(18px,2.6vw,36px);min-width:0}
.case li{line-height:1.6;color:var(--silver);font-size:14.5px}
.case section ul:not(.tags) li{padding:10px 0;border-top:1px solid var(--line)}
.case section p:not(.note){line-height:1.7;color:var(--silver)}
.project-links>p+p{margin-top:12px}
.case-head,.case-visual,.case .full{grid-column:1/-1}
.case-visual{display:grid;grid-template-columns:1.65fr 1fr;gap:16px}
.case-visual .home-screen-art img,.case-visual .time-web-art img{object-position:center top}
.case-visual figure{display:flex;flex-direction:column;gap:8px;min-width:0}
.case-visual figure>.art,.case-visual figure>.viewer{position:relative;height:clamp(260px,44vh,480px);border:1px solid var(--line)}
.case-visual figure.time-web-figure>.art{height:clamp(400px,60vh,680px);border:0}
.case-visual .time-web-art img{object-fit:cover;object-position:top center}
.case-visual.time-visual{grid-template-columns:minmax(0,1fr)}
.time-visual .time-web-figure{width:min(100%,1100px);justify-self:center}
.p-fashion3d .case-visual.fashion3d-visual{grid-template-columns:minmax(0,1fr)}
.fashion3d-visual>figure{width:min(100%,800px);justify-self:center}
.p-krow8 .case-visual.krow8-visual{grid-template-columns:minmax(0,1fr)}
.krow8-visual>figure{width:min(100%,800px);justify-self:center}
.case-visual figure>.krow8-demo-art{height:auto;aspect-ratio:800/376;border:0}
.case-visual .krow8-demo-art img{object-fit:contain;object-position:center}
.case-visual figure.time-web-figure>.time-web-art,.case-visual figure>.krow8-demo-art{border:1px solid var(--line);background:radial-gradient(ellipse at 60% 50%,rgba(124,77,255,.3),transparent 68%)}
.case-visual figcaption{font-size:12px;color:var(--muted)}
.contribution-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px}
.contribution-grid h4{font:500 19px var(--display);margin-bottom:10px}
.viewer{cursor:grab;touch-action:pan-y;overflow:hidden;background:radial-gradient(ellipse at center,rgba(124,77,255,.18),transparent 70%)}
.viewer canvas{display:block;position:absolute;inset:0}
.flow{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:12px}
.flow li{border-top:1px solid var(--violet);padding-top:14px}
.flow b{display:block;font:500 clamp(18px,2vw,28px) var(--display);color:#fff}
.p-krow8 .case-visual{grid-template-columns:1fr 1.65fr}
.p-krow8 .display{text-transform:uppercase;letter-spacing:.06em}
.p-krow8 .flow li{border-top:1px dashed var(--silver)}
.p-fashion3d .case-head{background:linear-gradient(100deg,var(--panel) 60%,#130d28)}

.intro-view{display:grid;grid-template-columns:1.4fr 1fr;align-items:center;gap:30px}
.view-star{width:min(100%,460px);aspect-ratio:1;justify-self:center}
.index{margin-top:40px;max-width:520px}
.index button{display:flex;justify-content:space-between;width:100%;padding:14px 0;border-top:1px solid var(--line);font:400 24px var(--display);color:var(--silver)}
.index button:hover{color:#fff;border-color:var(--violet)}
.about-view{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1fr);gap:clamp(24px,5vw,80px);align-items:start}
.about-view .portrait{position:relative;aspect-ratio:760/940}
.about-view section{margin-top:36px;border-top:1px solid var(--line);padding-top:20px}
.about-nav{display:flex;flex-wrap:wrap;gap:10px}
.edu{display:flex;gap:28px;color:var(--silver);font-size:14px;line-height:1.7}
.view-title{display:flex;justify-content:space-between;align-items:center;gap:20px}
.view-title .globe{position:static;width:min(36vw,380px);height:240px}
.stack{display:grid;grid-template-columns:repeat(6,1fr);gap:1px;background:var(--line);border:1px solid var(--line);margin-top:30px}
.stack section{grid-column:span 2;background:var(--panel);padding:26px}
.stack section:first-child,.stack section:nth-child(2){grid-column:span 3}
.stack section:nth-child(n+3):nth-child(-n+5){grid-column:span 2}
.stack section:last-child{grid-column:1/-1}
.stack li{display:flex;align-items:center;gap:12px;padding:8px 0;color:var(--silver);font-size:15px}
.stack .sparkle{font-size:9px;color:var(--violet-hi)}
.role{display:grid;grid-template-columns:1fr 1.5fr;gap:24px;border-top:1px solid var(--line);padding:34px 0;margin-top:34px}
.role h3{font-size:30px!important;margin-bottom:6px!important}
.role.primary h3{font-size:clamp(40px,5.5vw,78px)!important;letter-spacing:-.04em;line-height:1}
.role h4{font:500 20px var(--display);margin:0 0 14px}
.role li{padding:10px 0;color:var(--silver);line-height:1.6;border-bottom:1px solid var(--line)}
.role-summary{font-size:15px;line-height:1.6;color:var(--silver);margin-bottom:18px}
.role-tech{margin-top:18px}
.role-project-link{margin-top:20px}
.role-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.role-actions .pill{font-size:14px}
.cv-hero{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:1px;background:var(--line);border:1px solid var(--line)}
.cv-hero>*{background:var(--panel);padding:clamp(20px,3.4vw,48px);min-width:0}
.cv-title{font-size:clamp(52px,min(9vw,15vh),140px);line-height:.88}
.cv-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px;font-size:14px}
.cv-actions .pill{min-height:44px;justify-content:center}
.cv-art{display:grid;place-items:center}
.cv-hero>.cv-art{background:radial-gradient(ellipse at center,rgba(124,77,255,.22),transparent 68%),var(--panel)}
.cv-star{width:min(100%,340px);aspect-ratio:1}
.cv-channels{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line);border:1px solid var(--line);border-top:0}
.cv-channels div{background:var(--panel);padding:18px clamp(20px,3.4vw,48px);min-width:0}
.cv-channels dt{color:var(--muted);font-size:13px;margin-bottom:6px}
.cv-channels dd{font:400 clamp(15px,1.6vw,21px) var(--display);overflow-wrap:anywhere}
.cv-channels a{display:inline-block;padding:6px 0}
.cv-channels a:hover{color:#fff;text-decoration:underline;text-decoration-color:var(--violet);text-underline-offset:5px}
.others{animation:rise .45s var(--ease)}
.others>h2{font-size:clamp(28px,3.4vw,48px);color:var(--silver);margin-bottom:clamp(18px,2.4vw,28px)}
.others-grid{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line);border:1px solid var(--line)}
.others article{display:flex;flex-direction:column;align-items:flex-start;background:var(--panel);padding:clamp(18px,2.2vw,30px);min-width:0}
.others .kicker{font-size:12px;margin-bottom:8px}
.others article h3{font-size:clamp(22px,2.2vw,32px);letter-spacing:-.03em;line-height:1.05;margin-bottom:18px}
.others h4{width:100%;border-top:1px solid var(--line);padding-top:14px;font:500 15px var(--display);color:var(--text);margin:0 0 8px}
.others h4+p{font-size:14px;line-height:1.65;color:var(--silver);max-width:60ch;margin-bottom:18px}
.others .tags{margin:auto 0 12px}
.others .tags li{font-size:12px;padding:4px 10px}
.others a.link{display:inline-flex;align-items:center;gap:6px;min-height:40px;font-size:14px}

@media (max-width:820px){
.others-grid{grid-template-columns:minmax(0,1fr)}
.tabs{grid-template-columns:repeat(3,minmax(0,1fr))}
.tabs button{padding:12px 10px}
.tabs button:nth-child(3){border-right:0}
.tabs button.tab-other{grid-column:1/-1;border-top:1px solid var(--line);min-height:44px}
.tabs .tab-other small{display:none}
.expanded{inset:4px}
.ex-bar{flex-wrap:wrap;gap:8px 12px;padding:10px 12px}
.ex-bar nav{order:3;width:100%;gap:20px}
.ex-bar nav .link{padding:9px 0}
.case,.about-view,.intro-view,.role{grid-template-columns:minmax(0,1fr)}
.case>*{grid-column:1/-1}
.case-visual,.p-krow8 .case-visual{grid-template-columns:minmax(0,1fr)}
.time-visual .time-web-figure>.time-web-art,.fashion3d-visual figure>.art{height:auto;aspect-ratio:800/344;border:0}
.case-visual.time-visual figure.time-web-figure>.time-web-art{height:auto;aspect-ratio:1042/463}
.time-visual .time-web-art img,.fashion3d-visual figure>.art img{object-fit:contain;object-position:center}
.contribution-grid{grid-template-columns:minmax(0,1fr)}
.flow{grid-auto-flow:row}
.stack section,.stack section:nth-child(n){grid-column:1/-1}
.view-title .globe{display:none}
.view-star{width:64%}
.cv-hero,.cv-channels{grid-template-columns:minmax(0,1fr)}
.cv-hero>.cv-art{display:none}
}
`;
