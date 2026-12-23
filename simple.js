// Lightweight NFC landing pages: each visual identity is a distinct concept.
const simpleSpecs=[
['essentials','Essential','Minimal','Alex Morgan','Professional profile','A clear, concise introduction and contact details.','paper','#fafaf8','#252826','#26352d','simple','Email','LinkedIn','Contact'],
['corporate','Corporate','Business','Adam Rahman','Business development','Connecting businesses with new opportunities.','corporate','#edf3f5','#173149','#1b5b8c','simple','Email','LinkedIn','Arrange a meeting'],
['signature','Signature','Luxury','Nadia Amir','Independent consultant','Personal service. Thoughtful advice.','signature','#201f1c','#f4eee1','#c4a977','simple','Email','Schedule a call','LinkedIn'],
['monogram','Monogram','Luxury','Sofia Chen','Private client advisor','Professional support with a personal touch.','monogram','#eee9df','#303027','#88794d','simple','Email','Consultation','LinkedIn'],
['brutalist','Brutalist','Creative','Kai Tan','Art director','Independent creative work across print and digital.','brutal','#f9e636','#171716','#171716','simple','Portfolio','Email','Instagram'],
['editorial','Editorial','Creative','Avery Noor','Writer & editor','Words, stories and ideas worth sharing.','editorial','#f5f0e8','#392d26','#9e3d28','simple','Selected writing','Email','LinkedIn'],
['colorblock','Colour Block','Creative','Jia Lee','Graphic designer','Playful visual identities and digital design.','colorblock','#fee4dd','#46204f','#642cd0','simple','Portfolio','Instagram','Email'],
['studio','Studio','Creative','Hana Ismail','Creative studio founder','Branding, visual storytelling and creative direction.','studio','#e9edf0','#161d23','#d75b3b','simple','View work','Instagram','Email'],
['terminal','Terminal','Technology','Alex Chen','Software engineer','Building useful and maintainable software.','terminal','#101c1b','#e2ffea','#7feaab','simple','GitHub','LinkedIn','Email'],
['tech-grid','Tech Grid','Technology','Farah Aziz','Data & AI developer','Turning questions into working digital tools.','techgrid','#e9eeff','#242e58','#4059bd','simple','Projects','GitHub','Email'],
['gaming','Gaming HUD','Gaming','Rex Nova','Gaming creator','Streams, competitive play and community.','gaming','#151722','#f6f8ff','#b6f75f','simple','Twitch','Discord','YouTube'],
['arcade','Arcade','Gaming','Pixel Jay','Game developer','Indie games, pixel art and experimental worlds.','arcade','#241d3e','#fff5ec','#fd96bc','simple','Games','Discord','GitHub'],
['creator','Creator Hub','Social media','Mika Noor','Content creator','Short videos, creative projects and collaborations.','creator','#f8e9f5','#3c2845','#c64b85','simple','Instagram','TikTok','Collaborate'],
['music','After Hours','Music','Daniel Ray','DJ & producer','Music, performances and bookings.','music','#191823','#f6efde','#c5a8fb','simple','Listen','Bookings','Instagram'],
['wellness','Calm','Lifestyle','Aisha Lim','Wellness studio owner','A welcoming space for mindful everyday routines.','wellness','#e9f0e4','#294637','#4b7757','simple','Studio information','Enquiry','Instagram'],
['cafe','Local Business','Business','Amir Hakim','Café owner','A warm welcome, good coffee and local connections.','cafe','#f2dfc5','#4b2e21','#9a4f2b','simple','Menu','Location','Enquiries'],
['property','Property Studio','Business','Sara Tan','Property consultant','Helping you explore the next place to call home.','property','#e6ecdf','#294233','#45674d','simple','Property enquiries','Email','Arrange a viewing'],
['photo','Photo Journal','Creative','Nabil Lee','Photographer','Portraits, spaces and everyday stories.','photo','#191919','#f6f3ee','#d4a970','simple','Gallery','Instagram','Bookings']
];
const simpleDesigns=simpleSpecs.map(([slug,role,category,name,job,intro,variant,bg,ink,color,_,...links])=>({slug:'simple-'+slug,role,category,group:'Simple pages',name,job,title:job,intro,variant,bg,ink,color,links,simple:true}));
designs.push(...simpleDesigns);
const simpleInitial=d=>d.name.split(' ').map(x=>x[0]).slice(0,2).join('');
const simpleStyle=d=>`--sp-bg:${d.bg};--sp-ink:${d.ink};--sp-accent:${d.color};--sp-rule:color-mix(in srgb,${d.ink} 23%,${d.bg});--sp-soft:color-mix(in srgb,${d.ink} 8%,${d.bg})`;
function simpleArt(d){
 const letters=esc(simpleInitial(d));
 if(d.variant==='signature')return `<div class="sp-art sp-signature-art"><span>${esc(d.name.split(' ')[0])}</span><i></i></div>`;
 if(d.variant==='monogram')return `<div class="sp-art sp-monogram-art"><span>${letters}</span></div>`;
 if(d.variant==='brutal')return `<div class="sp-art sp-brutal-art"><span>${letters}.</span></div>`;
 if(d.variant==='colorblock')return `<div class="sp-art sp-color-art"><b>${letters}</b><i></i><em></em></div>`;
 if(d.variant==='gaming')return `<div class="sp-art sp-gaming-art"><div><strong>${letters}</strong><span>CREATOR</span></div></div>`;
 if(d.variant==='arcade')return `<div class="sp-art sp-arcade-art"><span>${letters}</span></div>`;
 if(d.variant==='music')return `<div class="sp-art sp-record"><div><span>${letters}</span></div></div>`;
 if(d.variant==='terminal')return `<div class="sp-art sp-code-art"><span>~/${letters.toLowerCase()}</span><b>_</b></div>`;
 if(d.variant==='techgrid')return `<div class="sp-art sp-tech-art"><span>${letters}</span><i></i><em></em></div>`;
 if(d.variant==='studio')return `<div class="sp-art sp-studio-art"><span>${letters}</span><i></i></div>`;
 if(d.variant==='creator')return `<div class="sp-art sp-creator-art"><span>${letters}</span></div>`;
 if(d.variant==='wellness')return `<div class="sp-art sp-wellness-art"><span>${letters}</span></div>`;
 if(d.variant==='cafe')return `<div class="sp-art sp-cafe-art"><span>${letters}</span></div>`;
 if(d.variant==='photo')return `<div class="sp-art sp-photo-art"><span>${letters}</span></div>`;
 if(d.variant==='property')return `<div class="sp-art sp-property-art"><span>${letters}</span></div>`;
 return `<div class="sp-art"><span>${letters}</span></div>`;
}
function simpleMini(d){
 return `<div class="mini sp-mini sp-${d.variant}" style="${simpleStyle(d)}" data-depth><div class="sp-mini-inner"><div class="sp-mini-info">${simpleArt(d)}<div><h3>${esc(d.name)}</h3><p>${esc(d.job)}</p></div></div><div class="sp-mini-links"><span class="sp-mini-save">Save contact</span>${d.links.slice(0,2).map(l=>`<span>${esc(l)}</span>`).join('')}</div></div></div>`;
}
const simpleGlyph=l=>{const a=l.toLowerCase();if(a.includes('email'))return '✉';if(a==='linkedin')return 'in';if(a.includes('instagram'))return '◎';if(a.includes('github'))return '⌘';if(a.includes('meeting')||a.includes('schedule')||a.includes('booking'))return '▦';if(a.includes('location'))return '⌖';if(a.includes('discord'))return '◈';if(a.includes('twitch')||a.includes('youtube')||a.includes('listen'))return '▶';return '·'};
function showSimple(d){
 const links=d.links.map(l=>`<button class="sp-link" data-dialog="${esc(l)}"><span class="sp-glyph" aria-hidden="true">${simpleGlyph(l)}</span><span>${esc(l)}</span></button>`).join('');
 app.innerHTML=`<div class="previewbar ed-previewbar"><button data-simple-home>Back to simple pages</button><small>${esc(d.role)} · Single-page concept</small><div class="controls ed-controls"><button data-mode="desktop" aria-pressed="${mode==='desktop'}">Desktop</button><button data-mode="phone" aria-pressed="${mode==='phone'}">Phone</button><button data-motion>Pause animations</button></div></div><div class="frame ed-frame ${mode==='phone'?'phone':''}"><main class="sp-page sp-${d.variant}" style="${simpleStyle(d)}"><article class="sp-card" data-depth><header class="sp-head">${simpleArt(d)}<div class="sp-person"><h1>${esc(d.name)}</h1><p class="sp-job">${esc(d.job)}</p></div></header><div class="sp-content"><p class="sp-intro">${esc(d.intro)}</p><button class="sp-save" data-vcard><span aria-hidden="true">＋</span> Save sample contact</button><div class="sp-links">${links}</div><button class="sp-share" data-copy-profile>Copy profile link</button><p class="sp-note">Sample identity · Demo links only</p></div></article></main></div><dialog class="dialog" id="notice"><h2 id="dialog-title"></h2><p>This is a design sample. This button can link to your real contact, social profile, portfolio or business service when customised. No message has been sent.</p><button data-close>Close</button></dialog><div class="ed-toast" role="status" aria-live="polite"></div>`;refreshMotionButton();
}
