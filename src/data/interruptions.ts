import type { InterruptionEvent } from '@/types'

export const INTERRUPTIONS: InterruptionEvent[] = [
  {
    id: 'i1',
    customerType: '江湖人',
    content: '这位客官猛地一拍桌子：「这侠客也太墨迹了！若是我，三招之内必取那贼人性命！」',
    options: [
      {
        text: '拱手赔笑：「客官说得是，且听下回分解，必有精彩打斗」',
        satisfactionEffect: 10,
        reputationEffect: 1,
        goldEffect: 0,
        styleDeltas: [{ style: '侠义', delta: 3, reason: '迎合侠义口味' }],
      },
      {
        text: '正色道：「客官稍安勿躁，故事讲究起承转合」',
        satisfactionEffect: -5,
        reputationEffect: 0,
        goldEffect: 0,
        styleDeltas: [{ style: '讽世', delta: 2, reason: '直言不讳' }],
      },
      {
        text: '端上一杯好茶：「客官消消气，且品茶听书」',
        satisfactionEffect: 5,
        reputationEffect: 1,
        goldEffect: -5,
        styleDeltas: [{ style: '缠绵', delta: 2, reason: '以柔克刚' }],
      },
    ],
  },
  {
    id: 'i2',
    customerType: '书生',
    content: '一书生摇头晃脑：「此段情节与史书所载不符，谬误，谬误啊！」',
    options: [
      {
        text: '笑道：「这位相公高见，说书人讲求的是个趣味，正史还请翻阅典籍」',
        satisfactionEffect: 8,
        reputationEffect: 2,
        goldEffect: 0,
        styleDeltas: [{ style: '缠绵', delta: 2, reason: '婉约应对' }, { style: '讽世', delta: 1, reason: '暗讽酸儒' }],
      },
      {
        text: '「相公若不喜欢，可移步他处」',
        satisfactionEffect: -20,
        reputationEffect: -3,
        goldEffect: 0,
        styleDeltas: [{ style: '侠义', delta: 1, reason: '率性而为' }],
      },
      {
        text: '连忙改口：「相公说得对，我这就纠正」',
        satisfactionEffect: 15,
        reputationEffect: 1,
        goldEffect: 0,
        styleDeltas: [{ style: '缠绵', delta: 3, reason: '曲意逢迎' }],
      },
    ],
  },
  {
    id: 'i3',
    customerType: '商贾',
    content: '一商人摸了摸钱袋：「掌柜的，这茶都凉了，怎么还不续上？莫不是看不起我这几个茶钱？」',
    options: [
      {
        text: '亲自端上热茶：「是小的疏忽，这杯算我请」',
        satisfactionEffect: 15,
        reputationEffect: 2,
        goldEffect: -8,
        styleDeltas: [{ style: '缠绵', delta: 2, reason: '周到体贴' }],
      },
      {
        text: '「客官稍等，伙计这就来」',
        satisfactionEffect: 0,
        reputationEffect: 0,
        goldEffect: 0,
        styleDeltas: [],
      },
      {
        text: '「续茶需另付茶钱，客官见谅」',
        satisfactionEffect: -15,
        reputationEffect: -2,
        goldEffect: 5,
        styleDeltas: [{ style: '讽世', delta: 3, reason: '斤斤计较' }],
      },
    ],
  },
  {
    id: 'i4',
    customerType: '妇人',
    content: '一位夫人掏出手帕抹眼泪：「呜呜...这小姐太可怜了，怎的命这般苦...」',
    options: [
      {
        text: '放缓语速：「夫人莫急，这苦尽甘来，小姐自有后福」',
        satisfactionEffect: 20,
        reputationEffect: 2,
        goldEffect: 0,
        styleDeltas: [{ style: '缠绵', delta: 4, reason: '煽情动人' }],
      },
      {
        text: '「夫人莫哭，故事而已，不必当真」',
        satisfactionEffect: -10,
        reputationEffect: 0,
        goldEffect: 0,
        styleDeltas: [{ style: '讽世', delta: 2, reason: '不解风情' }],
      },
      {
        text: '递上点心：「夫人尝尝这桂花糕，甜甜嘴」',
        satisfactionEffect: 12,
        reputationEffect: 1,
        goldEffect: -4,
        styleDeltas: [{ style: '缠绵', delta: 3, reason: '温柔体贴' }],
      },
    ],
  },
  {
    id: 'i5',
    customerType: '官员',
    content: '一位官员模样的客人皱了皱眉：「这官场面面俱到，倒是写得真切...只是有些话，讲不得太明啊。」',
    options: [
      {
        text: '拱手：「大人教诲得是，小民知错，后续定当注意」',
        satisfactionEffect: 15,
        reputationEffect: 3,
        goldEffect: 0,
        styleDeltas: [{ style: '讽世', delta: 2, reason: '暗讽官场' }, { style: '缠绵', delta: 1, reason: '委曲求全' }],
      },
      {
        text: '「大人说笑了，不过是野史稗闻，当不得真」',
        satisfactionEffect: 5,
        reputationEffect: 0,
        goldEffect: 0,
        styleDeltas: [{ style: '奇诡', delta: 2, reason: '闪烁其词' }],
      },
      {
        text: '继续讲下去，装作没听见',
        satisfactionEffect: -20,
        reputationEffect: -5,
        goldEffect: 0,
        styleDeltas: [{ style: '侠义', delta: 3, reason: '不畏权贵' }, { style: '讽世', delta: 2, reason: '针砭时弊' }],
      },
    ],
  },
  {
    id: 'i6',
    customerType: '平民',
    content: '一位老者咳了两声：「咳咳...这位小兄弟，声音可否大些？老朽这耳朵，不大中用了。」',
    options: [
      {
        text: '提高音量：「老丈见谅，我这就说大声些」',
        satisfactionEffect: 15,
        reputationEffect: 2,
        goldEffect: 0,
        styleDeltas: [{ style: '侠义', delta: 3, reason: '体恤百姓' }],
      },
      {
        text: '请老丈移至前排雅座',
        satisfactionEffect: 20,
        reputationEffect: 3,
        goldEffect: -3,
        styleDeltas: [{ style: '侠义', delta: 4, reason: '敬老尊贤' }, { style: '缠绵', delta: 1, reason: '周到细致' }],
      },
      {
        text: '「老丈，说书人嗓子也有限，见谅则个」',
        satisfactionEffect: -10,
        reputationEffect: -1,
        goldEffect: 0,
        styleDeltas: [{ style: '讽世', delta: 2, reason: '不近人情' }],
      },
    ],
  },
]
