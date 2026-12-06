// Japanese copy for each product in products.js, keyed by the same slug.
// Only text that shows on the site lives here; anything missing falls back
// to the English. When English copy in products.js changes, update the
// matching line here too.

// Option labels shown in the configurator and spec tables. The English value
// is still what's used for photo filenames — this only changes what's shown.
export const optionJa = {
  // finishes
  'S4S': 'S4S（四面プレーナー仕上げ）',
  'Rougher Head': 'Rougher Head（ラフ仕上げ）',
  'Resawn': 'Resawn（再製材仕上げ）',
  'Combed': 'Combed（コーム仕上げ）',
  'Primed': 'プライマー塗装',
  // colours
  'Grey': 'グレー',
  'Cedar-Brown': 'シダーブラウン',
  'Natural WRC': 'ナチュラル WRC',
  'Treated': '防腐処理色',
  'Natural Cypress': 'ナチュラル サイプレス',
  'Natural Douglas-fir': 'ナチュラル ダグラスファー',
  // edge details (keyed by the English label)
  'Eased Edge (EE)': '糸面取り（EE）',
  'Square Edge (SQ)': '角エッジ（SQ）',
  'Chamfered Edge': '面取りエッジ',
  // construction
  'Hollow': '中空',
  'Solid': 'ソリッド',
  'FJ Edge-Glued': 'FJ 幅はぎ材',
};

export const docLabelJa = {
  'Installation & Handling Guide': '施工・取扱いガイド',
  '15-Year Limited Warranty': '15年限定保証書',
  '25-Year Limited Warranty': '25年限定保証書',
  'Structural Certification': '構造性能評価書',
  'Vertical-Use Spec Sheet': '柱材用途 仕様書',
  'Info Sheet': '製品情報シート',
  'Code Evaluation Report — CERUS-1064': '基準適合評価報告書 — CERUS-1064',
  'Code Evaluation Report — CERUS-1064 (USA)': '基準適合評価報告書 — CERUS-1064（米国）',
  'Code Evaluation Report — CERcan-1065 (Canada)': '基準適合評価報告書 — CERcan-1065（カナダ）',
};

const treatmentJa = {
  type: '銅アゾール（CA）',
  color: 'タナトーン・ブラウン',
  body: '銅アゾールは、シロアリや腐朽菌から木材を守る水溶性の木材保存剤です。銅が主な防腐成分として腐れや腐朽を防ぎ、アゾール（テブコナゾール／プロピコナゾール）が銅に耐性を持つ菌に対する第二の防御となります。茶色の色味は、保存剤の注入と同時に加えられる濃縮染料「タナトーン」によるものです。',
  uses: '住宅・非住宅のいずれの用途にも使用が認められています。地面に直接接する材料には、より高濃度の CA 処理を施すことができます。',
  applications: [
    'デッキ材・製材品',
    'ランドスケープ材・フェンス',
    '合板・通気胴縁',
    '農業用ポール',
  ],
};

export const productsJa = {
  'seamless-fascia-post': {
    species: 'タイトノット SPF（スプルース・パイン・ファー）',
    tagline: '現場での柱の化粧巻きは、もう要りません。一本で、上質な仕上がりを。',
    headline: '仕上がった状態で届く柱。',
    headlineAccent: '継ぎ目のない一本で。',
    description: [
      '現場で柱を組み立てる時代は終わりです。Seamless Fascia Post は、下塗り・シーラー処理済みの一本のエンジニアード材として届き、そのまま施工できます。',
      '現場で化粧巻きした柱より安定し、コストもわずか。化粧巻きも外装材も不要で、施工して塗装するだけです。',
    ],
    moisture: '人工乾燥（HT）· 含水率19%',
    finishNote: 'Seamless Fascia Post は下塗り済みの天然木製品であり、傷のない仕上がりを保証する製品ではありません。傷のない外観をご希望の場合は、現場での最終上塗りの前に、屋外用ウッドフィラーで表面の傷を補修することをおすすめします。',
    warranty: '15年限定保証',
    fiber: 'ブリティッシュコロンビア州 北部・内陸部',
    valueProps: [
      { title: '現場での化粧巻き不要', body: '仕上がった状態で届きます。留め加工も、見切り材も、手直しも要りません。' },
      { title: '工場仕上げ', body: '製材所で下塗り・シーラー処理済み。グレーまたはシダーブラウンからお選びいただけます。' },
      { title: '中空構造', body: '内蔵のユーティリティチャンネルで、配線を柱の中にすっきり隠して通せます。軽量で扱いやすく、加工も容易です。' },
      { title: '標準金物に対応', body: 'シンプソン・ストロングタイ社の柱脚・柱頭金物に対応しています。' },
    ],
  },

  'seamless-cedar-timbers': {
    species: 'タイトノット ウエスタンレッドシーダー',
    tagline: 'フルソーンのシーダー。中空構造のエンジニアリング。',
    headline: '大断面の木材が、',
    headlineAccent: '再び手に入ります。',
    description: [
      '無垢材の扱いに、もう悩まされることはありません。はね材も、手直しも、売れ残る長さもなし。Seamless の木材は実際に売れる上位の長さと仕上げだけを在庫しているため、どの一本も自信を持って出荷できます。',
      '責任ある形で調達されたカナダ産原木から製造する、ウエスタンレッドシーダー。継ぎ目のない、色合わせされた外観が求められる露出・ステイン仕上げの用途には、中空構造をお選びください。',
    ],
    warranty: '25年限定保証',
    fiber: 'ブリティッシュコロンビア州',
    valueProps: [
      { title: '本物のシーダーの表面', body: 'ウエスタンレッドシーダーの木目と色味。プリントや化粧巻きではありません。' },
      { title: '干割れが少ない', body: 'エンジニアード構造により、狂いや表面の干割れのリスクを抑えます。' },
      { title: '色合わせ済み', body: '色を揃えた木目で、一本の無垢材のように見えます。' },
      { title: '持続可能な供給', body: '責任ある形で調達されたカナダ産原木から製造しています。' },
    ],
  },

  'seamless-treated': {
    species: '加圧注入処理 ウエスタン樹種',
    tagline: 'Seamless が、さらにタフに。',
    headline: '土に強く、',
    headlineAccent: 'デッキに映える。',
    description: [
      'Seamless Treated は、エンジニアード柱の安定性と品質の均一さに、実績ある銅アゾール処理の保護性能を組み合わせました。',
      '過酷な屋外用途向けに、銅アゾール処理が腐れ・腐朽・シロアリから木材を守り、タナトーン・ブラウンが温かみのある自然な木の色合いを生み出します。耐久性と外観の美しさを、ひとつに。',
    ],
    treatmentDetails: treatmentJa,
    warranty: '15年限定保証',
    fiber: 'ブリティッシュコロンビア州 北部・内陸部',
    valueProps: [
      { title: '地面接触用に対応', body: '仕上がりを損なうことなく、地面に直接接する用途に使えます。' },
      { title: '腐朽・シロアリ対策', body: '銅アゾール処理が、腐れ、腐朽、シロアリの被害から守ります。' },
      { title: '安定した品質', body: '一般的な処理材のようなねじれ、割れ、予期せぬ干割れがありません。' },
      { title: 'フルソーンの外観', body: '処理材であっても、どの角度から見ても無垢材のように見えます。' },
      { title: '15年保証', body: '長く使える品質を、書面で保証します。' },
    ],
  },

  'seamless-cypress': {
    species: 'サイプレス',
    tagline: '天然の耐朽性。長く使えるエンジニアリング。',
    headline: 'サイプレスを、',
    headlineAccent: 'かつてのように。',
    description:
      'サイプレスは、二百年にわたり耐朽性と温かみのある木目で信頼を得てきました。それを Seamless のプロファイルに仕立てたことで、供給を心配せずに指定できます。',
    warranty: '25年限定保証',
    fiber: 'エンジニアード・サイプレス',
    valueProps: [
      { title: '天然の耐朽性', body: 'サイプレス本来の成分を、安定したプロファイルに。' },
      { title: '上質な木目', body: '温かく個性的な木目で、塗装の仕上がりも美しくなります。' },
      { title: '中空構造', body: '配線を通せて、軽量化でき、表面の干割れを防ぎます。' },
      { title: '指定できる供給体制', body: '工程に合うリードタイムでご用意できます。' },
    ],
  },

  'timber-lite-doug-fir': {
    species: 'ダグラスファー（米松）',
    tagline: '本物のダグラスファーの木目。軽量なエンジニアリング。指定しやすい価格。',
    headline: '大断面のダグラスファーを、',
    headlineAccent: '重さなしで。',
    description:
      'Timber-Lite Douglas-fir は、構造材の見た目を活かす露出用途向けに作られた中空構造のエンジニアード柱です。全面に本物のダグラスファーの木目、扱いやすい中空構造、そしてステインが美しくのる仕上げを備え、競合する複合材製品にはない価格を実現しています。',
    warranty: '15年限定保証',
    fiber: 'ダグラスファー',
    valueProps: [
      { title: '本物のダグラスファー', body: '全面に個性的な木目と温かみのある色味。露出用途でも高級感があり、複合材や工業的な接着製品には見えません。' },
      { title: '軽量', body: '中空構造により、競合する複合材製品よりはるかに軽量です。運搬、位置決め、施工が容易です。' },
      { title: '安定した品質', body: 'ねじれも反りもなく、現場で驚くことはありません。どの一本も同じように扱えます。' },
      { title: '優れたコストパフォーマンス', body: 'プロジェクトが求めるダグラスファーの柱の意匠を、予算を守れる価格で。' },
      { title: 'ステイン塗装に最適', body: 'ダグラスファーはステインがむらなく美しくのります。現場の色調に合わせることも、クリア塗装で自然な木目を活かすこともできます。' },
    ],
  },

  'seamless-solid-fascia-post': {
    species: 'タイトノット SPF（スプルース・パイン・ファー）',
    tagline: 'Fascia Post の良さはそのままに。芯までソリッド。',
    headline: '仕上がった状態で届く柱。',
    headlineAccent: '芯までソリッド。',
    description: [
      '工場仕上げの Seamless Fascia Post を、中空ではなくソリッド積層で製造したモデルです。',
      '下塗り・シーラー処理済みで、そのまま施工できます。留め加工も、継ぎはぎも、手直しも不要です。',
    ],
    moisture: '人工乾燥（HT）· 含水率19%',
    finishNote: 'Seamless Fascia Post は下塗り済みの天然木製品であり、傷のない仕上がりを保証する製品ではありません。傷のない外観をご希望の場合は、現場での最終上塗りの前に、屋外用ウッドフィラーで表面の傷を補修することをおすすめします。',
    warranty: '15年限定保証',
    fiber: 'ブリティッシュコロンビア州 北部・内陸部',
    valueProps: [
      { title: '現場での化粧巻き不要', body: '仕上がった状態で届きます。留め加工も、見切り材も、手直しも要りません。' },
      { title: '工場仕上げ', body: '製材所で下塗り・シーラー処理済み。グレーまたはシダーブラウンからお選びいただけます。' },
      { title: 'ソリッド積層', body: '中心まで詰まったソリッド断面。中空部はありません。' },
      { title: '優れた耐火性能', body: '無垢材の特性、優れた寸法安定性、そして高い耐火性能が求められる現場に。' },
      { title: '標準金物に対応', body: 'シンプソン・ストロングタイ社の柱脚・柱頭金物に対応しています。' },
    ],
  },

  'seamless-solid-cedar-timbers': {
    species: 'タイトノット ウエスタンレッドシーダー',
    tagline: 'フルソーンのシーダー。ソリッド積層。',
    headline: '大断面の木材を、',
    headlineAccent: '芯までソリッドで。',
    description: [
      '無垢材の扱いに、もう悩まされることはありません。はね材も、手直しも、売れ残る長さもなし。Seamless の木材は実際に売れる上位の長さと仕上げだけを在庫しているため、どの一本も自信を持って出荷できます。',
      '責任ある形で調達されたカナダ産原木から製造する、ウエスタンレッドシーダー。無垢材の特性が求められる現場には、より高い強度と優れた寸法安定性を備えたソリッド積層をお選びください。',
    ],
    warranty: '25年限定保証',
    fiber: 'ブリティッシュコロンビア州',
    valueProps: [
      { title: '本物のシーダーの表面', body: 'ウエスタンレッドシーダーの木目と色味。プリントや化粧巻きではありません。' },
      { title: 'ソリッド積層', body: 'より高い強度と優れた寸法安定性。中空部はありません。' },
      { title: '色合わせ済み', body: '色を揃えた木目で、一本の無垢材のように見えます。' },
      { title: '持続可能な供給', body: '責任ある形で調達されたカナダ産原木から製造しています。' },
    ],
  },

  'seamless-solid-treated': {
    species: '加圧注入処理 ウエスタン樹種',
    tagline: 'Seamless が、さらにタフに。芯までソリッド。',
    headline: '土に強く、',
    headlineAccent: '芯までソリッド。',
    description: [
      'Seamless-Solid Treated は、ソリッド積層構造の安定性に、実績ある銅アゾール処理の保護性能を組み合わせました。',
      '過酷な屋外用途向けに、銅アゾール処理が腐れ・腐朽・シロアリから木材を守り、タナトーン・ブラウンが温かみのある自然な木の色合いを生み出します。耐久性と外観の美しさを、ひとつに。',
    ],
    treatmentDetails: treatmentJa,
    warranty: '15年限定保証',
    fiber: 'ブリティッシュコロンビア州 北部・内陸部',
    valueProps: [
      { title: '地面接触用に対応', body: '仕上がりを損なうことなく、地面に直接接する用途に使えます。' },
      { title: '腐朽・シロアリ対策', body: '銅アゾール処理が、腐れ、腐朽、シロアリの被害から守ります。' },
      { title: 'ソリッド積層', body: '中心まで詰まったソリッド断面。中空部はありません。' },
      { title: '安定した品質', body: '一般的な処理材のようなねじれ、割れ、予期せぬ干割れがありません。' },
      { title: '15年保証', body: '長く使える品質を、書面で保証します。' },
    ],
  },

  'seamless-cedar-boards': {
    species: 'タイトノット ウエスタンレッドシーダー',
    tagline: '長い材長。広い幅。安定した供給。',
    headline: 'シーダーボードを、',
    headlineAccent: '手間なく。',
    description: [
      'Seamless のエンジニアード・シーダーボードは、ウエスタンレッドシーダー本来の美しさを、扱いにくさなしでお届けします。タイトノット材をフィンガージョイントと幅はぎで仕上げているため、真っすぐなまま反りや干割れに強く、長くきれいな材長でご用意できます。',
      '継ぎ目が少なく、手直しも少なく、いつでも美しく仕上がるボードです。無節（クリア）グレードもご要望に応じて製造できます。',
    ],
    valueProps: [
      { title: '真っすぐを保つ', body: 'タイトノット材をフィンガージョイントと幅はぎで仕上げているため、反りや干割れに強いボードです。' },
      { title: '長くきれいな材長', body: '16フィート・20フィートの材長で、壁面の継ぎ目も手直しも少なくなります。' },
      { title: '幅広いサイズ', body: '1x4 から 1x16 のビームカバーまで。ベベル・チャンネルのサイディングもご用意しています。' },
      { title: '美しい仕上がり', body: '無塗装のウエスタンレッドシーダー、またはプライマー塗装。S4S、Rougher Head、Resawn の表面からお選びいただけます。' },
      { title: '造作材に最適', body: '鼻隠し、トリム、サイディング、梁の化粧巻きに。' },
    ],
  },

  'seamless-solid-kd-doug-fir': {
    species: 'タイトノット 人工乾燥ダグラスファー（米松）',
    tagline: 'ダグラスファーの強さと美しさに、ソリッド積層の安定性を。',
    headline: 'より深く、乾燥させる。',
    headlineAccent: 'その状態が、続くように。',
    description: [
      'Seamless-Solid KD Douglas-fir は、ダグラスファーの強さと美しさに、ソリッド積層構造の安定性を組み合わせた柱材です。',
      '断面の芯まで含水率14%に乾燥させているため、湿った芯材や大きな含水率の差がなく、施工後の収縮・干割れ・狂いの原因が残りません。',
      'その結果、より真っすぐで締まりがあり、使用中も予測しやすい、強く安定した木材になります。',
    ],
    moisture: '人工乾燥（HT）· 含水率14%',
    warranty: '15年限定保証',
    fiber: 'ダグラスファー',
    valueProps: [
      { title: '本物のダグラスファー', body: '全面に個性的な木目と温かみのある色味。露出用途でも高級感があります。' },
      { title: '人工乾燥', body: '含水率14%まで乾燥させてから積層するため、断面が安定し品質が揃います。' },
      { title: '芯まで乾燥', body: '断面全体が乾燥しているため、施工後の収縮・干割れ・狂いの原因となる含水率の差が残りません。' },
      { title: 'ソリッド積層', body: '中心まで詰まったソリッド断面。中空部はありません。' },
      { title: 'ステインにも塗装にも', body: 'ナチュラル材はステインがむらなくのります。塗装仕上げには、下塗り済みのグレーもお選びいただけます。' },
    ],
  },
};
