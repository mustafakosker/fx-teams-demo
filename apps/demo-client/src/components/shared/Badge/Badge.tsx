import { CounterBadge } from '@fluentui/react-components';

interface BadgeProps {
  count: number;
}

export default function Badge({ count }: BadgeProps) {
  if (count <= 0) return null;
  return <CounterBadge count={count} appearance="filled" color="danger" size="small" overflowCount={99} />;
}
