import { mockInsights, MockInsight } from './dashboard';

export const mockAdditionalInsights: MockInsight[] = [
  ...mockInsights,
  {
    type: 'discovery',
    text: 'معدل التفاعل المتوقع على منشور LinkedIn المقترح يبلغ 8.5٪',
    icon: '📈'
  }
];
