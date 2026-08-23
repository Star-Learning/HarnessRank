import type { Category, CompatibilityStatus } from '@/lib/types';
import type { Language } from '@/components/language-provider';

const categoryLabels: Record<Category, string> = {
  Coding: '编程', Vision: '视觉', Workflow: '工作流', Memory: '记忆', Agent: '智能体', Browser: '浏览器',
  Research: '研究', UI: '界面', Tools: '工具', Models: '模型', Other: '其他',
};

export function categoryLabel(category: Category, language: Language) {
  return language === 'zh' ? categoryLabels[category] : category;
}

export function compatibilityText(status: CompatibilityStatus, language: Language) {
  const labels = language === 'zh'
    ? { passed: '已兼容', failed: '不兼容', unknown: '未测试', previous: '兼容旧版本' }
    : { passed: 'Compatible', failed: 'Broken', unknown: 'Not tested', previous: 'Previous version' };
  return labels[status];
}
