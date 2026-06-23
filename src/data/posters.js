// 图片生成基础URL
const IMAGE_API = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image';

// 生成图片URL的辅助函数
const generateImageUrl = (prompt, imageSize = 'landscape_4_3') => {
  return `${IMAGE_API}?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`;
};

export const decades = [
  {
    id: '1940s',
    name: '1940年代',
    title: '抗战岁月',
    description: '抗日战争时期的宣传海报，充满热血与激情，号召全民抗战，保家卫国。',
    color: '#8B0000',
    bgGradient: 'linear-gradient(135deg, #8B0000 0%, #DC143C 100%)',
    posters: [
      {
        id: 1,
        title: '保卫祖国',
        year: 1941,
        description: '号召青年参军，保卫祖国山河',
        style: '写实主义，强烈的视觉冲击力',
        imageUrl: generateImageUrl('1940年代中国抗战宣传画，士兵高举旗帜保卫祖国，写实主义风格，红色调，复古海报')
      },
      {
        id: 2,
        title: '生产支援前线',
        year: 1943,
        description: '鼓励后方生产，支援前线抗战',
        style: '版画风格，简洁有力',
        imageUrl: generateImageUrl('1940年代中国工厂生产场景宣传画，工人们制造武器支援前线，版画风格，黑白红配色')
      },
      {
        id: 3,
        title: '团结就是力量',
        year: 1945,
        description: '展现全国人民团结一心抗击侵略者',
        style: '宣传画风格，鲜明的政治主题',
        imageUrl: generateImageUrl('1940年代中国人民团结抗战宣传画，各阶层人民手挽手团结一致，红色背景，宣传画风格')
      }
    ]
  },
  {
    id: '1950s',
    name: '1950年代',
    title: '新中国曙光',
    description: '新中国成立初期，展现建设热情与美好愿景的年画和宣传画。',
    color: '#FF6347',
    bgGradient: 'linear-gradient(135deg, #FF6347 0%, #FFA500 100%)',
    posters: [
      {
        id: 4,
        title: '劳动最光荣',
        year: 1952,
        description: '歌颂劳动人民，倡导勤劳致富',
        style: '年画风格，色彩鲜艳饱满',
        imageUrl: generateImageUrl('1950年代中国年画，快乐的工人在田间劳作，丰收场景，色彩鲜艳的民间艺术风格')
      },
      {
        id: 5,
        title: '学习苏联先进经验',
        year: 1954,
        description: '中苏友好时期的宣传海报',
        style: '写实与装饰相结合',
        imageUrl: generateImageUrl('1950年代中苏友好宣传画，中国和苏联工人握手合作，社会主义现实主义风格')
      },
      {
        id: 6,
        title: '丰收的喜悦',
        year: 1958,
        description: '大跃进时期的农业丰收宣传',
        style: '夸张的表现手法',
        imageUrl: generateImageUrl('1950年代中国大跃进宣传画，巨大的蔬菜和粮食丰收，农民喜悦的表情，夸张表现手法')
      }
    ]
  },
  {
    id: '1960s',
    name: '1960年代',
    title: '火红年代',
    description: '特殊时期的政治宣传画，带有强烈的时代印记。',
    color: '#DC143C',
    bgGradient: 'linear-gradient(135deg, #DC143C 0%, #FF4500 100%)',
    posters: [
      {
        id: 7,
        title: '毛主席万岁',
        year: 1965,
        description: '文革时期的领袖崇拜海报',
        style: '红光亮风格，高对比度',
        imageUrl: generateImageUrl('1960年代中国文化大革命宣传画，红色背景，工农兵形象，高举毛主席语录，红光亮风格')
      },
      {
        id: 8,
        title: '上山下乡',
        year: 1968,
        description: '知识青年到农村去的宣传',
        style: '现实主义与理想主义结合',
        imageUrl: generateImageUrl('1960年代中国知识青年上山下乡宣传画，年轻人到农村劳动，理想主义风格，红色调')
      },
      {
        id: 9,
        title: '为人民服务',
        year: 1969,
        description: '弘扬雷锋精神的宣传画',
        style: '典型的文革美术风格',
        imageUrl: generateImageUrl('1960年代中国雷锋精神宣传画，解放军战士帮助群众，为人民服务主题，红色背景')
      }
    ]
  },
  {
    id: '1970s',
    name: '1970年代',
    title: '转折时期',
    description: '从文革后期到改革开放前夕，风格逐渐多样化。',
    color: '#2E8B57',
    bgGradient: 'linear-gradient(135deg, #2E8B57 0%, #3CB371 100%)',
    posters: [
      {
        id: 10,
        title: '科学的春天',
        year: 1978,
        description: '恢复高考后重视科学教育的宣传',
        style: '理性与浪漫结合',
        imageUrl: generateImageUrl('1970年代中国科学春天宣传画，学生在实验室学习，科学家形象，理性浪漫风格')
      },
      {
        id: 11,
        title: '四个现代化',
        year: 1979,
        description: '宣传工业、农业、国防、科技现代化',
        style: '现实主义风格',
        imageUrl: generateImageUrl('1970年代中国四个现代化宣传画，工厂农田军队科技四个场景，现实主义风格')
      },
      {
        id: 12,
        title: '祖国山河一片红',
        year: 1976,
        description: '庆祝粉碎四人帮的宣传画',
        style: '喜庆热烈的红色调',
        imageUrl: generateImageUrl('1970年代中国庆祝宣传画，红旗飘扬，人民群众庆祝游行，喜庆热烈的红色调')
      }
    ]
  },
  {
    id: '1980s',
    name: '1980年代',
    title: '改革开放',
    description: '改革开放初期，西方文化涌入，设计风格开始多元化。',
    color: '#4169E1',
    bgGradient: 'linear-gradient(135deg, #4169E1 0%, #6495ED 100%)',
    posters: [
      {
        id: 13,
        title: '时间就是金钱',
        year: 1982,
        description: '深圳特区的标志性口号',
        style: '简洁的现代设计',
        imageUrl: generateImageUrl('1980年代深圳特区宣传画，现代化城市建设，时钟和金钱元素，简洁现代设计风格')
      },
      {
        id: 14,
        title: '让世界充满爱',
        year: 1986,
        description: '公益歌曲宣传海报',
        style: '浪漫主义风格',
        imageUrl: generateImageUrl('1980年代中国公益歌曲宣传海报，人们手拉手传递爱心，浪漫主义风格，温暖色调')
      },
      {
        id: 15,
        title: '春节联欢晚会',
        year: 1984,
        description: '第一届央视春晚宣传',
        style: '喜庆的节日风格',
        imageUrl: generateImageUrl('1980年代央视春节联欢晚会宣传画，舞台表演场景，喜庆节日风格，红金配色')
      }
    ]
  },
  {
    id: '1990s',
    name: '1990年代',
    title: '市场经济',
    description: '市场经济蓬勃发展，商业广告和流行文化开始占据主导。',
    color: '#9370DB',
    bgGradient: 'linear-gradient(135deg, #9370DB 0%, #BA55D3 100%)',
    posters: [
      {
        id: 16,
        title: '亚洲雄风',
        year: 1990,
        description: '北京亚运会宣传海报',
        style: '现代设计与民族元素结合',
        imageUrl: generateImageUrl('1990年北京亚运会宣传海报，运动员竞技场景，亚洲元素，现代设计风格')
      },
      {
        id: 17,
        title: '香港回归',
        year: 1997,
        description: '庆祝香港回归祖国',
        style: '庄重典雅的设计',
        imageUrl: generateImageUrl('1997年香港回归宣传画，五星红旗和紫荆花，庄重典雅设计风格，红金配色')
      },
      {
        id: 18,
        title: '下岗再就业',
        year: 1998,
        description: '鼓励失业人员重新创业',
        style: '温情关怀的风格',
        imageUrl: generateImageUrl('1990年代中国再就业宣传画，下岗工人重新创业场景，温情关怀风格，暖色调')
      }
    ]
  },
  {
    id: '2000s',
    name: '2000年代',
    title: '数字时代',
    description: '互联网兴起，数码设计和多媒体技术开始普及。',
    color: '#00CED1',
    bgGradient: 'linear-gradient(135deg, #00CED1 0%, #20B2AA 100%)',
    posters: [
      {
        id: 19,
        title: '北京奥运',
        year: 2008,
        description: '北京奥运会宣传海报',
        style: '现代设计与中国元素完美融合',
        imageUrl: generateImageUrl('2008年北京奥运会宣传海报，鸟巢体育场，奥运五环，中国元素与现代设计融合')
      },
      {
        id: 20,
        title: '神舟飞天',
        year: 2003,
        description: '中国首次载人航天成功',
        style: '科技感与民族自豪感',
        imageUrl: generateImageUrl('2003年中国神舟五号载人航天宣传画，宇航员太空场景，科技感设计，蓝色调')
      },
      {
        id: 21,
        title: '抗击非典',
        year: 2003,
        description: '全民抗击非典的宣传',
        style: '团结奋进的主题',
        imageUrl: generateImageUrl('2003年中国抗击非典宣传画，医护人员形象，全民团结抗疫主题，白色蓝色调')
      }
    ]
  },
  {
    id: '2010s',
    name: '2010年代',
    title: '移动互联',
    description: '智能手机普及，社交媒体兴起，设计更加扁平化和简约化。',
    color: '#FFD700',
    bgGradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
    posters: [
      {
        id: 22,
        title: '中国梦',
        year: 2012,
        description: '实现中华民族伟大复兴',
        style: '大气磅礴的视觉设计',
        imageUrl: generateImageUrl('2010年代中国梦宣传画，长城天安门现代化城市，大气磅礴视觉设计，红金配色')
      },
      {
        id: 23,
        title: '一带一路',
        year: 2015,
        description: '丝绸之路经济带宣传',
        style: '国际化设计语言',
        imageUrl: generateImageUrl('2010年代一带一路宣传画，丝绸之路地图，国际贸易连接，国际化设计风格')
      },
      {
        id: 24,
        title: '厉害了我的国',
        year: 2018,
        description: '展现国家成就的纪录片宣传',
        style: '现代简洁的设计风格',
        imageUrl: generateImageUrl('2010年代中国成就宣传画，高铁桥梁等基建成就，现代简洁设计风格，红色调')
      }
    ]
  },
  {
    id: '2020s',
    name: '2020年代',
    title: '新时代',
    description: '数字化转型加速，元宇宙概念兴起，设计更加多元化和科技化。',
    color: '#FF69B4',
    bgGradient: 'linear-gradient(135deg, #FF69B4 0%, #FF1493 100%)',
    posters: [
      {
        id: 25,
        title: '抗击疫情',
        year: 2020,
        description: '全民抗击新冠疫情',
        style: '温暖而坚定的视觉语言',
        imageUrl: generateImageUrl('2020年代中国抗击新冠疫情宣传画，医护人员防护服形象，温暖坚定视觉语言')
      },
      {
        id: 26,
        title: '建党百年',
        year: 2021,
        description: '庆祝中国共产党成立100周年',
        style: '庄重辉煌的设计',
        imageUrl: generateImageUrl('2021年建党百年宣传画，党徽天安门，庄重辉煌设计风格，红金配色')
      },
      {
        id: 27,
        title: '北京冬奥',
        year: 2022,
        description: '北京冬季奥运会宣传',
        style: '冰雪主题，现代简约',
        imageUrl: generateImageUrl('2022年北京冬奥会宣传画，冰雪运动场景，冰墩墩吉祥物，现代简约设计，蓝白色调')
      }
    ]
  }
];

export default decades;