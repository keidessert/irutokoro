// 「いるところ」フロントエンド。Supabase接続情報は assets/config.js に設定します。
const CONFIG = window.IRUTOKORO_CONFIG || {};
const SUPABASE_URL = CONFIG.supabaseUrl || '';
const SUPABASE_ANON_KEY = CONFIG.supabaseAnonKey || '';
const BUCKET = 'designer-assets';
const SITE_URL = 'https://keidessert.github.io/irutokoro/';
const db = (SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase) ? window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY) : null;
const app = document.getElementById('app');
const params = new URLSearchParams(location.search);
const page = params.get('page') || 'home';
const id = params.get('id');
const styles = ['シンプル','ナチュラル','スタイリッシュ','ポップ','和風','モダン','ミニマル','かわいい','高級感'];
const demo = [
 {id:'demo-1',designer_name:'Ciel Design',bio:'余白を活かした、シンプルで印象に残るロゴをデザインします。',specialties:['シンプル','ミニマル'],logos:[],gender:'非表示',age_range:'非表示'},
 {id:'demo-2',designer_name:'Rin Design',bio:'親しみやすさと、ブランドらしさを大切にしています。',specialties:['ナチュラル','ポップ'],logos:[],gender:'非表示',age_range:'非表示'},
 {id:'demo-3',designer_name:'Yui Design',bio:'和の要素を取り入れたロゴや、店舗ロゴが得意です。',specialties:['和風','モダン'],logos:[],gender:'非表示',age_range:'非表示'}
];
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function url(pageName,extra=''){return `?page=${pageName}${extra}`;}
function header(user=null){return `<header class="site-header"><div class="wrap nav"><a class="brand" href="index.html"><img src="assets/logo.svg" alt="ロゴデザイナーのいるところ"></a><nav class="nav-links"><a href="index.html#works">ロゴ作品を見る</a><a href="index.html#designers">デザイナーを探す</a><a href="index.html#about">いるところとは</a><a class="faq-link" href="${url('faq')}">よくある質問</a>${user?`<a class="button small" href="${url('dashboard')}">マイページ</a>`:`<a class="button small auth-login" href="${url('login')}">ログイン</a><a class="button primary small auth-register" href="${url('register')}">新規登録</a>`}</nav></div></header>`;}
function footer(){return `<footer class="site-footer"><div class="wrap footer-inner"><strong>ロゴデザイナーの<em>いるところ</em></strong><span><a href="${url('faq')}">よくある質問</a>　｜　Logo Designer Hub　© 2026</span></div></footer>`;}
const AMAZON_LISTS = {
  tools: {title:'デザイナーの仕事道具・PC周辺機器', description:'ロゴデザインやデザイン制作の仕事に役立つPC周辺機器や、作業環境を快適にするアイテムを集めました。', url:'https://amzn.to/4CBB2NU'},
  daily: {title:'デザイナーも生活があるから便利アイテム', description:'毎日の仕事や暮らしを快適にする、掃除用品や身だしなみ・ケア用品を集めました。デスク周りを清潔に保つアイテムから、仕事や日常で手軽に使える消耗品まで、あると便利なものを紹介します。', url:'https://amzn.to/4tQl52r'},
  books: {title:'デザインの引き出しを増やすおすすめ本', description:'ロゴデザイン、配色、フォント、レイアウト、ブランディングなど、デザインの知識や発想を広げるための書籍を集めました。初心者の学習から、現役デザイナーのスキルアップやアイデア探しまで役立つ本を紹介します。', url:'https://amzn.to/3VtVHmw'}
};
function amazonCard(kind, compact=false){const a=AMAZON_LISTS[kind];return `<section class="amazon-pick${compact?' compact':''}" aria-label="${esc(a.title)}"><div class="amazon-pick-copy"><div class="eyebrow">KEI'S SELECT</div><h2>${esc(a.title)}</h2><p>${esc(a.description)}</p><small>Amazonアソシエイトとして、適格販売により収入を得ています。</small></div><a class="button amazon-pick-link" href="${a.url}" target="_blank" rel="sponsored noopener">アイテムを見る <span aria-hidden="true">↗</span></a></section>`;}
function shell(content,user=null){app.innerHTML=header(user)+content+footer();}
function faqPage(){
const groups=[
{title:'デザイナーのいるところについて',items:[
['「デザイナーのいるところ」はどんなサービスですか？','ロゴデザイナーのポートフォリオを集めたサービスです。気になるロゴ作品から、そのデザインを手がけたデザイナーを探すことができます。'],
['利用するのに会員登録は必要ですか？','デザイナーを探したり、作品やプロフィールを閲覧したりするだけなら、会員登録は必要ありません。'],
['掲載されているデザイナーに仕事を依頼できますか？','はい。気になるデザイナーのプロフィールから連絡先を確認し、直接お問い合わせいただけます。'],
['仕事の契約や支払いも「デザイナーのいるところ」でできますか？','いいえ。「デザイナーのいるところ」はデザイナーを探すためのポートフォリオサービスです。仕事の仲介、契約、支払いなどは行っていません。依頼者とデザイナーの間で直接お話しください。']
]},
{title:'デザイナーの方へ',items:[
['デザイナーとして掲載するにはどうすればいいですか？','新規登録後、マイページからプロフィールとロゴ作品を登録してください。必要な情報とロゴ作品を登録すると、プロフィールを公開できます。'],
['掲載できる作品に決まりはありますか？','ご自身が制作したロゴ作品を掲載してください。他人の作品や、許可なく転載した画像は掲載できません。'],
['ロゴ作品は何点まで登録できますか？','複数の作品を登録できます。公開するには最低1点のロゴ作品が必要です。'],
['プロフィールや作品は後から変更できますか？','はい。ログイン後、マイページからプロフィール情報や作品の追加・削除、掲載順の変更ができます。'],
['連絡先を掲載する必要はありますか？','連絡先の登録は任意です。ただし、連絡先を登録するとプロフィールに連絡ボタンが表示され、依頼希望者から直接連絡を受け取れるようになります。'],
['退会するにはどうすればいいですか？','マイページの「アカウントを削除する」から手続きできます。退会するとプロフィール、登録作品、画像、ログインアカウントがすべて削除されます。この操作は取り消せませんのでご注意ください。']
]},
{title:'掲載・作品について',items:[
['どんなデザイナーが登録できますか？','ロゴデザインを手がけているデザイナーの方にご利用いただけます。経験年数や活動形態を問わず、ご自身のロゴ作品を掲載してください。'],
['掲載した作品の著作権はどうなりますか？','作品の著作権や利用許諾については、制作者と権利者の間で適切に管理してください。「デザイナーのいるところ」は作品の掲載場所を提供するサービスであり、著作権を取得するものではありません。']
]}
];
const content=groups.map((g,i)=>`<section class="faq-group"><h2>${g.title}</h2><div class="faq-list">${g.items.map(([q,a])=>`<details class="faq-item"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`).join('');
shell(`<main class="wrap section faq-page"><div class="page-title"><div class="eyebrow">FAQ</div><h1>デザイナーのいるところ よくある質問</h1><p>サービスの利用方法や、デザイナーの掲載についてお答えします。</p></div>${content}<p class="faq-back"><a class="button" href="index.html">トップページへ戻る</a></p></main>`);
}
function logoCard(d){const img=d.logos?.[0]?.url||d.avatar_url;return `<a class="designer-card" href="${url('profile',`&id=${encodeURIComponent(d.id)}`)}"><div class="card-work">${img?`<img src="${esc(img)}" alt="${esc(d.designer_name)}のロゴ作品">`:`<div class="placeholder">LOGO</div>`}</div><div class="card-info"><h3>${esc(d.designer_name)}</h3><p>${esc((d.bio||'').slice(0,68))}${(d.bio||'').length>68?'…':''}</p><div class="tag-row">${(d.specialties||[]).slice(0,3).map(x=>`<span class="tag">${esc(x)}</span>`).join('')}</div></div></a>`;}
async function getSession(){if(!db)return null;const {data}=await db.auth.getSession();return data.session;}
async function getPublicDesigners(){if(!db)return demo;const {data,error}=await db.from('designers').select('id,designer_name,bio,specialties,avatar_path,gender,age_range,instagram_url,x_url,custom_link_label,custom_link_url,primary_contact_type,primary_contact_value,created_at,logo_works(id,image_path,sort_order)').eq('is_public',true).order('created_at',{ascending:false});if(error){console.error(error);return [];}return (data||[]).map(d=>({...d,avatar_url:d.avatar_path?publicUrl(d.avatar_path):null,logos:(d.logo_works||[]).sort((a,b)=>a.sort_order-b.sort_order).map(w=>({...w,url:publicUrl(w.image_path)}))}));}
function publicUrl(path){return db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;}
// PICK UP対象者はプロフィールURLで指定。URLのidを使って順番どおりに表示します。
const PICKUP_PC_URLS = [
  'https://keidessert.github.io/irutokoro/index.html?page=profile&id=f136c493-d931-4216-8b87-11d4e112f015',
  'https://keidessert.github.io/irutokoro/index.html?page=profile&id=f78f70a4-bdf3-42a7-b190-a9fe0583de5e',
  'https://keidessert.github.io/irutokoro/index.html?page=profile&id=0acad2e9-739f-4d32-b2d0-720f50e4eacd',
  'https://keidessert.github.io/irutokoro/index.html?page=profile&id=fc7bbaf1-8f8e-4925-81b9-ac6a6ae91f54',
  'https://keidessert.github.io/irutokoro/index.html?page=profile&id=f77acf8e-0d57-4cee-850d-878d093e451b'
];
const PICKUP_MOBILE_URLS = [
  'https://keidessert.github.io/irutokoro/index.html?page=profile&id=f136c493-d931-4216-8b87-11d4e112f015',
  'https://keidessert.github.io/irutokoro/index.html?page=profile&id=f78f70a4-bdf3-42a7-b190-a9fe0583de5e',
  'https://keidessert.github.io/irutokoro/index.html?page=profile&id=0acad2e9-739f-4d32-b2d0-720f50e4eacd',
  'https://keidessert.github.io/irutokoro/index.html?page=profile&id=fc7bbaf1-8f8e-4925-81b9-ac6a6ae91f54'
];
function pickupMarkup(urls, designers){
  const byId=new Map(designers.map(d=>[String(d.id),d]));
  const items=urls.map(profileUrl=>{
    try{return byId.get(new URL(profileUrl).searchParams.get('id'));}catch{return null;}
  }).filter(d=>d && d.logos && d.logos[0]);
  return items.length?items.map(d=>`<a class="featured-logo" href="${url('profile',`&id=${encodeURIComponent(d.id)}`)}"><img src="${esc(d.logos[0].url)}" alt="${esc(d.designer_name)}のロゴ作品"><span>${esc(d.designer_name)}</span></a>`).join(''):`<div class="featured-empty">ロゴ作品が登録されると、ここに表示されます。</div>`;
}
async function home(){
const user=await getSession();const designers=await getPublicDesigners();
const featuredPC=pickupMarkup(PICKUP_PC_URLS,designers);
const featuredMobile=pickupMarkup(PICKUP_MOBILE_URLS,designers);
const cards=designers.length?designers.map(logoCard).join(''):`<div class="empty">公開中のデザイナーはまだいません。作品が登録されると、ここに並びます。</div>`;
const cardsWithPick=designers.length?[...designers.slice(0,4).map(logoCard),amazonCard('tools'),...designers.slice(4).map(logoCard)].join(''):cards+amazonCard('tools');
shell(`<main>
<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><div class="eyebrow">LOGO DESIGNER HUB</div><h1>あ、見つけた！<br>あなただけの<br><span class="accent">ロゴデザイナー</span></h1><p class="lead">あなたの想いにぴったりなロゴをつくるデザイナーと出会える。</p><div class="hero-for-clients"><strong>好きなデザインから、デザイナーを選ぼう。</strong><p>気になるロゴや好きなテイストを見つけたら、そのデザインをつくったデザイナーのプロフィールをチェックしてみてください。「この人にお願いしたい」と思えるデザイナーに出会えたら、ぜひ気軽に連絡してみましょう。</p></div><div class="hero-actions"><a class="button primary hero-cta" href="#works"><span class="cta-icon">⌕</span>ロゴ作品から探す <b>›</b></a><a class="button hero-secondary" href="#designers">デザイナーを探す <b>›</b></a></div></div><div class="hero-visual"><img src="assets/hero-visual.jpg" alt="ロゴデザインのイメージ" /></div></div></section>
<section class="wrap section featured-section"><div class="section-head"><div><div class="eyebrow">PICK UP</div><h2>ロゴから、出会う。</h2></div><a class="more" href="#works">作品をもっと見る　›</a></div><div class="featured-strip featured-strip-desktop">${featuredPC}</div><div class="featured-strip featured-strip-mobile">${featuredMobile}</div></section>
<section class="wrap section" id="works"><div class="section-head"><div><div class="eyebrow">LOGO PORTFOLIO</div><h2>ロゴデザイナーの作品を探す</h2></div></div><div class="filters" id="filters"><button class="filter active" data-style="">すべて</button>${styles.map(s=>`<button class="filter" data-style="${s}">${s}</button>`).join('')}</div><div class="search-row"><input id="search" placeholder="デザイナー名・得意なスタイルで検索"></div><div class="designer-grid" id="designer-grid">${cardsWithPick}</div></section>
<section class="wrap section about-section" id="about"><div><div class="eyebrow">ABOUT IRUTOKORO</div><h2>デザイナーのいるところ</h2><p class="lead">気になるロゴから、そのデザインを手がけたデザイナーへ。<br>依頼者が自分に合ったロゴデザイナーを見つけるためのポートフォリオサービスです。</p><div class="designer-notes"><h3>デザイナーの方へ</h3><ul><li><strong>ロゴデザインに特化したサービスです。</strong><span>ロゴデザインを中心に掲載してください。</span></li><li><strong>掲載作品は自分が制作したものに限ります。</strong><span>他人の作品や無断転載した画像は掲載できません。</span></li><li><strong>プロフィールと連絡先は最新の状態にしてください。</strong><span>依頼希望者から連絡が届く可能性があります。</span></li><li><strong>契約・支払いについて</strong><span>このサイトは依頼者がデザイナーを見つける場であり、契約や支払いを仲介するサービスではありません。</span></li></ul></div>${amazonCard('books',true)}</div></section>
<section class="wrap section designer-cta"><div class="cta-copy"><div class="eyebrow">FOR DESIGNERS</div><h2>${user?'プロフィールを整えて、作品を公開しましょう。':'あなたのロゴを、必要としている人へ。'}</h2><p>${user?'マイページからプロフィールやロゴ作品を編集できます。':'作品を登録して、あなたを見つけてもらいましょう。'}</p></div><a class="button primary" href="${user?url('dashboard'):url('register')}">${user?'マイページを開く':'デザイナーとして登録する'}　→</a></section>
</main>`,user);
const grid=document.getElementById('designer-grid');let active='';const search=document.getElementById('search');function filter(){const q=search.value.trim().toLowerCase();const found=designers.filter(d=>(!active||(d.specialties||[]).includes(active))&&(!q||`${d.designer_name} ${d.bio} ${(d.specialties||[]).join(' ')}`.toLowerCase().includes(q)));grid.innerHTML=found.length?[...found.slice(0,4).map(logoCard),amazonCard('tools'),...found.slice(4).map(logoCard)].join(''):`<div class="empty">該当するデザイナーはいません。</div>`+amazonCard('tools');}document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('button[data-style]');if(!b)return;active=b.dataset.style;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));filter();});search.addEventListener('input',filter);
}
async function profile(){
 const ds=await getPublicDesigners();
 const d=ds.find(x=>x.id===id);
 if(!d){shell(`<main class="wrap section"><div class="empty">デザイナーが見つかりません。</div><a class="button" href="index.html">トップへ戻る</a></main>`);return;}
 const works=d.logos||[];
 const contactType=d.primary_contact_type||'instagram';
 const contactValue=d.primary_contact_value||(contactType==='instagram'?d.instagram_url:contactType==='x'?d.x_url:contactType==='custom'?d.custom_link_url:'')||'';
 const contact=contactType==='email'?`mailto:${esc(contactValue)}`:esc(contactValue||'#');
 const contactIsEmail=contactType==='email';
 const avatar=d.avatar_url?`<img class="profile-avatar" src="${esc(d.avatar_url)}" alt="${esc(d.designer_name)}のプロフィール画像">`:'';
 const social=[
  d.instagram_url?`<a class="profile-social-link" href="${esc(d.instagram_url)}" target="_blank" rel="noopener">Instagram ↗</a>`:'',
  d.x_url?`<a class="profile-social-link" href="${esc(d.x_url)}" target="_blank" rel="noopener">X ↗</a>`:'',
  d.custom_link_url?`<a class="profile-social-link" href="${esc(d.custom_link_url)}" target="_blank" rel="noopener">${esc(d.custom_link_label||'Webサイト')} ↗</a>`:''
 ].filter(Boolean).join('');
 const demographic=(d.gender&&d.gender!=='非表示'?esc(d.gender):'')+(d.age_range&&d.age_range!=='非表示'?(d.gender&&d.gender!=='非表示'?' ・ ':'')+esc(d.age_range):'');
 shell(`<main class="wrap profile-page">
  ${params.get('saved')==='1'?'<p class="save-confirmation" role="status">プロフィールを保存しました。</p>':''}
  <nav class="profile-breadcrumb"><a href="index.html">トップ</a><span>／</span><span>${esc(d.designer_name)}</span></nav>
  <section class="profile-head">
   ${avatar?`<div class="profile-avatar-wrap">${avatar}</div>`:''}
   <div class="profile-summary">
    <div class="eyebrow">DESIGNER PROFILE</div>
    <h1>${esc(d.designer_name)}</h1>
    ${(d.specialties||[]).length?`<div class="tag-row">${d.specialties.map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div>`:''}
    ${d.bio?`<p class="profile-bio">${esc(d.bio)}</p>`:''}
    ${demographic?`<p class="profile-demographic">${demographic}</p>`:''}
    ${contactValue?`<div class="profile-contact"><a class="button primary" href="${contact}" ${contactIsEmail?'':'target="_blank" rel="noopener"'}>このデザイナーに連絡する <span aria-hidden="true">→</span></a></div>`:''}
    ${social?`<div class="profile-socials">${social}</div>`:''}
   </div>
  </section>
  <section class="profile-portfolio">
   <div class="section-head"><div><div class="eyebrow">LOGO PORTFOLIO</div><h2>${esc(d.designer_name)}のロゴ作品</h2></div><span class="muted">${works.length}点</span></div>
   ${works.length?`<div class="profile-work-gallery">${works.map((w,i)=>`<figure class="profile-work"><img src="${esc(w.url)}" alt="${esc(d.designer_name)}のロゴ作品 ${i+1}" loading="lazy"></figure>`).join('')}</div>`:`<div class="empty">ロゴ作品はまだ登録されていません。</div>`}
  </section>
  ${amazonCard('daily')}
 </main>`);
}
function authForm(mode){const register=mode==='register';shell(`<main class="wrap"><section class="page-title"><div class="eyebrow">${register?'JOIN THE HUB':'WELCOME BACK'}</div><h1>${register?'デザイナー登録':'ログイン'}</h1><p>${register?'メールアドレスとパスワードを登録して、プロフィールを作成します。':'登録済みのメールアドレスでログインしてください。'}</p></section><section class="panel"><form id="auth-form">${register?`<div class="form-field"><label>デザイナー名<span class="required">必須</span></label><input name="designer_name" required maxlength="60" placeholder="例：Kei Design"></div>`:''}<div class="form-field"><label>メールアドレス<span class="required">必須</span></label><input type="email" name="email" required autocomplete="email"></div><div class="form-field"><label>パスワード<span class="required">必須</span></label><input type="password" name="password" required minlength="8" autocomplete="${register?'new-password':'current-password'}"><p class="hint">8文字以上</p></div><div class="status" id="status"></div><button class="button primary" type="submit">${register?'登録して次へ':'ログイン'}</button></form><p class="hint">${register?`すでに登録済みの方は<a class="text-link" href="${url('login')}">ログイン</a>`:`アカウントがない方は<a class="text-link" href="${url('register')}">新規登録</a>`}</p></section></main>`);document.getElementById('auth-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target),status=document.getElementById('status');if(!db){status.textContent='Supabaseの接続設定がまだありません。READMEの初期設定を行ってください。';return;}status.textContent='処理しています…';const email=f.get('email'),password=f.get('password');if(register){const {data,error}=await db.auth.signUp({email,password,options:{data:{designer_name:f.get('designer_name')},emailRedirectTo:SITE_URL}});if(error){status.textContent=error.message;return;}if(data.session){await ensureProfile(f.get('designer_name'));location.href=url('dashboard');}else{status.textContent='確認メールを送信しました。メール内のリンクで認証後、ログインしてください。';}}else{const {error}=await db.auth.signInWithPassword({email,password});if(error){status.textContent=error.message;return;}location.href=url('dashboard');}});}
async function ensureProfile(name){const {data:{user}}=await db.auth.getUser();if(!user)return null;const {data:existing,error:readError}=await db.from('designers').select('id').eq('id',user.id).maybeSingle();if(readError)throw readError;if(existing)return existing;const {data,error}=await db.from('designers').insert({id:user.id,designer_name:name||user.user_metadata?.designer_name||'デザイナー',bio:'',specialties:[],primary_contact_type:'instagram',primary_contact_value:'',is_public:false}).select('id').single();if(error)throw error;return data;}
async function dashboard(){const session=await getSession();if(!session){location.href=url('login');return;}const {data:{user}}=await db.auth.getUser();let {data:d,error:profileError}=await db.from('designers').select('*,logo_works(*)').eq('id',user.id).maybeSingle();if(profileError){shell(`<main class="wrap section"><div class="panel"><h2>プロフィールを読み込めませんでした</h2><p class="hint">${esc(profileError.message)}</p></div></main>`,user);return;}if(!d){try{await ensureProfile(user.user_metadata?.designer_name);}catch(err){shell(`<main class="wrap section"><div class="panel"><h2>プロフィールを準備できませんでした</h2><p class="hint">${esc(err.message)}</p><p class="hint">SupabaseのdesignersテーブルとRLS設定を確認してください。</p></div></main>`,user);return;}({data:d}=await db.from('designers').select('*,logo_works(*)').eq('id',user.id).maybeSingle());}const avatar=d?.avatar_path?publicUrl(d.avatar_path):'';const works=(d?.logo_works||[]).sort((a,b)=>a.sort_order-b.sort_order);shell(`<main class="wrap"><section class="page-title"><div class="eyebrow">MY PAGE</div><h1>プロフィール管理</h1><p>登録情報とロゴ作品を編集できます。保存すると公開プロフィールに反映されます。</p></section><form id="profile-form"><section class="panel"><h2>基本情報</h2><p class="hint">登録メールアドレス：${esc(user.email||'')}</p><p class="hint">公開状態：${d?.is_public?'公開中':'未公開（必要項目を保存すると公開されます）'}</p><div class="form-grid"><div class="form-field"><label>デザイナー名<span class="required">必須</span></label><input name="designer_name" required maxlength="60" value="${esc(d?.designer_name||'')}"></div><div class="form-field"><label>プロフィール画像</label><input type="file" name="avatar" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"><p class="hint upload-feedback" id="avatar-upload-feedback" aria-live="polite"></p><div class="logo-preview">${avatar?`<img src="${esc(avatar)}" alt="プロフィール画像">`:''}</div><p class="hint">任意。表示時は円形にトリミングされます。</p></div></div><div class="form-field"><label>自己紹介<span class="required">必須</span></label><textarea name="bio" required maxlength="1200" placeholder="デザインへの想いや、仕事で大切にしていることなど">${esc(d?.bio||'')}</textarea></div><div class="form-field"><label>得意分野・スタイル</label><div class="radio-line" style="gap:8px 14px">${styles.map(s=>`<label><input type="checkbox" name="specialties" value="${s}" ${(d?.specialties||[]).includes(s)?'checked':''}>${s}</label>`).join('')}</div></div><div class="form-grid"><div class="form-field"><label>性別</label><select name="gender">${['非表示','男','女'].map(x=>`<option ${d?.gender===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="form-field"><label>年代</label><select name="age_range">${['非表示','10代','20代','30代','40代','50代','60代以上'].map(x=>`<option ${d?.age_range===x?'selected':''}>${x}</option>`).join('')}</select></div></div></section><section class="panel"><h2>SNS・リンク</h2><div class="form-grid"><div class="form-field"><label>Instagram URL</label><input name="instagram_url" type="url" value="${esc(d?.instagram_url||'')}" placeholder="https://instagram.com/..."></div><div class="form-field"><label>X URL</label><input name="x_url" type="url" value="${esc(d?.x_url||'')}" placeholder="https://x.com/..."></div></div><div class="form-grid"><div class="form-field"><label>自由リンクの表示名</label><input name="custom_link_label" maxlength="30" value="${esc(d?.custom_link_label||'')}" placeholder="Webサイト"></div><div class="form-field"><label>自由リンク URL</label><input name="custom_link_url" type="url" value="${esc(d?.custom_link_url||'')}"></div></div></section><section class="panel"><h2>連絡先</h2><p class="hint">「連絡する」ボタンを押したときに開く連絡先を1つ選んでください。</p><div class="form-field"><div class="radio-line">${[['instagram','Instagram'],['x','X'],['email','メール'],['custom','自由リンク']].map(([v,t])=>`<label><input type="radio" name="primary_contact_type" value="${v}" ${d?.primary_contact_type===v?'checked':''}>${t}</label>`).join('')}</div></div><div class="form-field"><label id="contact-value-label">連絡先URL</label><input id="contact-value" name="primary_contact_value" type="url" value="${esc(d?.primary_contact_value||'')}" placeholder="https://..."><p class="hint" id="contact-value-hint">連絡先は任意です。入力した場合のみプロフィールに連絡ボタンが表示されます。</p></div></section><section class="panel"><h2>ロゴ作品<span class="required">最低1点必須</span></h2><p class="hint">ロゴ作品の画像を登録してください。複数登録できます。画像をドラッグして順番を変更できます。</p><div class="form-field"><label>新しい作品画像を追加</label><input type="file" name="logos" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" multiple><p class="hint">複数の画像を一度に選択できます。JPG・PNG・WebP、1点1MB以内。</p><p class="hint upload-feedback" id="logo-upload-feedback" aria-live="polite"></p><div class="work-gallery pending-work-gallery" id="new-previews"></div></div><div class="work-gallery" id="existing-works">${works.map(w=>`<div class="work-tile" data-work="${w.id}" draggable="true" title="ドラッグして順番を変更"><img src="${esc(publicUrl(w.image_path))}" alt=""><button type="button" class="button small danger-delete" data-delete="${w.id}" aria-label="この作品画像を削除">削除</button></div>`).join('')}</div></section><div class="form-actions dashboard-action-bar"><button class="button primary" type="submit">プロフィールを保存</button><button class="button" type="button" id="logout">ログアウト</button></div><div class="status" id="status"></div></form><section class="panel account-delete-panel"><h2>アカウントの削除</h2><p class="hint">退会すると、プロフィール・登録したロゴ作品・画像・ログインアカウントが削除されます。この操作は取り消せません。</p><button class="button account-delete-button" type="button" id="delete-account">アカウントを削除する</button><p class="status" id="delete-account-status" aria-live="polite"></p></section></main>`,user);
const logoInput=document.querySelector('[name=logos]');const avatarInput=document.querySelector('[name=avatar]');let pendingLogoFiles=[];const pendingPreview=document.getElementById('new-previews');const logoFeedback=document.getElementById('logo-upload-feedback');const avatarFeedback=document.getElementById('avatar-upload-feedback');const allowedImageTypes=['image/jpeg','image/png','image/webp'];const MAX_IMAGE_SIZE=1024*1024;function fileProblem(file,label){if(!allowedImageTypes.includes(file.type))return `${label}「${file.name}」は対応していない形式です。JPG・PNG・WebPを選択してください。`;if(file.size>MAX_IMAGE_SIZE)return `${label}「${file.name}」は${(file.size/1024/1024).toFixed(2)}MBあります。上限は1MBです。画像を圧縮してから再度選択してください。`;return '';}function renderPending(){pendingPreview.innerHTML=pendingLogoFiles.map((file,i)=>`<div class="work-tile pending-work-tile" draggable="true" data-pending="${i}" title="ドラッグして順番を変更"><img src="${URL.createObjectURL(file)}" alt="追加予定：${esc(file.name)}"><button type="button" class="button small" data-remove-pending="${i}">取り消す</button></div>`).join('');}avatarInput.addEventListener('change',()=>{avatarFeedback.textContent='';const file=avatarInput.files[0];if(!file)return;const problem=fileProblem(file,'プロフィール画像');if(problem){avatarFeedback.textContent=problem;avatarFeedback.classList.add('error');avatarInput.value='';return;}avatarFeedback.textContent='画像を選択しました。';avatarFeedback.classList.remove('error');});logoInput.addEventListener('change',()=>{const selected=[...logoInput.files];logoInput.value='';const valid=[];const problems=[];for(const file of selected){const problem=fileProblem(file,'作品画像');if(problem)problems.push(problem);else valid.push(file);}pendingLogoFiles.push(...valid);renderPending();logoFeedback.textContent=problems.length?problems.join(' '):(valid.length?`${valid.length}枚の画像を追加しました。`:'');logoFeedback.classList.toggle('error',problems.length>0);});pendingPreview.addEventListener('click',e=>{const b=e.target.closest('[data-remove-pending]');if(!b)return;pendingLogoFiles.splice(Number(b.dataset.removePending),1);renderPending();});
let dragItem=null;function enableReorder(container,selector,attribute){container.addEventListener('dragstart',e=>{const item=e.target.closest(selector);if(!item)return;dragItem=item;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','reorder');item.classList.add('is-dragging');});container.addEventListener('dragover',e=>{if(!dragItem)return;e.preventDefault();const target=e.target.closest(selector);if(!target||target===dragItem)return;const r=target.getBoundingClientRect();const after=(e.clientY-r.top)>r.height/2;target.parentNode.insertBefore(dragItem,after?target.nextSibling:target);});container.addEventListener('dragend',()=>{if(dragItem)dragItem.classList.remove('is-dragging');dragItem=null;});}const existingWorksEl=document.getElementById('existing-works');enableReorder(existingWorksEl,'[data-work]','data-work');enableReorder(pendingPreview,'[data-pending]','data-pending');
const contactTypeInputs=[...document.querySelectorAll('[name=primary_contact_type]')];const contactField=document.getElementById('contact-value');const contactLabel=document.getElementById('contact-value-label');const contactHint=document.getElementById('contact-value-hint');function syncContactField(){const type=contactTypeInputs.find(x=>x.checked)?.value||'instagram';const email=type==='email';contactField.type=email?'email':'url';contactField.placeholder=email?'name@example.com':'https://...';contactLabel.textContent=email?'連絡先メールアドレス':'連絡先URL';contactHint.textContent=email?'メールをメインの連絡先に選んだ場合のみ、このメールアドレスがプロフィールに表示されます。':'連絡先は任意です。入力した場合のみプロフィールに連絡ボタンが表示されます。';}contactTypeInputs.forEach(x=>x.addEventListener('change',syncContactField));syncContactField();
document.getElementById('existing-works').addEventListener('click',async e=>{const b=e.target.closest('[data-delete]');if(!b)return;if(!confirm('このロゴ作品を削除しますか？'))return;const wid=b.dataset.delete;const w=works.find(x=>x.id===wid);const {error}=await db.from('logo_works').delete().eq('id',wid);if(error){alert(error.message);return;}if(w)await db.storage.from(BUCKET).remove([w.image_path]);b.closest('[data-work]').remove();});
document.getElementById('logout').addEventListener('click',async()=>{await db.auth.signOut();location.href='index.html';});
document.getElementById('delete-account').addEventListener('click',async()=>{const status=document.getElementById('delete-account-status');if(!confirm('アカウントを削除します。プロフィール・ロゴ作品・画像・ログイン情報がすべて削除され、元に戻せません。続けますか？'))return;const confirmation=prompt('誤操作防止のため、削除 と入力してください。');if(confirmation!=='削除'){if(confirmation!==null)status.textContent='入力が一致しないため、削除を中止しました。';return;}const button=document.getElementById('delete-account');button.disabled=true;status.textContent='アカウントと登録データを削除しています…';const {data,error}=await db.functions.invoke('delete-account',{body:{}});if(error){button.disabled=false;status.textContent='削除できませんでした。時間をおいて再度お試しください。詳細：'+error.message;return;}const {error:signOutError}=await db.auth.signOut({scope:'local'});if(signOutError){console.warn('Local sign-out warning:',signOutError);}if(data?.cleanupWarning){alert('アカウントは削除されましたが、一部の保存画像の後片付けに失敗しました。管理者に連絡してください。');}else{alert('アカウントを削除しました。ご利用ありがとうございました。');}location.replace('index.html');});
document.getElementById('profile-form').addEventListener('submit',async e=>{e.preventDefault();const status=document.getElementById('status');status.textContent='保存しています…';const f=new FormData(e.target);const contactType=f.get('primary_contact_type')||'instagram';let contact=(f.get('primary_contact_value')||'').trim();if(!contact){contact=contactType==='instagram'?(f.get('instagram_url')||'').trim():contactType==='x'?(f.get('x_url')||'').trim():contactType==='custom'?(f.get('custom_link_url')||'').trim():'';}if(contact){if(contactType==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)){status.textContent='メールアドレスの形式を確認してください。';return;}if(contactType!=='email'&&!/^https:\/\//i.test(contact)){status.textContent='連絡先URLは https:// から入力してください。';return;}}if(contact&&contactType==='instagram'&&!f.get('instagram_url'))f.set('instagram_url',contact);if(contact&&contactType==='x'&&!f.get('x_url'))f.set('x_url',contact);if(contact&&contactType==='custom'&&!f.get('custom_link_url'))f.set('custom_link_url',contact);
const avatarFile=f.get('avatar');const allowedTypes=['image/jpeg','image/png','image/webp'];if(avatarFile&&avatarFile.size&&(!allowedTypes.includes(avatarFile.type)||avatarFile.size>1024*1024)){status.textContent='プロフィール画像の容量が上限を超えています。上限は1MBです。JPG・PNG・WebPで、1MB以内の画像を選択してください。';status.classList.add('error');return;}const newLogoFiles=[...pendingPreview.querySelectorAll('[data-pending]')].map(el=>pendingLogoFiles[Number(el.dataset.pending)]);if(newLogoFiles.some(file=>!allowedTypes.includes(file.type)||file.size>1024*1024)){status.textContent='作品画像の容量が上限を超えています。上限は1MBです。JPG・PNG・WebPで、1MB以内の画像を選択してください。';status.classList.add('error');return;}let avatarPath=d?.avatar_path||null;if(avatarFile&&avatarFile.size){const path=`${user.id}/avatar-${Date.now()}.${ext(avatarFile.name)}`;const up=await db.storage.from(BUCKET).upload(path,avatarFile,{upsert:true});if(up.error){status.textContent=up.error.message;return;}avatarPath=path;}
const payload={id:user.id,designer_name:f.get('designer_name').trim(),bio:f.get('bio').trim(),specialties:f.getAll('specialties'),gender:f.get('gender'),age_range:f.get('age_range'),avatar_path:avatarPath,instagram_url:f.get('instagram_url').trim()||null,x_url:f.get('x_url').trim()||null,custom_link_label:f.get('custom_link_label').trim()||null,custom_link_url:f.get('custom_link_url').trim()||null,primary_contact_type:contactType,primary_contact_value:contact,is_public:d?.is_public??false};
const {error}=await db.from('designers').upsert(payload,{onConflict:'id'});if(error){status.textContent=error.message;return;}
for(const file of newLogoFiles){const path=`${user.id}/works/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext(file.name)}`;const up=await db.storage.from(BUCKET).upload(path,file);if(up.error){status.textContent=up.error.message;return;}const ins=await db.from('logo_works').insert({designer_id:user.id,image_path:path,sort_order:works.length++});if(ins.error){status.textContent=ins.error.message;return;}}
const orderedExisting=[...existingWorksEl.querySelectorAll('[data-work]')];for(let i=0;i<orderedExisting.length;i++){const wid=orderedExisting[i].dataset.work;const {error:sortError}=await db.from('logo_works').update({sort_order:i}).eq('id',wid);if(sortError){status.textContent='作品の並び順を保存できませんでした：'+sortError.message;return;}}
const {count}=await db.from('logo_works').select('*',{count:'exact',head:true}).eq('designer_id',user.id);if(!count){status.textContent='ロゴ作品を最低1点登録してください。';return;}const {error:pubError}=await db.from('designers').update({is_public:true}).eq('id',user.id);if(pubError){status.textContent=pubError.message;return;}status.textContent='保存しました。公開プロフィールへ移動します。';location.href=url('profile',`&id=${encodeURIComponent(user.id)}&saved=1`);});}
function ext(name){const e=(name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'');return ['jpg','jpeg','png','webp','gif'].includes(e)?e:'jpg';}
(async()=>{
  if(page==='faq')return faqPage();
  if(!db){shell(`<main class="wrap section"><div class="empty">Supabaseに接続できません。接続設定を確認してください。</div></main>`);return;}
  // Supabaseがメール認証リンクのトークンを処理する時間を確保し、認証直後はマイページへ案内する。
  const authCallback = location.hash.includes('access_token=') || location.search.includes('code=') || location.hash.includes('error=');
  const session = await getSession();
  if(authCallback){
    if(session){location.replace(url('dashboard'));return;}
    const hashParams = new URLSearchParams(location.hash.replace(/^#/,''));
    const reason = hashParams.get('error_description') || hashParams.get('error');
    shell(`<main class="wrap section"><div class="panel"><h2>メール認証を完了できませんでした</h2><p class="hint">${esc(reason || '認証リンクの有効期限が切れている可能性があります。')}</p><a class="button primary" href="${url('login')}">ログイン画面へ</a></div></main>`);return;
  }
  if(page==='home')return home();
  if(page==='profile')return profile();
  if(page==='register'||page==='login'){
    if(session){location.replace(url('dashboard'));return;}
    return authForm(page);
  }
  if(page==='dashboard')return dashboard();
  shell(`<main class="wrap section"><div class="empty">ページが見つかりません。</div></main>`);
})();
