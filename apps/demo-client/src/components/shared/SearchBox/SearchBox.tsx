import { Input } from '@fluentui/react-components';
import { SearchRegular } from '@fluentui/react-icons';

interface SearchBoxProps {
  placeholder?: string;
  compact?: boolean;
}

export default function SearchBox({ placeholder = 'Search', compact }: SearchBoxProps) {
  return (
    <Input
      contentBefore={<SearchRegular fontSize={16} />}
      placeholder={placeholder}
      size={compact ? 'small' : 'medium'}
      appearance="filled-darker"
      style={{ width: '100%' }}
    />
  );
}
