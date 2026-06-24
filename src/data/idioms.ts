import type { Dynasty, Idiom } from '../types/idiom'
import { extraIdioms } from './extraIdioms'

export const dynasties: Dynasty[] = [
  { id: 'all', name: '全部', years: '纵览千年' },
  { id: 'pre-qin', name: '先秦', years: '约前770—前221' },
  { id: 'qin-han', name: '秦汉', years: '前221—220' },
  { id: 'three-kingdoms', name: '三国两晋', years: '220—420' },
  { id: 'tang', name: '唐', years: '618—907' },
  { id: 'song', name: '宋', years: '960—1279' },
  { id: 'ming-qing', name: '明清', years: '1368—1912' },
]

const featuredIdioms: Idiom[] = [
  {
    id: 'weiguojiuzhao', name: '围魏救赵', pinyin: 'wéi wèi jiù zhào', dynasty: 'pre-qin', period: '战国 · 前354年',
    source: '《史记·孙子吴起列传》', place: '桂陵', modernPlace: '河南长垣一带', coordinates: { x: 66, y: 49 }, people: ['孙膑', '庞涓', '田忌'],
    story: '魏军围攻赵都邯郸，孙膑没有正面驰援，而是率齐军直取魏都大梁，迫使魏军回援，并在桂陵截击取胜。',
    meaning: '避开强敌锋芒，攻击其关键弱点，迫使对方撤兵。', quote: '共敌不如分敌，敌阳不如敌阴。', tags: ['谋略', '战争'], sceneIndex: 0,
  },
  {
    id: 'wanshibigong', name: '完璧归赵', pinyin: 'wán bì guī zhào', dynasty: 'pre-qin', period: '战国 · 赵惠文王时',
    source: '《史记·廉颇蔺相如列传》', place: '邯郸—咸阳', modernPlace: '河北邯郸 / 陕西西安', coordinates: { x: 59, y: 47 }, people: ['蔺相如', '赵惠文王', '秦昭襄王'],
    story: '蔺相如奉和氏璧入秦，识破秦王无意割城后，以胆识周旋，最终让和氏璧完整回到赵国。',
    meaning: '把原物完整无损地归还本人。', quote: '城入赵而璧留秦；城不入，臣请完璧归赵。', tags: ['外交', '胆识'], sceneIndex: 1,
  },
  {
    id: 'zhishangtanbing', name: '纸上谈兵', pinyin: 'zhǐ shàng tán bīng', dynasty: 'pre-qin', period: '战国 · 前260年',
    source: '《史记·廉颇蔺相如列传》', place: '长平', modernPlace: '山西高平', coordinates: { x: 62, y: 42 }, people: ['赵括', '廉颇', '白起'],
    story: '赵括熟读兵书却缺乏实战经验，接替廉颇指挥长平之战后被秦军包围，赵军遭遇惨败。',
    meaning: '空谈理论，不能解决实际问题。', quote: '括徒能读其父书传，不知合变也。', tags: ['战争', '教训'],
  },
  {
    id: 'pofuchenzhou', name: '破釜沉舟', pinyin: 'pò fǔ chén zhōu', dynasty: 'qin-han', period: '秦末 · 前207年',
    source: '《史记·项羽本纪》', place: '巨鹿', modernPlace: '河北平乡', coordinates: { x: 65, y: 44 }, people: ['项羽'],
    story: '项羽率楚军渡过漳河后，砸破炊具、凿沉船只，只带三日口粮，以必死之心在巨鹿击败秦军主力。',
    meaning: '下定决心，不留退路地干到底。', quote: '皆沉船，破釜甑，烧庐舍，持三日粮。', tags: ['战争', '决断'], sceneIndex: 2,
  },
  {
    id: 'anbuchendcang', name: '暗度陈仓', pinyin: 'àn dù chén cāng', dynasty: 'qin-han', period: '楚汉 · 前206年',
    source: '《史记·高祖本纪》', place: '陈仓', modernPlace: '陕西宝鸡', coordinates: { x: 45, y: 51 }, people: ['刘邦', '韩信', '章邯'],
    story: '汉军表面修复栈道迷惑关中守军，实际绕道陈仓突袭，迅速夺取三秦，为楚汉争雄打开局面。',
    meaning: '表面迷惑对方，暗中从意想不到的路线行动。', quote: '明修栈道，暗度陈仓。', tags: ['谋略', '战争'],
  },
  {
    id: 'simianshuchu', name: '四面楚歌', pinyin: 'sì miàn chǔ gē', dynasty: 'qin-han', period: '楚汉 · 前202年',
    source: '《史记·项羽本纪》', place: '垓下', modernPlace: '安徽灵璧', coordinates: { x: 70, y: 56 }, people: ['项羽', '刘邦', '虞姬'],
    story: '项羽被汉军围困垓下，夜里听见四面响起楚歌，以为楚地尽失，军心由此崩溃。',
    meaning: '陷入四面受敌、孤立无援的困境。', quote: '汉皆已得楚乎？是何楚人之多也！', tags: ['战争', '困境'],
  },
  {
    id: 'sangumaolu', name: '三顾茅庐', pinyin: 'sān gù máo lú', dynasty: 'three-kingdoms', period: '东汉末 · 约207年',
    source: '诸葛亮《出师表》', place: '隆中', modernPlace: '湖北襄阳', coordinates: { x: 59, y: 61 }, people: ['刘备', '诸葛亮', '关羽', '张飞'],
    story: '刘备为请诸葛亮出山，三次到隆中草庐拜访，最终以诚意打动诸葛亮，共论天下大势。',
    meaning: '诚心诚意地一再邀请或拜访有才能的人。', quote: '先帝不以臣卑鄙，猥自枉屈，三顾臣于草庐之中。', tags: ['求贤', '诚意'], sceneIndex: 3,
  },
  {
    id: 'caomujiebing', name: '草木皆兵', pinyin: 'cǎo mù jiē bīng', dynasty: 'three-kingdoms', period: '东晋 · 383年',
    source: '《晋书·苻坚载记》', place: '淝水', modernPlace: '安徽寿县', coordinates: { x: 69, y: 58 }, people: ['苻坚', '谢玄'],
    story: '淝水之战前，苻坚登城眺望晋军，把八公山上的草木也当作敌兵，显露出内心的惊惧。',
    meaning: '人在惊慌时疑神疑鬼，把一切都当成威胁。', quote: '望八公山上草木，皆类人形。', tags: ['心理', '战争'],
  },
  {
    id: 'dongshanzaqi', name: '东山再起', pinyin: 'dōng shān zài qǐ', dynasty: 'three-kingdoms', period: '东晋 · 4世纪',
    source: '《晋书·谢安传》', place: '东山', modernPlace: '浙江绍兴', coordinates: { x: 82, y: 62 }, people: ['谢安'],
    story: '谢安早年隐居会稽东山，后重新入仕，在淝水之战等重大事件中成为东晋中流砥柱。',
    meaning: '失势后重新恢复地位，或停下后重新开展事业。', quote: '隐居会稽东山，年逾四十复出为官。', tags: ['人生', '仕途'], sceneIndex: 4,
  },
  {
    id: 'qingmeizhuma', name: '青梅竹马', pinyin: 'qīng méi zhú mǎ', dynasty: 'tang', period: '盛唐 · 8世纪',
    source: '李白《长干行》', place: '长干里', modernPlace: '江苏南京', coordinates: { x: 76, y: 58 }, people: ['李白'],
    story: '李白诗中描写两个孩子绕床嬉戏，一个折青梅，一个骑竹马，留下天真亲密的童年图景。',
    meaning: '从小一起长大的亲密伙伴，多指男女。', quote: '郎骑竹马来，绕床弄青梅。', tags: ['诗词', '情感'], sceneIndex: 5,
  },
  {
    id: 'renmianTaohua', name: '人面桃花', pinyin: 'rén miàn táo huā', dynasty: 'tang', period: '中唐 · 9世纪',
    source: '孟棨《本事诗》', place: '长安城南', modernPlace: '陕西西安', coordinates: { x: 49, y: 53 }, people: ['崔护'],
    story: '崔护清明郊游遇见桃花般美丽的女子，次年重访却只见桃花依旧，题诗抒发怅惘。',
    meaning: '景物依旧而人事已非，也用来形容相思。', quote: '人面不知何处去，桃花依旧笑春风。', tags: ['诗词', '情感'],
  },
  {
    id: 'xiongYouChengzhu', name: '胸有成竹', pinyin: 'xiōng yǒu chéng zhú', dynasty: 'song', period: '北宋 · 11世纪',
    source: '苏轼《文与可画筼筜谷偃竹记》', place: '洋州', modernPlace: '陕西洋县', coordinates: { x: 48, y: 58 }, people: ['文同', '苏轼'],
    story: '文同画竹前长期观察竹子的形态，动笔时完整形象早已在心中，因此落墨从容。',
    meaning: '做事前已经有成熟的考虑和完整把握。', quote: '故画竹，必先得成竹于胸中。', tags: ['艺术', '方法'], sceneIndex: 6,
  },
  {
    id: 'jinshuiguanlou', name: '近水楼台', pinyin: 'jìn shuǐ lóu tái', dynasty: 'song', period: '北宋 · 11世纪',
    source: '俞文豹《清夜录》', place: '杭州', modernPlace: '浙江杭州', coordinates: { x: 82, y: 64 }, people: ['范仲淹', '苏麟'],
    story: '苏麟以诗委婉提醒范仲淹，身边人因靠近而先获提拔，自己在外任职却未被留意。',
    meaning: '因接近某人或某事而优先获得便利。', quote: '近水楼台先得月，向阳花木易为春。', tags: ['处世', '诗词'],
  },
  {
    id: 'liufangbaishi', name: '流芳百世', pinyin: 'liú fāng bǎi shì', dynasty: 'ming-qing', period: '明代 · 15世纪',
    source: '《三国演义》', place: '南京', modernPlace: '江苏南京', coordinates: { x: 76, y: 59 }, people: ['罗贯中'],
    story: '“流芳”原指美名远播，明代通俗文学使这一表达广泛定型，用来赞颂德行与声誉长久传扬。',
    meaning: '美好的名声在后世永久流传。', quote: '流芳百世，遗臭万年。', tags: ['品格', '名声'], sceneIndex: 7,
  },
]

const featuredGeo: Record<string, { lat: number; lng: number }> = {
  weiguojiuzhao:{lat:35.20,lng:114.67}, wanshibigong:{lat:36.63,lng:114.54}, zhishangtanbing:{lat:35.80,lng:112.92},
  pofuchenzhou:{lat:37.06,lng:115.03}, anbuchendcang:{lat:34.36,lng:107.24}, simianshuchu:{lat:33.54,lng:117.56},
  sangumaolu:{lat:32.01,lng:112.12}, caomujiebing:{lat:32.57,lng:116.79}, dongshanzaqi:{lat:30.03,lng:120.58},
  qingmeizhuma:{lat:32.06,lng:118.80}, renmianTaohua:{lat:34.34,lng:108.94}, xiongYouChengzhu:{lat:33.22,lng:107.55},
  jinshuiguanlou:{lat:30.27,lng:120.16}, liufangbaishi:{lat:32.06,lng:118.80},
}

export const idioms: Idiom[] = [
  ...featuredIdioms.map((idiom) => ({ ...idiom, geo: featuredGeo[idiom.id] })),
  ...extraIdioms,
]
