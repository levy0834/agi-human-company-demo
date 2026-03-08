import type { EventCard } from '../core/types';

export const events: EventCard[] = [
  {
    id: 'evt-cloud-price-hike',
    title: '云厂商突发涨价',
    description: '算力包按小时涨价，预算被迫重算。',
    effects: { cash: -12, compute: -6 },
    weight: 4,
  },
  {
    id: 'evt-star-employee-burnout',
    title: '明星工程师过劳',
    description: '核心成员提出休整，项目进度和士气双降。',
    effects: { morale: -10, compute: -4, humanity: -2 },
    weight: 3,
  },
  {
    id: 'evt-policy-window',
    title: '监管窗口期开放',
    description: '合规项目获批更快，市场信任上升。',
    effects: { cash: 10, humanity: 4 },
    weight: 2,
  },
  {
    id: 'evt-social-backlash',
    title: '舆论反噬',
    description: '用户在社媒质疑“AI 取代人类”叙事。',
    effects: { morale: -5, humanity: -8, cash: -4 },
    weight: 3,
  },
  {
    id: 'evt-benchmark-breakthrough',
    title: '模型指标突破',
    description: '内部评测大幅领先，销售团队士气高涨。',
    effects: { compute: 8, morale: 6, cash: 6 },
    weight: 2,
  },
  {
    id: 'evt-competitor-poach',
    title: '竞争对手挖人',
    description: '对方给出三倍薪资，组织稳定性受冲击。',
    effects: { cash: -8, morale: -7 },
    weight: 3,
  },
  {
    id: 'evt-community-support',
    title: '开源社区力挺',
    description: '开发者自发贡献插件，技术债压力减轻。',
    effects: { compute: 6, humanity: 3, morale: 3 },
    weight: 2,
  },
  {
    id: 'evt-enterprise-renewal',
    title: '大客户提前续约',
    description: '现金流突增，但交付压力同步抬升。',
    effects: { cash: 18, morale: -3 },
    weight: 3,
  },
  {
    id: 'evt-data-leak-scare',
    title: '数据泄漏惊魂',
    description: '虽然最终澄清，但合规补救成本仍很高。',
    effects: { cash: -10, humanity: -4, morale: -4 },
    weight: 2,
  },
  {
    id: 'evt-townhall-success',
    title: '全员大会修复信任',
    description: '管理层公开路线图，团队信任度回升。',
    effects: { morale: 8, humanity: 6 },
    weight: 2,
  },
];
