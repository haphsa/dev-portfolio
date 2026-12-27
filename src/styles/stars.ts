// Loaded last: star navigation, star placements and the larger portrait.
export const starCss = `
:root{--dock:74px;--badge-clearance:clamp(48px,6vh,64px)}
.star-anchor{display:grid;place-items:center}
.star-anchor>.sparkle{width:70%;height:70%;color:#c9c9d2;transition:opacity .3s}
.stars-ready .star-anchor>.sparkle{opacity:0}

.bento{padding-bottom:calc(var(--dock) + var(--badge-clearance));min-height:660px}
.bento.compact{height:auto;min-height:max(1040px,100dvh)}
.dock{position:fixed;left:6px;right:6px;bottom:calc(env(safe-area-inset-bottom) + var(--badge-clearance));height:calc(var(--dock) - 14px);z-index:25;display:flex;align-items:stretch;background:var(--panel);border:1px solid var(--line);border-radius:4px}
.dock-hint{display:flex;align-items:center;width:210px;flex:none;padding:0 16px;border-right:1px solid var(--line);font-size:12px;line-height:1.35;color:var(--muted)}
.dock-hint[role=status]{width:300px;font-size:11px;color:#d8ccff}
.dock ul{flex:1;display:grid;grid-template-columns:repeat(5,1fr);position:relative;min-width:0}
.dock ul::before{content:'';position:absolute;left:4%;right:4%;top:50%;height:1px;background:var(--line)}
.station{position:relative;width:100%;height:100%;min-width:0}
.station-star{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:var(--panel)}
.station-star>.sparkle{width:22px;height:22px}
.station.lit .station-star{background:radial-gradient(circle,rgba(139,92,246,.55),rgba(139,92,246,.12) 55%,var(--panel) 75%)}
.station.lit .station-star>.sparkle{color:var(--violet-hi)}
.station-name{position:absolute;left:calc(50% + 28px);top:50%;transform:translate(-8px,-50%);opacity:0;white-space:nowrap;background:var(--panel);padding:3px 8px;font-size:13px;color:#fff;transition:opacity .2s,transform .25s var(--ease)}
.station:hover .station-name,.station:focus-visible .station-name,.station.lit .station-name{opacity:1;transform:translate(0,-50%)}
.station:focus-visible{outline-offset:-4px}

.big-glow{content:''}
.hero-star::before{pointer-events:none}
.hero-star,.tech-star{position:absolute}
.tech-star{right:7cqw;top:23cqh;width:min(42cqw,68cqh);height:min(42cqw,68cqh);filter:drop-shadow(0 0 24px rgba(124,77,255,.3))}
.tile.t-contact::after{content:'';position:absolute;right:6cqw;top:20cqh;width:28cqw;height:60cqh;background:radial-gradient(ellipse,rgba(124,77,255,.22),transparent 70%);pointer-events:none}
.xp-side .based{font-size:1.2em;color:#fff}

/* portrait first: larger frame, face-centred, nothing laid across it */
.t-about .portrait{width:56cqw;left:1cqw;top:1cqw;bottom:1cqw}
.portrait img{object-position:50% 34%}
.portrait .block.b1{width:11%;height:9%;font-size:12px}
.about-copy{left:61cqw;right:2.5cqw}
.about-copy h2{font-size:min(6.2cqw,11cqh)}
.tile.quiet.t-about{filter:none}
.t-about .preview{left:58cqw}
.t-about .preview span{display:none}
.t-about .preview{justify-content:flex-end}
.about-view{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}

.view-title .tech-star{position:static;width:220px;height:220px;flex:none}
/* contact tile keeps its links visible on hover; the intro panel only expands */
.t-contact .preview{display:none}
.t-intro .hero-copy{transition:color .3s}
.t-intro.active .hero-copy{color:#fff}
.expanded{bottom:calc(var(--dock) + var(--badge-clearance))}
.ex-bar .round{margin-left:auto}

.compact .t-about .portrait{width:56cqw}
.compact .about-copy{left:60cqw;right:2cqw;top:19cqh}
.compact .about-copy h2{font-size:min(7cqw,12cqh)}
.compact .about-copy p,.compact .t-about .preview{display:none}
.compact .about-copy .pill{margin-top:14px;font-size:12px}
.compact .hero-star{left:64cqw;top:36cqh}
.compact .tech-star{right:2cqw;top:36cqh;width:min(38cqw,54cqh);height:min(38cqw,54cqh)}

@media (max-width:1200px){
:root{--dock:78px}
.dock{left:4px;right:4px;bottom:calc(env(safe-area-inset-bottom) + var(--badge-clearance));height:70px}
.dock-hint{display:none}
.dock-hint[role=status]{display:block;position:absolute;left:0;right:0;bottom:100%;width:auto;padding:6px 10px;border:1px solid var(--line);background:var(--panel)}
.dock ul::before{top:24px}
.station-star{top:24px;width:36px;height:36px;margin:-18px 0 0 -18px}
.station-name{left:0;right:0;top:auto;bottom:3px;transform:none;opacity:1;text-align:center;white-space:normal;line-height:1.05;background:none;padding:0;font-size:9.5px;color:var(--muted)}
.station:hover .station-name,.station:focus-visible .station-name,.station.lit .station-name{transform:none;color:#fff}
}
@media (max-width:820px){
.expanded{bottom:calc(var(--dock) + var(--badge-clearance))}
.about-view{grid-template-columns:minmax(0,1fr)}
.view-title .tech-star{display:none}
}
`;
