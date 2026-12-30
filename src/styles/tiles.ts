export const tileCss = `
/* hero */
.bar{position:absolute;left:5cqw;right:4cqw;top:5cqh;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:clamp(10px,min(1.9cqw,3.5cqh),15px)}
.brand{display:flex;align-items:center;gap:1.1em;white-space:nowrap}
.brand .sparkle{font-size:1.5em}
.bar nav{display:flex;align-items:center;gap:3.4cqw}
.hero-slash{position:absolute;left:10.5cqw;top:18cqh;font-size:clamp(11px,4cqh,18px)}
.hero-title{position:absolute;left:10cqw;top:25cqh;font-family:var(--display);font-weight:500;font-size:min(10.6cqw,17.6cqh);line-height:.86;letter-spacing:-.035em;color:#cfcfd5;text-transform:uppercase;transform-origin:left center;transition:transform .45s var(--ease),color .3s;z-index:2}
.hero-title span{display:block;white-space:nowrap}
.hero-copy{position:absolute;left:10.5cqw;top:59cqh;font-size:clamp(11px,min(2.1cqw,3.7cqh),17px);color:var(--silver)}
.hero-copy::before{content:'';display:block;width:15cqw;height:1px;background:#66666f;margin-bottom:1em}
.hero-copy p{max-width:17.5em;line-height:1.45;margin-bottom:1.5em}
.hero-star{position:absolute;left:56cqw;top:20cqh;width:min(40cqw,72cqh);height:min(40cqw,72cqh)}
.hero-orbit{position:absolute;left:53cqw;top:18cqh;width:44cqw;height:76cqh;overflow:visible;fill:none;stroke:#a9a9b4;stroke-width:.8}
.hero-star::before{content:'';position:absolute;inset:18%;border-radius:50%;box-shadow:12px 24px 90px 6px rgba(124,77,255,.24)}
.mini-star{position:absolute;width:clamp(18px,9cqh,38px);aspect-ratio:1}
.s1{left:50cqw;top:72cqh}
.s2{right:5cqw;bottom:14cqh}
.s3{right:2cqw;top:4cqh}

/* about */
.portrait{position:absolute;overflow:hidden;background:#111114}
.portrait img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.portrait-wait{position:absolute;inset:0;display:grid;place-items:center;font-size:11px;color:var(--muted)}
.block{position:absolute;background:#08080a;display:grid;place-items:center;font-style:normal}
.block.b1{right:0;top:0;width:40%;height:16%;color:#77758c;font-size:14px}
.block.b2{right:0;top:16%;width:20%;height:15%;color:var(--violet-hi);font-size:22px}
.block.b3{right:0;bottom:8%;width:25%;height:7%}
.t-about .portrait{left:1.4cqw;top:1.4cqw;bottom:1.4cqw;width:46cqw}
.menu-btn{position:absolute;right:4.5cqw;top:5cqh;display:flex;align-items:center;gap:.6em;font-size:clamp(10px,min(1.9cqw,3.5cqh),14px)}
.menu-btn i{width:.7em;height:.7em;border-radius:50%;background:var(--violet-hi)}
.about-copy{position:absolute;left:52cqw;right:3cqw;top:18cqh;font-size:clamp(11px,min(2.1cqw,3.7cqh),17px);color:var(--silver)}
.about-copy h2{font-size:min(6.7cqw,11.4cqh);line-height:.98}
.about-copy .slash{display:block;margin:.9em 0;font-size:1.2em}
.about-copy p{max-width:21em;line-height:1.55;margin-bottom:1.5em}

/* projects */
.mono-h{position:absolute;left:4cqw;top:6cqh;font-family:var(--display);font-weight:600;font-size:clamp(11px,6cqh,20px)}
.view-all{position:absolute;right:4cqw;top:7cqh;font-size:clamp(10px,min(1.7cqw,4.8cqh),14px);z-index:2}
.proj-title{position:absolute;left:4cqw;top:15cqh;font-size:min(4.4cqw,11.5cqh);white-space:nowrap}
.proj-grid{position:absolute;left:4cqw;right:4cqw;top:33cqh;bottom:7cqh;display:grid;grid-template-columns:41fr 22fr 29fr;gap:2.6cqw}
.thumb{position:relative;overflow:hidden;border:0;border-radius:3px;background:transparent;min-height:0;min-width:0}
.thumb .project-card-star{position:absolute;inset:8%;color:var(--silver);filter:drop-shadow(0 0 18px rgba(139,92,246,.3));transition:transform .4s var(--ease),color .3s}
.thumb:hover .project-card-star{transform:scale(1.08);color:#fff}
.thumb b{position:absolute;left:8px;bottom:6px;font-weight:500;font-size:clamp(9px,4.6cqh,13px);text-shadow:0 1px 6px #000}
.thumb.main b{display:block}
.art{position:absolute;inset:0;overflow:hidden;transition:transform .5s var(--ease)}
.art svg,.art img{position:absolute;inset:0;width:100%;height:100%}
.art img{object-fit:cover}
.art-timetrail img{filter:saturate(.6) contrast(1.1)}
.art-fashion3d{background:radial-gradient(ellipse at 60% 50%,rgba(124,77,255,.3),transparent 68%)}
.art-label{position:absolute;left:10px;top:9px;font-size:10px;color:var(--silver);border:1px dashed #66666f;padding:2px 7px}
.proj-info{align-self:center;font-size:clamp(10px,min(1.75cqw,4.8cqh),15px);color:var(--silver);min-width:0}
.proj-info h3{font-family:var(--display);font-weight:500;font-size:1.55em;color:#fff;margin-bottom:.4em}
.proj-info p{line-height:1.45;margin-bottom:.9em}
.dot::before{content:'';display:inline-block;width:.6em;height:.6em;border-radius:50%;background:var(--violet);margin-right:.7em}
.proj-side{display:grid;grid-template-rows:1fr 1fr;gap:4cqh;min-height:0}

/* tech */
.tech-title{position:absolute;left:4cqw;top:6cqh;font-size:min(4.6cqw,10.6cqh);white-space:nowrap}
.motto{position:absolute;right:4cqw;top:8cqh;font-size:clamp(9px,min(1.9cqw,4.8cqh),13px);color:var(--silver)}
.tech-list{position:absolute;left:4cqw;top:24cqh;bottom:13cqh;display:flex;flex-direction:column;justify-content:space-between;font-size:clamp(9px,min(2.3cqw,5.4cqh),16px);color:var(--silver)}
.tech-list li{display:flex;align-items:center;gap:1.1em;line-height:1}
.tech-list i{font-style:normal;font-size:.8em;font-weight:600;width:1.7em;height:1.7em;display:grid;place-items:center;border:1px solid #55555e;border-radius:3px;color:#fff;margin:-.25em 0}
.tech-more{position:absolute;left:4cqw;bottom:4cqh;font-size:clamp(8px,min(1.7cqw,4.4cqh),12px);color:var(--muted);white-space:nowrap}
.globe{position:absolute;right:2cqw;bottom:-5cqh;width:62cqw;height:92cqh;overflow:visible}
.orbit{stroke-dasharray:420 6;animation:dash 14s linear infinite}
@keyframes dash{to{stroke-dashoffset:852}}

/* contact */
.ribbons{position:absolute;right:-9cqw;top:-22cqh;width:66cqw;height:144cqh;object-fit:contain;transition:transform .8s var(--ease)}
.tile.active .ribbons{transform:rotate(-7deg) scale(1.06)}
.contact-title{position:absolute;left:3cqw;top:11cqh;font-size:min(4.6cqw,13.4cqh);line-height:1;z-index:1}
.contact-sub{position:absolute;left:3cqw;top:55cqh;max-width:52cqw;font-size:clamp(10px,min(1.7cqw,5.6cqh),15px);color:var(--silver);line-height:1.4;text-shadow:0 0 8px #000}
.contact-row{position:absolute;left:3cqw;bottom:8cqh;display:flex;align-items:center;gap:3.6cqw;font-size:clamp(10px,min(1.7cqw,5.6cqh),15px);text-shadow:0 0 8px #000}

/* experience */
.xp{position:absolute;left:0;top:0;bottom:0;width:53%;border-right:1px solid var(--line);padding:6cqh 3cqw;display:flex;flex-direction:column;font-size:clamp(9px,min(2.2cqw,6cqh),15px)}
.xp-title{display:flex;align-items:center;gap:.5em;font-size:min(5cqw,11.5cqh);margin-bottom:.6em}
.xp-title>span:not(.slash),.xp-title .sparkle{display:block}
.job h3{font-family:var(--display);font-weight:500;font-size:1.15em;color:var(--silver)}
.job p{color:var(--muted);line-height:1.35}
.job.lead{border-left:2px solid var(--violet);padding-left:.8em;margin-bottom:.7em}
.job.lead h3{font-size:1.65em;color:#fff}
.job.lead p{color:var(--silver)}
.job:not(.lead){padding-left:calc(.8em + 2px)}
.legal{margin-top:auto;font-size:.82em;color:var(--muted);line-height:1.5}
.xp-side{position:absolute;right:0;top:0;bottom:0;width:47%;padding:8cqh 3cqw 6cqh;display:flex;flex-direction:column;justify-content:space-between;font-size:clamp(8px,min(1.8cqw,5cqh),13px);color:var(--silver);line-height:1.45}
.chips{display:grid;grid-template-columns:repeat(3,1fr);gap:2.4cqw;height:34cqh}
.chip{position:relative;overflow:hidden;border:1px solid var(--line);background:#0c0c10}
.chip img{width:100%;height:100%;object-fit:cover;transform:scale(1.25)}
.chip.c1{filter:grayscale(1) contrast(1.3)}
.chip.c2{background:#201443}
.barcode{height:9cqh;width:46%;align-self:flex-end;background:repeating-linear-gradient(90deg,#aaa 0 1px,transparent 1px 3px,#aaa 3px 5px,transparent 5px 6px,#aaa 6px 7px,transparent 7px 11px)}

/* compact recomposition for phones and portrait tablets */
.compact .bar{font-size:12px;top:12px;left:14px;right:12px}
.compact .bar nav .link{display:none}
.compact .round{width:36px;height:36px}
.compact .hero-slash{display:none}
.compact .hero-title{left:5cqw;top:25cqh;font-size:min(13.5cqw,19cqh)}
.compact .hero-copy{left:5cqw;top:56cqh;font-size:clamp(11px,3.1cqw,18px);max-width:62cqw}
.compact .hero-copy::before{display:none}
.compact .hero-copy p{margin-bottom:.8em}
.compact .hero-star{left:66cqw;top:40cqh;width:min(32cqw,55cqh);height:min(32cqw,55cqh)}
.compact .hero-orbit{left:62cqw;top:38cqh;width:36cqw;height:60cqh}
.compact .s1{left:84cqw;top:24cqh}
.compact .t-about .portrait{width:40cqw}
.compact .about-copy{left:45cqw;top:12cqh;font-size:clamp(11px,2.9cqw,17px)}
.compact .about-copy h2{font-size:min(7.4cqw,15cqh)}
.compact .about-copy .slash,.compact .s2{display:none}
.compact .about-copy p{margin:.6em 0;line-height:1.4}
.compact .about-copy .pill{padding:.45em 1em}
.compact .menu-btn{top:12px;right:12px;font-size:11px;min-height:28px}
.compact .mono-h,.compact .proj-info{display:none}
.compact .proj-title{top:8cqh;font-size:min(6cqw,14cqh)}
.compact .view-all{font-size:11px;top:9cqh}
.compact .proj-grid{top:31cqh;grid-template-columns:1fr 2fr;gap:8px}
.compact .proj-side{grid-template-rows:1fr;grid-template-columns:1fr 1fr;gap:8px}
.compact .thumb.main b{display:block}
.compact .thumb b{font-size:12px}
.compact .tech-title{font-size:min(10cqw,13cqh);left:6cqw}
.compact .motto,.compact .tech-more{display:none}
.compact .tech-list{left:6cqw;top:27cqh;bottom:6cqh;font-size:clamp(9px,min(6.4cqw,7cqh),16px);z-index:1}
.compact .globe{right:-14cqw;width:80cqw;opacity:.55}
.compact .xp{width:100%;border:0;padding:6cqh 6cqw;font-size:clamp(10px,min(6cqw,7.5cqh),17px)}
.compact .xp-title{font-size:min(10cqw,13cqh)}
.compact .xp-title .sparkle,.compact .xp-side,.compact .legal,.compact .s3{display:none}
.compact .contact-title{left:4cqw;top:7cqh;font-size:min(5.2cqw,12.5cqh)}
.compact .contact-sub{display:none}
.compact .contact-row{left:4cqw;right:4cqw;bottom:4cqh;font-size:11px;gap:6px 8px;flex-wrap:wrap}
.compact .contact-row .link{padding:4px 0}
.compact .contact-row .pill{padding:.42em .75em}
.compact .ribbons{opacity:.75}
.compact .preview{font-size:11px;padding:7px 10px}
.compact .t-tech .preview span,.compact .t-experience .preview span{display:none}
`;
