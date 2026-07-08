import {
  Anchor,
  ArrowRight,
  BadgeCheck,
  Factory,
  Fish,
  Mail,
  PackageCheck,
  Phone,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Waves,
} from 'lucide-react';

export const navItems = [
  { label: '首页', href: '#home' },
  { label: '产品介绍', href: '#intro' },
  { label: '产品展示', href: '#showcase' },
  { label: '产品优势', href: '#advantages' },
  { label: '联系我们', href: '#contact' },
];

export const teamName = '八“鲜”过海团队';

export const hero = {
  poster: '/products/hero-gift-wide.webp',
  movingImages: [
    '/products/hero-gift-tall.webp',
    '/products/hero-gift-wide.webp',
  ],
};

export const introFacts = [
  { label: '团队', value: teamName },
  { label: '产地', value: '浙江三门 蛇蟠岛' },
  { label: '品类', value: '即食海鲜、休闲海味、礼盒组合' },
  { label: '规格', value: '袋装、罐装、组合礼盒' },
  { label: '场景', value: '零售上架、企业团购、文旅伴手礼' },
];

export const productLines = [
  {
    name: '小黄鱼酥',
    image: '/products/product-01.jpg',
    profile: '酥香小鱼干，适合作为轻食、茶点和旅行零食。',
    detail: '独立袋装',
  },
  {
    name: '手撕鱿鱼条',
    image: '/products/product-03.jpg',
    profile: '纤维清晰，口感有嚼劲，保留海味本身的鲜甜。',
    detail: '即食海味',
  },
  {
    name: '海苔脆片',
    image: '/products/product-04.jpg',
    profile: '轻薄脆爽，适合家庭分享、餐前小食和礼盒搭配。',
    detail: '脆片系列',
  },
  {
    name: '手撕鱿鱼丝',
    image: '/products/product-08.jpg',
    profile: '丝丝分明，鲜甜有嚼劲，适合休闲零食、佐餐小食和分享场景。',
    detail: '即食鱿鱼丝',
  },
  {
    name: '鳕鱼片',
    image: '/products/product-14.jpg',
    profile: '片形完整，咸鲜适中，适合办公室和家庭常备。',
    detail: '鱼片系列',
  },
  {
    name: '香酥鱼骨',
    image: '/products/product-11.jpg',
    profile: '鱼骨酥脆咸香，适合休闲零食、佐餐小食和渠道陈列。',
    detail: '鱼骨系列',
  },
];

export const advantages = [
  {
    title: '低温烘焙锁鲜',
    text: '采用低温烘焙工艺慢烘成型，带出酥脆口感，同时保留鱼、虾、鱿鱼等海鲜本身的鲜香。',
    icon: Snowflake,
  },
  {
    title: '非油炸轻负担',
    text: '核心休闲海味以非油炸思路呈现，入口不厚重，适合作为办公室零食、家庭分享和佐餐小食。',
    icon: ShieldCheck,
  },
  {
    title: '东海鲜味原料',
    text: '围绕三门湾与东海海鲜风味选择鱼、虾、鱿鱼等原料，让产品自带鲜明的海岛产地记忆。',
    icon: Fish,
  },
  {
    title: '适合礼盒送礼',
    text: '袋装、罐装与组合礼盒能覆盖日常伴手礼、节庆赠礼、企业团购和文旅特产陈列。',
    icon: PackageCheck,
  },
];

export const contactItems = [
  { label: '团队名称', value: teamName, icon: BadgeCheck },
  { label: '合作咨询', value: '欢迎沟通批发、团购、礼盒定制', icon: Phone },
  { label: '产品资料', value: '规格、口味、礼盒配置与团购方案', icon: Mail },
  { label: '品牌产地', value: '浙江省台州市三门县蛇蟠岛', icon: Anchor },
];

export const IconSet = {
  ArrowRight,
  BadgeCheck,
  Factory,
  Fish,
  Snowflake,
  Sparkles,
  Waves,
};
