import type { GrowthCard } from '../core/types';

export const growths: GrowthCard[] = [
  {
    id: 'grw-cfo-discipline',
    title: '财务战情室',
    description: '建立季度现金纪律，稳定回款优先。',
    immediate: { cash: 10 },
    modifier: {
      quarterlyBonus: { cash: 4, morale: -1 },
    },
  },
  {
    id: 'grw-people-first',
    title: '人味保全计划',
    description: '给团队留出创作和休整时间。',
    immediate: { morale: 8, humanity: 8, cash: -4 },
    modifier: {
      quarterlyBonus: { morale: 2, humanity: 2, cash: -1 },
    },
  },
  {
    id: 'grw-automation-office',
    title: '自动化办公室',
    description: '运营流程模块化，效率飙升。',
    immediate: { compute: 10, cash: 4, humanity: -4 },
    modifier: {
      projectBonus: { cash: 2, compute: 1, morale: -1 },
    },
  },
  {
    id: 'grw-ethics-committee',
    title: '伦理审查委员会',
    description: '每次危机都有缓冲，成本是决策速度。',
    immediate: { humanity: 6, cash: -3 },
    modifier: {
      eventShield: 2,
      quarterlyBonus: { cash: -1 },
    },
  },
  {
    id: 'grw-neon-branding',
    title: '霓虹品牌重塑',
    description: '市场传播升级，吸引创作者和候选人。',
    immediate: { morale: 5, humanity: 5 },
    modifier: {
      projectBonus: { cash: 1, humanity: 1 },
    },
  },
  {
    id: 'grw-data-platform',
    title: '统一数据底座',
    description: '减少重复开发，长期算力更稳。',
    immediate: { compute: 12, cash: -6 },
    modifier: {
      quarterlyBonus: { compute: 3, cash: 1 },
    },
  },
  {
    id: 'grw-partner-network',
    title: '行业伙伴网络',
    description: '项目来源更稳定，但需要持续关系维护。',
    immediate: { cash: 8, humanity: 2 },
    modifier: {
      projectBonus: { cash: 2 },
      quarterlyBonus: { morale: -1, humanity: 1 },
    },
  },
  {
    id: 'grw-mindful-leadership',
    title: '正念管理训练营',
    description: '领导层开始学会“慢下来”，但需要预算。',
    immediate: { morale: 6, humanity: 7, cash: -5 },
    modifier: {
      quarterlyBonus: { morale: 2, humanity: 1 },
      eventShield: 1,
    },
  },
];
