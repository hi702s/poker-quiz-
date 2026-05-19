import { useState } from "react";

const SUITS = { s: "♠", h: "♥", d: "♦", c: "♣" };
const RED_SUITS = ["h", "d"];
const LEVEL_COLOR = { "初級": "#4ade80", "中級": "#facc15", "上級": "#f87171" };
const STREET_COLOR = { "プリフロップ": "#818cf8", "フロップ": "#34d399", "ターン": "#fbbf24", "リバー": "#f87171" };

const SEATS = {
  UTG: { x: 20, y: 14 },
  HJ:  { x: 50, y: 6  },
  CO:  { x: 80, y: 14 },
  BTN: { x: 88, y: 52 },
  SB:  { x: 68, y: 86 },
  BB:  { x: 32, y: 86 },
};

function Card({ rank, suit, size = "md" }) {
  const s = { sm: [34, 48, 11], md: [44, 62, 14], lg: [52, 72, 17] }[size];
  const isRed = RED_SUITS.includes(suit);
  return (
    <div style={{
      width: s[0], height: s[1], borderRadius: 5,
      background: "linear-gradient(145deg,#faf6e8,#ede8d0)",
      border: "1.5px solid #c8b87a",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      color: isRed ? "#c0392b" : "#111",
      fontFamily: "Georgia,serif", fontWeight: "bold", fontSize: s[2],
      flexShrink: 0, boxShadow: "1px 2px 6px rgba(0,0,0,0.5)",
    }}>
      <span style={{ lineHeight: 1 }}>{rank}</span>
      <span style={{ lineHeight: 1, fontSize: s[2] + 2 }}>{SUITS[suit]}</span>
    </div>
  );
}

function PokerTable({ heroPos, villains = [], board = [] }) {
  const allPos = Object.keys(SEATS);
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 440, margin: "0 auto 10px" }}>
      <svg viewBox="0 0 440 220" style={{ width: "100%", display: "block" }}>
        <defs>
          <radialGradient id="felt2" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#1a6b30" />
            <stop offset="70%" stopColor="#145525" />
            <stop offset="100%" stopColor="#0e3d1b" />
          </radialGradient>
          <radialGradient id="feltSheen2" cx="40%" cy="35%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
          <filter id="cs2">
            <feDropShadow dx="1" dy="2" stdDeviation="2" floodOpacity="0.5" />
          </filter>
          <filter id="glow2">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Shadow */}
        <ellipse cx="222" cy="117" rx="196" ry="96" fill="rgba(0,0,0,0.45)" />
        {/* Rail */}
        <ellipse cx="220" cy="112" rx="192" ry="92" fill="#5a3010" />
        <ellipse cx="220" cy="112" rx="180" ry="83" fill="#3d2008" />
        {/* Felt */}
        <ellipse cx="220" cy="112" rx="172" ry="76" fill="url(#felt2)" />
        <ellipse cx="220" cy="112" rx="172" ry="76" fill="url(#feltSheen2)" />
        {/* Inner ring */}
        <ellipse cx="220" cy="112" rx="138" ry="58" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />

        {/* Community cards */}
        {board.length > 0 && (() => {
          const cw = 28, ch = 40, gap = 4;
          const total = board.length * cw + (board.length - 1) * gap;
          const sx = 220 - total / 2;
          return board.map((c, i) => {
            const x = sx + i * (cw + gap);
            const isRed = RED_SUITS.includes(c.suit);
            return (
              <g key={i} filter="url(#cs2)">
                <rect x={x} y={92} width={cw} height={ch} rx="3" fill="#f8f4e6" stroke="#c8b87a" strokeWidth="1" />
                <text x={x + cw/2} y={107} textAnchor="middle" fontSize="9.5" fontFamily="Georgia,serif" fontWeight="bold" fill={isRed ? "#c0392b" : "#111"}>{c.rank}</text>
                <text x={x + cw/2} y={120} textAnchor="middle" fontSize="11" fontFamily="Georgia,serif" fill={isRed ? "#c0392b" : "#111"}>{SUITS[c.suit]}</text>
              </g>
            );
          });
        })()}
        {board.length === 0 && (
          <text x="220" y="117" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.12)" letterSpacing="3" fontFamily="Georgia,serif">PREFLOP</text>
        )}

        {/* Seats */}
        {allPos.map(pos => {
          const sp = SEATS[pos];
          const cx = sp.x / 100 * 440;
          const cy = sp.y / 100 * 220;
          const isHero = pos === heroPos;
          const villain = villains.find(v => v.pos === pos);
          const isVillain = !!villain;
          const r = isHero ? 17 : 14;
          const fillColor = isHero ? "#c8900a" : isVillain ? "#8a1010" : "#0e2a1e";
          const strokeColor = isHero ? "#f0c030" : isVillain ? "#e05050" : "#1a4a2a";

          // label offset direction from center (220,112)
          const dx = cx - 220, dy = cy - 112;
          const dist = Math.sqrt(dx*dx + dy*dy) || 1;
          const lx = cx + (dx/dist) * 26;
          const ly = cy + (dy/dist) * 22;

          return (
            <g key={pos}>
              {isHero && <circle cx={cx} cy={cy} r={r+5} fill="rgba(200,144,10,0.18)" filter="url(#glow2)" />}
              <circle cx={cx} cy={cy} r={r} fill={fillColor} stroke={strokeColor} strokeWidth={isHero ? 2 : 1.5} />
              <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize={isHero ? 7.5 : 6.5} fill={isHero ? "#fff8e0" : isVillain ? "#ffb0b0" : "#4a8a6a"} fontFamily="Georgia,serif" fontWeight="bold">{pos}</text>
              {isHero && <text x={cx} y={cy + r + 11} textAnchor="middle" fontSize="6.5" fill="#f0c030" fontFamily="Georgia,serif">YOU</text>}
              {isVillain && villain.action && (
                <g>
                  <rect x={lx-30} y={ly-7} width="60" height="13" rx="3" fill="rgba(50,5,5,0.9)" stroke="#5a1010" strokeWidth="0.5" />
                  <text x={lx} y={ly+3} textAnchor="middle" fontSize="6" fill="#ff9999" fontFamily="Georgia,serif">{villain.action}</text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const questions = [
  // ── PREFLOP (4問) ──
  {
    id:1, level:"初級", street:"プリフロップ", stage:"アーリーステージ（100BB）",
    description:"全員フォールドでBTNからあなたのターン。SB・BBが残っている。スタック100BB。ハンドはAQo。",
    heroPos:"BTN", heroStack:"100BB", pot:"1.5BB", board:[],
    holeCards:[{rank:"A",suit:"s"},{rank:"Q",suit:"h"}],
    villains:[{pos:"SB",action:"未アクション"},{pos:"BB",action:"未アクション"}],
    options:[
      {label:"リンプ（コール 1BB）",emoji:"😴",value:"limp"},
      {label:"オープン 2.5BB",emoji:"✅",value:"raise"},
      {label:"ミニレイズ（2BB）",emoji:"📈",value:"min"},
      {label:"フォールド",emoji:"🗂️",value:"fold"},
    ],
    correct:"raise",
    explanations:{
      raise:{verdict:"✅ 正解！",text:"BTNからAQoは2.2〜2.5BBのオープンレイズが標準。BTNはポジション最強でSB/BBのみが相手。AQoはトップ10%ハンドで明確なバリュー。"},
      min:{verdict:"🔶 準最適",text:"2BBはブラインドに良いオッズを与えすぎる。2.2〜2.5BBの方がフォールドエクイティが高くEV高い。"},
      limp:{verdict:"❌ 不正解",text:"AQoでリンプはBTNでは完全にNG。BTNからはオープンかフォールドの二択。"},
      fold:{verdict:"❌ 論外",text:"AQoをポジション最強のBTNからフォールドは大きなEV損失。"},
    }
  },
  {
    id:2, level:"初級", street:"プリフロップ", stage:"アーリーステージ（80BB）",
    description:"UTGがオープン2.5BB、全員フォールド。あなたはBBでKQo。UTGはタイトなプレイヤー。BB割引（追加コスト1BB）あり。",
    heroPos:"BB", heroStack:"80BB", pot:"3.5BB", board:[],
    holeCards:[{rank:"K",suit:"h"},{rank:"Q",suit:"c"}],
    villains:[{pos:"UTG",action:"オープン 2.5BB"}],
    options:[
      {label:"コール（BB割引）",emoji:"📞",value:"call"},
      {label:"3ベット（8BB）",emoji:"⬆️",value:"3bet"},
      {label:"フォールド",emoji:"🗂️",value:"fold"},
    ],
    correct:"call",
    explanations:{
      call:{verdict:"✅ 正解！",text:"BB割引（追加1BBのみ）でKQoはコール価値あり。OOPなのでフロップで慎重に判断する。タイトUTGへの3ベットはエクイティ的に危険。"},
      "3bet":{verdict:"⚠️ ハイリスク",text:"KQoでタイトUTGに3ベットはQQ+/AK中心のレンジに対してエクイティ不利。"},
      fold:{verdict:"❌ 不正解",text:"KQoをBB割引ありでフォールドは弱すぎる。追加1BBでフロップを見る価値は十分にある。"},
    }
  },
  {
    id:3, level:"中級", street:"プリフロップ", stage:"ミドルステージ（22BB）",
    description:"全員フォールドでCOからオールイン（20BB）。アグレッシブプレイヤー、広いレンジでプッシュしてくる。あなたはBTN、スタック22BB、ハンドは77。",
    heroPos:"BTN", heroStack:"22BB", pot:"21.5BB", board:[],
    holeCards:[{rank:"7",suit:"s"},{rank:"7",suit:"d"}],
    villains:[{pos:"CO",action:"オールイン 20BB"}],
    options:[
      {label:"コール（オールイン）",emoji:"📞",value:"call"},
      {label:"フォールド",emoji:"🗂️",value:"fold"},
    ],
    correct:"call",
    explanations:{
      call:{verdict:"✅ 正解！",text:"アグレッシブCOのプッシュレンジ（A2s+/K7s+/Q9s+など）に対して77のエクイティは約52%。必要オッズ約31%を大きく上回りコールが正解。"},
      fold:{verdict:"❌ 不正解",text:"広いレンジへの77フォールドはオッズ的に間違い。エクイティ52% > 必要オッズ31%。"},
    }
  },
  {
    id:4, level:"上級", street:"プリフロップ", stage:"ミドルステージ（40BB）",
    description:"UTGがオープン2.5BB、HJがコール。あなたはBTNでスタック40BB、ハンドはJJ。3wayポットになる可能性。アクションは？",
    heroPos:"BTN", heroStack:"40BB", pot:"6.5BB", board:[],
    holeCards:[{rank:"J",suit:"s"},{rank:"J",suit:"c"}],
    villains:[{pos:"UTG",action:"オープン 2.5BB"},{pos:"HJ",action:"コール"}],
    options:[
      {label:"コール（3way）",emoji:"📞",value:"call"},
      {label:"3ベット（9BB）",emoji:"⬆️",value:"3bet"},
      {label:"フォールド",emoji:"🗂️",value:"fold"},
    ],
    correct:"3bet",
    explanations:{
      "3bet":{verdict:"✅ 正解！",text:"JJはスクイーズ気味の3ベットが最善。①3wayはJJに不利なスポットが増える②ヘッズアップに絞ってポジション優位を最大化③コールだとオーバーカードフロップで判断が複雑。"},
      call:{verdict:"❌ 準最適",text:"3wayコールはAやKのオーバーカードフロップで判断が難しい。2つの強いレンジがいるポットで3ベットして整理する方が高EV。"},
      fold:{verdict:"❌ 論外",text:"JJをBTNからフォールドはあり得ない。"},
    }
  },
  // ── FLOP (4問) ──
  {
    id:5, level:"初級", street:"フロップ", stage:"ミドルステージ（50BB）",
    description:"あなたはBTNでAKsをオープン2.5BB、BBがコール。フロップA♠7♥2♣（ドライレインボー）。BBがチェック。ポット5.5BB。",
    heroPos:"BTN", heroStack:"50BB", pot:"5.5BB",
    board:[{rank:"A",suit:"s"},{rank:"7",suit:"h"},{rank:"2",suit:"c"}],
    holeCards:[{rank:"A",suit:"d"},{rank:"K",suit:"d"}],
    villains:[{pos:"BB",action:"チェック"}],
    options:[
      {label:"小ベット（2BB・約33%）",emoji:"💰",value:"small"},
      {label:"大ベット（4BB・75%）",emoji:"💰💰",value:"big"},
      {label:"チェックバック",emoji:"✋",value:"check"},
    ],
    correct:"small",
    explanations:{
      small:{verdict:"✅ 正解！",text:"A72ドライボードはBTNのレンジ全体で小ベット（25〜40%）が最適。バリュー/ブラフ両方を小ベットで広くカバーでき、BBのコールレンジ（7X/2X）からバリューが取れる。"},
      big:{verdict:"🔶 準最適",text:"75%ベットは理論上使えるが、ドライボードでは小ベットの方がレンジ全体で高EV。コールレンジを絞りすぎる。"},
      check:{verdict:"❌ 機会損失",text:"AKTPTPでチェックバックは弱すぎる。BBのレンジには7X/2X/ポケットペアが多く、ベットしてバリューを取るべき。"},
    }
  },
  {
    id:6, level:"初級", street:"フロップ", stage:"ミドルステージ（45BB）",
    description:"COがオープン2.5BB、あなたはBBでコール。フロップJ♠8♦5♣（レインボー）。あなたはAKo（ノーペア・ノードロー）。COが5BB（75%ポット）CBをしてきた。ポット6.5BB。",
    heroPos:"BB", heroStack:"45BB", pot:"6.5BB",
    board:[{rank:"J",suit:"s"},{rank:"8",suit:"d"},{rank:"5",suit:"c"}],
    holeCards:[{rank:"A",suit:"h"},{rank:"K",suit:"c"}],
    villains:[{pos:"CO",action:"CB 5BB"}],
    options:[
      {label:"コール",emoji:"📞",value:"call"},
      {label:"チェックレイズ（15BB）",emoji:"⬆️",value:"cr"},
      {label:"フォールド",emoji:"🗂️",value:"fold"},
    ],
    correct:"fold",
    explanations:{
      fold:{verdict:"✅ 正解！",text:"AKoはJ85でヒットゼロ。6アウツ（AとK各3枚）でエクイティ約24%。コールに必要な最低33%を下回り、OOPの不利も重なる。フォールドが最善。"},
      call:{verdict:"❌ 不正解",text:"オーバーカード2枚だけでOOPコールはドネーション。ランナーランナー期待は非現実的。"},
      cr:{verdict:"❌ 不正解",text:"ヒットゼロのブラフCRはフォールドエクイティが低い。COはJX/セット/ドローを多く持つ。"},
    }
  },
  {
    id:7, level:"中級", street:"フロップ", stage:"ミドルステージ（50BB）",
    description:"BTNがオープン2.5BB、あなたはBBでコール。フロップT♥8♥6♠。あなたは9♥7♥（フラッシュドロー＋オープンエンドのコンボドロー！）。チェックするとBTNが5BB（75%ポット）ベット。ポット6.5BB。",
    heroPos:"BB", heroStack:"50BB", pot:"6.5BB",
    board:[{rank:"T",suit:"h"},{rank:"8",suit:"h"},{rank:"6",suit:"s"}],
    holeCards:[{rank:"9",suit:"h"},{rank:"7",suit:"h"}],
    villains:[{pos:"BTN",action:"ベット 5BB"}],
    options:[
      {label:"コール",emoji:"📞",value:"call"},
      {label:"チェックレイズ（15BB）",emoji:"🔥",value:"cr"},
      {label:"フォールド",emoji:"🗂️",value:"fold"},
    ],
    correct:"cr",
    explanations:{
      cr:{verdict:"✅ 正解！（セミブラフCR）",text:"97hhはT86h上でモンスタードロー。フラッシュ9アウツ＋ストレート6アウツで実質約15アウツ、エクイティ約54%！フォールドエクイティ＋高エクイティの二刀流で最高EV。教科書的なCRスポット。"},
      call:{verdict:"🔶 準最適",text:"コールも悪くないがOOPはターンで判断が複雑に。今CRでポットを大きくしてフォールドエクイティを得る方が長期EVが高い。"},
      fold:{verdict:"❌ 大間違い",text:"15アウツのモンスタードローをフォールドはEV大損失。"},
    }
  },
  {
    id:8, level:"上級", street:"フロップ", stage:"ミドルステージ（60BB）",
    description:"COがオープン2.5BB、HJコール、BTNコール。3wayポット。フロップK♦Q♠J♣（ウェットボード）。あなたはHJでATo（ナッツストレート！）。COチェック、あなたのアクション。ポット8.5BB。",
    heroPos:"HJ", heroStack:"60BB", pot:"8.5BB",
    board:[{rank:"K",suit:"d"},{rank:"Q",suit:"s"},{rank:"J",suit:"c"}],
    holeCards:[{rank:"A",suit:"h"},{rank:"T",suit:"h"}],
    villains:[{pos:"CO",action:"チェック"},{pos:"BTN",action:"未アクション"}],
    options:[
      {label:"チェック（スロープレー）",emoji:"✋",value:"check"},
      {label:"小ベット（3BB・35%）",emoji:"💰",value:"small"},
      {label:"大ベット（6BB・70%）",emoji:"🔥",value:"big"},
    ],
    correct:"big",
    explanations:{
      big:{verdict:"✅ 正解！（ナッツは大ベット）",text:"KQJフロップのナッツ（AT）は大ベットが正解。①ウェットボードでドロー（T9/98/AXなど）が多くコールしてくれる②3wayで誰かが2番手ハンドを持つ確率が高い③スロープレーはターンにTやAが来てナッツが消える危険。ナッツは今すぐ取り立てる。"},
      small:{verdict:"🔶 弱すぎる",text:"小ベットはドローに良いオッズを与えすぎる。ナッツの3wayポットは大ベットが正しい。"},
      check:{verdict:"❌ 危険なスロープレー",text:"ウェットボードでのスロープレーはターンに誰かが良いカードを引くリスクが大きい。3人のうち誰かは強いハンドで今コールしてくれる。"},
    }
  },
  // ── TURN (2問) ──
  {
    id:9, level:"中級", street:"ターン", stage:"ミドルステージ（40BB）",
    description:"あなたはBTNでオープン、BBがコール。フロップK♣7♦2♠でCBをBBがコール。ターンT♥。BBがいきなりドンクベット12BB（ポット15BB）。あなたはKQs（トップペア2ndキッカー）。スタック40BB残。",
    heroPos:"BTN", heroStack:"40BB", pot:"15BB",
    board:[{rank:"K",suit:"c"},{rank:"7",suit:"d"},{rank:"2",suit:"s"},{rank:"T",suit:"h"}],
    holeCards:[{rank:"K",suit:"h"},{rank:"Q",suit:"d"}],
    villains:[{pos:"BB",action:"ドンク 12BB"}],
    options:[
      {label:"コール",emoji:"📞",value:"call"},
      {label:"レイズ（30BB）",emoji:"⬆️",value:"raise"},
      {label:"フォールド",emoji:"🗂️",value:"fold"},
    ],
    correct:"call",
    explanations:{
      call:{verdict:"✅ 正解！",text:"KQでBBのドンクにコール。ドンクレンジはKT/2P/ブラフが混在。KQは強いがKK/KT/セットに負けるためレイズは過剰。コールしてリバーを見て判断が最善。"},
      raise:{verdict:"❌ 過剰",text:"KQでドンクにレイズするとKK/KT/2P/セット等に対してスタックを失うリスクが高い。"},
      fold:{verdict:"❌ 弱すぎ",text:"KQ（TPTK相当）をフォールドは完全に弱すぎる。相手のドンクにはブラフも多く、コールに十分なエクイティがある。"},
    }
  },
  {
    id:10, level:"上級", street:"ターン", stage:"ミドルステージ（35BB）",
    description:"あなたはCO、BTNがコール。フロップQ♠J♣4♥でベット→コールされた。ターン2♠（スペードフラッシュドロー完成）。あなたはQJo（2ペア！）。BTNがチェック。ポット12BB、スタック35BB。",
    heroPos:"CO", heroStack:"35BB", pot:"12BB",
    board:[{rank:"Q",suit:"s"},{rank:"J",suit:"c"},{rank:"4",suit:"h"},{rank:"2",suit:"s"}],
    holeCards:[{rank:"Q",suit:"h"},{rank:"J",suit:"h"}],
    villains:[{pos:"BTN",action:"チェック"}],
    options:[
      {label:"大ベット（10BB・83%）",emoji:"🔥",value:"big"},
      {label:"小ベット（5BB・41%）",emoji:"💰",value:"small"},
      {label:"チェック（スロープレー）",emoji:"✋",value:"check"},
    ],
    correct:"big",
    explanations:{
      big:{verdict:"✅ 正解！",text:"QJの2ペアは強いが、スペードターンでフラッシュドロー（XXs）がいる。大ベット（70〜100%ポット）でドローに正しいオッズを拒否することが最重要。リバーにスペードが来ると判断が極めて難しくなるので今取り立てる。"},
      small:{verdict:"❌ 不十分",text:"小ベットはスペードドロー（エクイティ約20%）に有利なオッズを与えてしまう。大ベットで正しいオッズを拒否すべきスポット。"},
      check:{verdict:"❌ 危険なスロープレー",text:"スペードボードでのスロープレーは危険。リバーでスペードが来た時にブラフ/バリューの判断が困難になる。"},
    }
  },
  // ── RIVER (2問) ──
  {
    id:11, level:"中級", street:"リバー", stage:"ミドルステージ（30BB）",
    description:"あなたはBB。COからCBをフロップ・ターンとコール。リバーK♦。ボードJ♠9♣4♥7♦K♦。あなたは5♣5♦（ポケット5—完全ノーヒット）。COがリバーで18BB（約80%ポット）大ベット。スタック30BB残。",
    heroPos:"BB", heroStack:"30BB", pot:"22BB",
    board:[{rank:"J",suit:"s"},{rank:"9",suit:"c"},{rank:"4",suit:"h"},{rank:"7",suit:"d"},{rank:"K",suit:"d"}],
    holeCards:[{rank:"5",suit:"c"},{rank:"5",suit:"d"}],
    villains:[{pos:"CO",action:"ベット 18BB"}],
    options:[
      {label:"コール（ブラフキャッチ）",emoji:"🎣",value:"call"},
      {label:"フォールド",emoji:"🗂️",value:"fold"},
      {label:"レイズ（ブラフ）",emoji:"😈",value:"raise"},
    ],
    correct:"fold",
    explanations:{
      fold:{verdict:"✅ 正解！",text:"55はJ974Kボードで何も絡まない。エクイティほぼ0%。コールに必要な最低エクイティ約31%を大幅に下回る。ブロッカーもなく潔くフォールド。"},
      call:{verdict:"❌ 不正解",text:"55でブラフキャッチはブロッカーなし・エクイティなしで正当化できない。相手のバリューレンジ（KX/JX/ストレート）が広すぎる。"},
      raise:{verdict:"❌ 最悪",text:"ヒットゼロでリバーレイズブラフは最悪。ナッツブロッカーなしで相手は降りない。"},
    }
  },
  {
    id:12, level:"上級", street:"リバー", stage:"ミドルステージ（35BB）",
    description:"あなたはBTN。COとヘッズアップ。リバーまで来てボードはA♣K♠Q♥J♦T♣（ボード全体がストレート！）。あなたのハンドはJ♠9♣（Jハイストレート）。COがチェック。ポット20BB、スタック35BB残。",
    heroPos:"BTN", heroStack:"35BB", pot:"20BB",
    board:[{rank:"A",suit:"c"},{rank:"K",suit:"s"},{rank:"Q",suit:"h"},{rank:"J",suit:"d"},{rank:"T",suit:"c"}],
    holeCards:[{rank:"J",suit:"s"},{rank:"9",suit:"c"}],
    villains:[{pos:"CO",action:"チェック"}],
    options:[
      {label:"大ベット（20BB・100%）",emoji:"💰",value:"big"},
      {label:"小ベット（7BB・35%）",emoji:"💸",value:"small"},
      {label:"チェックバック",emoji:"✋",value:"check"},
    ],
    correct:"check",
    explanations:{
      check:{verdict:"✅ 正解！（チェックバック）",text:"AKQJTボードは全員にストレートがある特殊なテクスチャ。J9はストレートを持つがKQ（ブロードウェイ上位）には負ける。ベットしてもKQより弱いハンドはフォールドし、KQだけがコール/レイズ→負ける時だけコールされる構造。チェックバックでショーダウンバリューを保全が正解。"},
      big:{verdict:"❌ バリュー薄",text:"大ベットするとKQ（あなたに勝つナッツ）だけが続く。典型的な『勝てる時は降りられ、負ける時だけコールされる』スポット。"},
      small:{verdict:"❌ 同じ理由でNG",text:"サイズを変えても構造は同じ。KQ以外は降り、KQはコール/レイズしてくる。チェックバックが唯一の正解。"},
    }
  },
];

export default function PokerQuiz() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState([]);
  const [done, setDone] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const q = questions[idx];

  function pick(val) {
    if (selected) return;
    setSelected(val);
    const ok = val === q.correct;
    if (ok) setScore(s => s + 1);
    setResults(r => [...r, { ok, level: q.level, street: q.street }]);
  }

  function next() {
    if (idx + 1 >= questions.length) { setDone(true); return; }
    setIdx(i => i + 1);
    setSelected(null);
  }

  function restart() {
    setIdx(0); setSelected(null); setScore(0);
    setResults([]); setDone(false); setShowReview(false);
  }

  const pct = Math.round((score / questions.length) * 100);
  const msg = pct === 100 ? "🏆 パーフェクト！プロ級！" : pct >= 80 ? "🔥 素晴らしい判断力！" : pct >= 60 ? "📈 良い調子！あとひと押し" : pct >= 40 ? "📚 基礎を固めよう" : "🎓 理論から学び直そう";

  return (
    <div style={{ minHeight:"100vh", background:"radial-gradient(ellipse at 30% 0%,#0e2818 0%,#060d12 55%,#030608 100%)", fontFamily:"Georgia,'Times New Roman',serif", color:"#e0d4b8" }}>

      {/* Header */}
      <div style={{ borderBottom:"1px solid #1a3a22", padding:"13px 18px", background:"rgba(4,12,8,0.9)", backdropFilter:"blur(8px)", position:"sticky", top:0, zIndex:20 }}>
        <div style={{ maxWidth:520, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontSize:9, letterSpacing:3, color:"#3a8a4a", marginBottom:2 }}>TOURNAMENT POKER</div>
            <div style={{ fontSize:17, fontWeight:"bold", color:"#c8a030", letterSpacing:1 }}>♠ 実戦判断クイズ</div>
          </div>
          {!done && (
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:9, color:"#5a6a4a", letterSpacing:2 }}>QUESTION</div>
              <div style={{ fontSize:20, color:"#c8a030" }}>{idx+1}<span style={{ fontSize:12, color:"#4a4a2a" }}>/{questions.length}</span></div>
            </div>
          )}
        </div>
      </div>

      <div style={{ maxWidth:520, margin:"0 auto", padding:"18px 12px 60px" }}>

        {done ? (
          <div>
            {/* Result */}
            <div style={{ background:"rgba(8,24,14,0.9)", border:"1px solid #2a5a3a", borderRadius:14, padding:"26px 18px", textAlign:"center", marginBottom:18 }}>
              <div style={{ fontSize:40, marginBottom:6 }}>🃏</div>
              <div style={{ fontSize:24, fontWeight:"bold", color:"#c8a030", marginBottom:5 }}>{score} / {questions.length} 正解</div>
              <div style={{ fontSize:12, color:"#6ac87a", marginBottom:18 }}>{msg}</div>
              <div style={{ height:7, background:"#0a1a0e", borderRadius:4, marginBottom:20 }}>
                <div style={{ height:"100%", width:`${pct}%`, borderRadius:4, background:"linear-gradient(90deg,#2a8a4a,#c8a030)", transition:"width 1.2s" }} />
              </div>
              {["プリフロップ","フロップ","ターン","リバー"].map(st => {
                const qs = results.filter(r => r.street === st);
                const c = qs.filter(r => r.ok).length;
                if (!qs.length) return null;
                return (
                  <div key={st} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"7px 0", borderBottom:"1px solid #1a2a1a" }}>
                    <span style={{ fontSize:12, color: STREET_COLOR[st] || "#aaa" }}>{st}</span>
                    <div style={{ display:"flex", gap:4 }}>
                      {qs.map((r, i) => <span key={i} style={{ fontSize:14 }}>{r.ok ? "✅" : "❌"}</span>)}
                    </div>
                    <span style={{ fontSize:12, color:"#8aa880" }}>{c}/{qs.length}</span>
                  </div>
                );
              })}
            </div>
            <button onClick={() => setShowReview(!showReview)} style={{ width:"100%", padding:11, borderRadius:10, background:"rgba(15,35,22,0.7)", border:"1px solid #2a5a3a", color:"#6ac87a", cursor:"pointer", fontSize:13, fontFamily:"Georgia,serif", marginBottom:8 }}>
              {showReview ? "▲ 解説を閉じる" : "▼ 全問の解説を見る"}
            </button>
            {showReview && questions.map((qq, i) => (
              <div key={qq.id} style={{ background:"rgba(6,15,10,0.9)", border:`1px solid ${results[i]?.ok ? "#1e4a28" : "#4a1e1e"}`, borderRadius:10, padding:"11px 13px", marginBottom:7 }}>
                <div style={{ display:"flex", gap:7, alignItems:"center", marginBottom:3, flexWrap:"wrap" }}>
                  <span>{results[i]?.ok ? "✅" : "❌"}</span>
                  <span style={{ fontSize:9, border:`1px solid ${LEVEL_COLOR[qq.level]}`, color:LEVEL_COLOR[qq.level], padding:"1px 6px", borderRadius:4 }}>{qq.level}</span>
                  <span style={{ fontSize:9, border:`1px solid ${STREET_COLOR[qq.street]}`, color:STREET_COLOR[qq.street], padding:"1px 6px", borderRadius:4 }}>{qq.street}</span>
                  <span style={{ fontSize:11, color:"#a09870" }}>Q{qq.id}: {qq.stage}</span>
                </div>
                <div style={{ fontSize:11, color:"#5a8a5a" }}>正解: {qq.options.find(o => o.value === qq.correct)?.label}</div>
              </div>
            ))}
            <button onClick={restart} style={{ width:"100%", padding:15, borderRadius:12, background:"linear-gradient(135deg,#1a4a24,#2e7a3e)", border:"none", color:"#b0e8b8", fontSize:14, fontWeight:"bold", cursor:"pointer", fontFamily:"Georgia,serif", letterSpacing:1, marginTop:10 }}>
              ♠ もう一度挑戦
            </button>
          </div>
        ) : (
          <div>
            {/* Badges */}
            <div style={{ display:"flex", gap:7, marginBottom:12, flexWrap:"wrap", alignItems:"center" }}>
              <span style={{ fontSize:9, padding:"3px 9px", borderRadius:20, border:`1px solid ${LEVEL_COLOR[q.level]}`, color:LEVEL_COLOR[q.level], letterSpacing:1 }}>{q.level}</span>
              <span style={{ fontSize:9, padding:"3px 9px", borderRadius:20, border:`1px solid ${STREET_COLOR[q.street]}`, color:STREET_COLOR[q.street], letterSpacing:1 }}>{q.street}</span>
              <span style={{ fontSize:10, color:"#5a6a4a" }}>{q.stage}</span>
            </div>

            {/* Scenario */}
            <div style={{ background:"rgba(6,18,10,0.9)", border:"1px solid #1a3220", borderRadius:12, padding:"14px", marginBottom:12 }}>
              <div style={{ fontSize:13, color:"#b0c4a0", lineHeight:1.8 }}>{q.description}</div>
            </div>

            {/* Table card */}
            <div style={{ background:"rgba(4,14,8,0.9)", border:"1px solid #1a3220", borderRadius:12, padding:"12px 8px 6px", marginBottom:12 }}>
              <div style={{ fontSize:9, color:"#3a7a4a", letterSpacing:2, textAlign:"center", marginBottom:4 }}>TABLE VIEW</div>
              <PokerTable heroPos={q.heroPos} villains={q.villains} board={q.board} />
              {/* Stats */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:5, padding:"0 6px 8px" }}>
                {[["POSITION",q.heroPos],["STACK",q.heroStack],["POT",q.pot]].map(([k,v]) => (
                  <div key={k} style={{ background:"rgba(12,28,18,0.8)", borderRadius:7, padding:"6px 9px", border:"1px solid #1a3220" }}>
                    <div style={{ fontSize:7, color:"#3a7a4a", letterSpacing:1, marginBottom:2 }}>{k}</div>
                    <div style={{ fontSize:12, color:"#c8a030", fontWeight:"bold" }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cards */}
            <div style={{ background:"rgba(6,18,10,0.9)", border:"1px solid #1a3220", borderRadius:12, padding:"13px 14px", marginBottom:12 }}>
              <div style={{ display:"flex", gap:20, alignItems:"flex-start", flexWrap:"wrap" }}>
                <div>
                  <div style={{ fontSize:8, color:"#3a7a4a", letterSpacing:2, marginBottom:7 }}>YOUR HAND</div>
                  <div style={{ display:"flex", gap:5 }}>
                    {q.holeCards.map((c,i) => <Card key={i} rank={c.rank} suit={c.suit} />)}
                  </div>
                </div>
                {q.board.length > 0 && (
                  <div>
                    <div style={{ fontSize:8, color: STREET_COLOR[q.street] || "#3a7a4a", letterSpacing:2, marginBottom:7 }}>
                      {q.board.length===3?"FLOP":q.board.length===4?"FLOP + TURN":"BOARD (RIVER)"}
                    </div>
                    <div style={{ display:"flex", gap:5 }}>
                      {q.board.map((c,i) => (
                        <div key={i} style={{ position:"relative" }}>
                          <Card rank={c.rank} suit={c.suit} />
                          {q.board.length===4 && i===3 && (
                            <div style={{ position:"absolute", top:-8, left:"50%", transform:"translateX(-50%)", fontSize:7, color:STREET_COLOR["ターン"], background:"rgba(0,0,0,0.8)", padding:"1px 4px", borderRadius:3, whiteSpace:"nowrap" }}>TURN</div>
                          )}
                          {q.board.length===5 && i===4 && (
                            <div style={{ position:"absolute", top:-8, left:"50%", transform:"translateX(-50%)", fontSize:7, color:STREET_COLOR["リバー"], background:"rgba(0,0,0,0.8)", padding:"1px 4px", borderRadius:3, whiteSpace:"nowrap" }}>RIVER</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ height:3, background:"#0a1a0e", borderRadius:3, marginBottom:12 }}>
              <div style={{ height:"100%", width:`${(idx/questions.length)*100}%`, borderRadius:3, background:"linear-gradient(90deg,#2a8a4a,#c8a030)", transition:"width 0.4s" }} />
            </div>

            {/* Options */}
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:14 }}>
              {q.options.map(opt => {
                const isSel = selected===opt.value;
                const isOk = opt.value===q.correct;
                let border="#1a3220", bg="rgba(10,24,14,0.8)", color="#c0b490";
                if (selected) {
                  if (isOk) { border="#2a7a3a"; bg="rgba(12,45,20,0.9)"; color="#90d890"; }
                  else if (isSel) { border="#7a2a2a"; bg="rgba(45,10,10,0.9)"; color="#e89090"; }
                }
                return (
                  <button key={opt.value} onClick={() => pick(opt.value)} disabled={!!selected}
                    style={{ padding:"12px 14px", borderRadius:9, background:bg, border:`1px solid ${border}`, color, fontSize:13, textAlign:"left", cursor:selected?"default":"pointer", fontFamily:"Georgia,serif", display:"flex", alignItems:"center", gap:9, transition:"all 0.2s" }}>
                    <span style={{ fontSize:17 }}>{opt.emoji}</span>
                    <span style={{ flex:1 }}>{opt.label}</span>
                    {selected && isOk && <span style={{ color:"#4ade80", fontSize:11, whiteSpace:"nowrap" }}>正解 ✓</span>}
                    {selected && isSel && !isOk && <span style={{ color:"#f87171", fontSize:11 }}>✗</span>}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {selected && (
              <div style={{ background:"rgba(4,18,10,0.95)", border:"1px solid #2a5a32", borderRadius:12, padding:"15px", marginBottom:14 }}>
                <style>{`@keyframes su{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
                <div style={{ animation:"su 0.3s ease" }}>
                  <div style={{ fontSize:14, fontWeight:"bold", color:"#80d880", marginBottom:8 }}>{q.explanations[selected].verdict}</div>
                  <div style={{ fontSize:12.5, color:"#98ba90", lineHeight:1.85 }}>{q.explanations[selected].text}</div>
                </div>
              </div>
            )}

            {selected && (
              <button onClick={next} style={{ width:"100%", padding:14, borderRadius:12, background:"linear-gradient(135deg,#183e22,#2a6030)", border:"1px solid #3a8040", color:"#98d898", fontSize:14, fontWeight:"bold", cursor:"pointer", fontFamily:"Georgia,serif", letterSpacing:1 }}>
                {idx+1>=questions.length ? "📊 結果を見る" : "次の問題へ →"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
