export const baseCss = `
:root{--bg:#030304;--panel:#070709;--line:#2b2b31;--line-hi:#6d6d78;--text:#e6e6ea;--silver:#bdbdc4;--muted:#8f8f98;--violet:#8b5cf6;--violet-hi:#a78bfa;
--display:'Inter Tight',system-ui,sans-serif;--sans:'Inter',system-ui,sans-serif;--ease:cubic-bezier(.65,0,.2,1)}
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--text);font-family:var(--sans);-webkit-font-smoothing:antialiased}
body{overflow-x:hidden}
body::after{content:'';position:fixed;inset:0;z-index:60;pointer-events:none;opacity:.09;mix-blend-mode:screen;
background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .6 0 0 0 0 .6 0 0 0 0 .62 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")}
button,a{font:inherit;color:inherit}
button{background:none;border:0;padding:0;cursor:pointer}
a{text-decoration:none}
:focus-visible{outline:1px solid var(--violet-hi);outline-offset:3px}
h1,h2,h3,h4,p,ul,ol,figure,dl,dd{margin:0;padding:0}
li{list-style:none}
.sparkle{width:1em;height:1em;flex:none}
.violet{color:var(--violet-hi)}
.pill{display:inline-flex;align-items:center;gap:.7em;border:1px solid #77777f;border-radius:99px;padding:.6em 1.15em;white-space:nowrap;transition:background .2s,color .2s}
.pill:hover,.pill.solid{background:var(--text);color:#08080a;border-color:var(--text)}
.link{color:var(--silver);white-space:nowrap;padding:.3em 0;transition:color .2s}
.link:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}
.link[aria-current=page]{color:#fff;text-decoration:underline;text-decoration-color:var(--violet);text-underline-offset:6px}
.link.muted{color:var(--muted)}
.round{display:grid;place-items:center;width:2.1em;height:2.1em;border:1px solid #66666f;border-radius:50%;line-height:1;flex:none}
.round:hover{border-color:#fff}
.slash{color:var(--muted);font-weight:300}
.star-layer{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:30}

.bento{display:flex;flex-direction:column;gap:8px;padding:6px;height:100vh;height:100dvh;min-height:600px;transition:transform .55s var(--ease),opacity .55s,filter .55s}
.bento.behind{transform:scale(.94);opacity:.2;filter:blur(3px)}
.bento.compact{min-height:max(720px,100dvh)}
.row{display:flex;gap:8px;flex:1 1 0;min-height:0;transition:flex-grow .6s var(--ease)}
.tile{position:relative;flex:1 1 0;min-width:0;min-height:0;overflow:hidden;background:var(--panel);border:1px solid var(--line);border-radius:4px;container-type:size;
transition:flex-grow .6s var(--ease),border-color .3s,filter .4s}
.tile.active{border-color:var(--line-hi)}
.tile.quiet{filter:brightness(.62)}
.hit{position:absolute;inset:0;width:100%;height:100%;z-index:1}
.hit:focus-visible{outline-offset:-4px}
.inner{position:absolute;inset:0;z-index:2;pointer-events:none}
.inner button,.inner a{pointer-events:auto}
.preview{position:absolute;z-index:4;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 14px;
background:rgba(8,8,11,.93);border-top:1px solid var(--line-hi);font-size:12px;color:var(--silver);transform:translateY(101%);transition:transform .45s var(--ease);pointer-events:none}
.preview span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.preview b{font-weight:500;color:#fff;white-space:nowrap}
.tile.active .preview{transform:none}
.head{font-family:var(--display);font-weight:500;letter-spacing:-.025em;color:var(--silver);transform-origin:left bottom;transition:transform .45s var(--ease),color .3s}
.head>span:not(.slash){display:block}
.tile.active .head,.tile.active .hero-title{color:#fff;transform:scale(1.05)}

.menu{position:fixed;inset:0;z-index:40;background:rgba(3,3,4,.97);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:28px;padding:8vw}
.menu li button{font-family:var(--display);font-size:clamp(32px,7vh,68px);line-height:1.12;letter-spacing:-.035em;color:var(--silver)}
.menu li button:hover{color:#fff}
.close-menu{position:absolute;top:24px;right:24px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;animation:none!important}}
`;
