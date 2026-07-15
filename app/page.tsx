"use client";

import { useEffect, useMemo, useState } from "react";

const categories = [
  { id: "01_城市纪实", label: "城市纪实", en: "Urban Documentary" },
  { id: "02_极简超现实", label: "极简超现实", en: "Minimal Surrealism" },
  { id: "03_编辑插画", label: "编辑插画", en: "Editorial Illustration" },
  { id: "04_3D材质实验", label: "3D 材质实验", en: "Material Studies" },
  { id: "05_混合媒介拼贴", label: "混合媒介拼贴", en: "Mixed Media" },
];

const files = [
  "01_morning_crosswalk","02_last_subway","03_rain_shared_awning","04_bookstore_gap","05_coffee_two_cups","06_city_balconies","07_dawn_bus_stop","08_weekend_market","09_laundry_room","10_after_work_elevator",
  "11_red_thread_city","12_two_chairs","13_parallel_shadows","14_matching_windows","15_train_tracks_merge","16_puzzle_without_heart","17_two_rivers","18_constellation_pair","19_soundwave_bridge","20_magnetic_pebbles",
  "21_verified_portrait_f","22_verified_portrait_m","23_dual_portrait","24_honest_profile","25_clear_glass","26_safety_light","27_human_matchmaker","28_checkmark_architecture","29_open_door","30_no_masks",
  "31_fast_train_slow_glance","32_one_stop_closer","33_calendar_opening","34_search_beam","35_shortest_path","36_elevator_numbers","37_hourglass_meet","38_taxi_arrival","39_weekday_lunch","40_signal_green",
  "41_two_bowls_home","42_shared_umbrella_future","43_grocery_note","44_hospital_corridor","45_old_age_projection","46_weekend_hike","47_pet_walk","48_cooking_together","49_homeward_lights","50_future_table",
];

const works = files.map((file, index) => {
  const category = categories[Math.floor(index / 10)];
  return {
    id: index + 1,
    file,
    category: category.id,
    label: category.label,
    src: `works/${category.id}/${file}_integrated.webp`,
  };
});

const featured = [0, 11, 22, 33, 40, 45];

export default function Home() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<number | null>(null);
  const filtered = useMemo(() => filter === "all" ? works : works.filter(w => w.category === filter), [filter]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (active === null) return;
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((active + 1) % works.length);
      if (e.key === "ArrowLeft") setActive((active - 1 + works.length) % works.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <main>
      <nav className="nav">
        <a className="wordmark" href="#top">AIGC VISUAL <i>×</i> ZHENAI</a>
        <div className="navlinks">
          <a href="#case">项目</a><a href="#gallery">作品</a><a href="#video">视频</a><a href="#about">关于</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span /> AIGC VISUAL DESIGN PORTFOLIO · 2026</div>
          <h1>让合适的人，<br/><em>更快相遇。</em></h1>
          <p>面向珍爱网品牌视觉设计岗位的专项作品集。以“认真、真实、可靠、陪伴”为核心，将品牌洞察转化为五套可扩展的 AIGC 户外传播系统。</p>
          <div className="hero-actions"><a className="primary" href="#case">查看完整案例</a><a href="#video">视频作品预留区 ↘</a></div>
        </div>
        <div className="hero-visual">
          <img src="hero-no-text.webp" alt="冬日清晨，两位都市青年在公交站自然相遇" />
          <span className="frame-note top">SELECTED WORK · 01</span>
          <span className="frame-note bottom">21:9 OUTDOOR CAMPAIGN</span>
        </div>
        <div className="hero-context" aria-label="项目概要">
          <div><small>PROJECT</small><b>珍爱网品牌海报</b></div>
          <div><small>ROLE</small><b>策略 · 视觉 · AIGC</b></div>
          <div><small>DELIVERABLE</small><b>5 系列 / 50 张</b></div>
        </div>
      </header>

      <section className="metrics">
        <div><b>50</b><span>原创海报</span></div><div><b>05</b><span>视觉系统</span></div><div><b>21:9</b><span>户外大屏比例</span></div><div><b>01</b><span>品牌专项提案</span></div>
      </section>

      <section className="case section" id="case">
        <div className="section-kicker">01 / CASE STUDY</div>
        <div className="case-head">
          <h2>为“认真恋爱”<br/>建立新的视觉记忆</h2>
          <div className="case-intro"><p>竞品常落在“婚礼浪漫”或“功能效率”两端。我的策略是让珍爱网占据中间地带：认真但不沉重，可靠但不机构化，高效但不功利。</p><p>创意不使用玫瑰、爱心、婚纱与戒指，而从真实城市、生活陪伴和“两个个体逐渐靠近”的关系隐喻出发。</p></div>
        </div>
        <div className="strategy-grid">
          <article><span>01</span><h3>品牌命题</h3><p>让合适的人，更快相遇</p></article>
          <article><span>02</span><h3>目标人群</h3><p>25–38 岁城市单身人群</p></article>
          <article><span>03</span><h3>传播场景</h3><p>城市大屏 · 商圈 LED · 地铁横屏</p></article>
          <article><span>04</span><h3>创作方法</h3><p>洞察矩阵 · Prompt 系统 · 批量质检</p></article>
        </div>
      </section>

      <section className="featured section">
        <div className="section-kicker">02 / SELECTED WORKS</div>
        <div className="section-title"><h2>五种语言，<br/>一个品牌内核</h2><p>从真实纪实到材质实验，每套视觉系统都围绕同一组品牌价值展开，同时适配不同媒介与人群触点。</p></div>
        <div className="feature-grid">
          {featured.map((i, k) => <button key={i} className={`feature f${k+1}`} onClick={() => setActive(i)}><img src={works[i].src} alt={`${works[i].label}海报`} /><span>{String(k+1).padStart(2,"0")} · {works[i].label}</span></button>)}
        </div>
      </section>

      <section className="process section">
        <div className="section-kicker">03 / AIGC WORKFLOW</div>
        <div className="process-row">
          {[['DISCOVER','竞品调研','拆解婚恋与社交品牌的视觉表达，寻找珍爱网的差异化位置。'],['DEFINE','创意矩阵','用 5 种风格 × 10 个场景建立可扩展的视觉系统。'],['GENERATE','原生带字','让画面、品牌名与主标题在同一次生成中完成。'],['CURATE','筛选质检','检查中文准确性、户外可读性、系列差异与品牌一致性。']].map((x,i)=><article key={x[0]}><i>{String(i+1).padStart(2,'0')}</i><small>{x[0]}</small><h3>{x[1]}</h3><p>{x[2]}</p></article>)}
        </div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-kicker">04 / COMPLETE GALLERY</div>
        <div className="gallery-head"><div><h2>完整海报库</h2><p>点击作品进入沉浸式大图浏览，支持键盘左右切换。</p></div><strong>{String(filtered.length).padStart(2,'0')} / 50</strong></div>
        <div className="filters">
          <button className={filter==='all'?'active':''} onClick={()=>setFilter('all')}>全部 <sup>50</sup></button>
          {categories.map(c=><button key={c.id} className={filter===c.id?'active':''} onClick={()=>setFilter(c.id)}>{c.label} <sup>10</sup></button>)}
        </div>
        <div className="works-grid">
          {filtered.map(w=><button className="work" key={w.id} onClick={()=>setActive(w.id-1)}><img loading="lazy" src={w.src} alt={`${w.label}海报 ${w.id}`} /><span><b>{String(w.id).padStart(2,'0')}</b>{w.label}</span></button>)}
        </div>
      </section>

      <section className="video section" id="video">
        <div className="video-copy"><div className="section-kicker">05 / MOTION WORK</div><h2>视频作品<br/><em>即将加入</em></h2><p>这里为你的 AIGC 视频作品预留完整展示位。后续只需放入视频文件，即可显示封面、播放控件、项目简介与制作分工。</p><div className="video-spec"><span>建议格式 MP4 / WebM</span><span>建议比例 16:9</span><span>支持全屏播放</span></div></div>
        <div className="video-stage"><div className="play">▶</div><b>VIDEO CASE STUDY</b><span>Reserved for your next work</span><small>将视频文件命名为 portfolio-film.mp4<br/>放入 public/video/ 即可接入</small></div>
      </section>

      <section className="about section" id="about">
        <div className="section-kicker">06 / ABOUT THIS PORTFOLIO</div>
        <div className="about-grid"><h2>不仅会生成，<br/>更懂得为什么这样设计。</h2><div><p>这套作品集展示的是从品牌理解、创意策略、视觉系统定义到规模化产出的完整能力。我希望加入珍爱网，用 AIGC 提升创意探索速度，同时守住品牌表达与商业成片的质量。</p><div className="skills"><span>品牌视觉</span><span>AIGC 生图</span><span>Prompt Engineering</span><span>户外广告</span><span>商业成片</span><span>视频创作</span></div></div></div>
      </section>

      <footer><div className="wordmark">AIGC VISUAL <i>×</i> ZHENAI</div><p>Candidate Portfolio · Designed for Zhenai.com</p><a href="#top">回到顶部 ↑</a></footer>

      {active !== null && <div className="lightbox" onClick={()=>setActive(null)}><button className="close" aria-label="关闭">×</button><button className="prev" onClick={e=>{e.stopPropagation();setActive((active-1+works.length)%works.length)}}>←</button><div className="lightbox-inner" onClick={e=>e.stopPropagation()}><img src={works[active].src} alt="海报大图"/><div><b>{String(active+1).padStart(2,'0')} / 50</b><span>{works[active].label}</span></div></div><button className="next" onClick={e=>{e.stopPropagation();setActive((active+1)%works.length)}}>→</button></div>}
    </main>
  );
}
