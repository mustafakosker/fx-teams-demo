import {
  AlertRegular,
  ChatRegular,
  PeopleTeamRegular,
  CalendarLtrRegular,
  CallRegular,
  FolderRegular,
  SearchRegular,
  SendFilled,
  EmojiRegular,
  AttachRegular,
  VideoRegular,
  ShareScreenStartRegular,
  PersonRegular,
  MoreHorizontalRegular,
  GridRegular,
  QuestionCircleRegular,
  ChevronRightRegular,
  NumberSymbolRegular,
  MentionRegular,
  ArrowReplyRegular,
  EmojiSmileSlightRegular,
  CallInboundRegular,
  CallOutboundRegular,
  CallMissedRegular,
  DocumentRegular,
  ChatAddRegular,
  FilterRegular,
  SettingsRegular,
  TextBoldRegular,
  TextItalicRegular,
  TextUnderlineRegular,
  TextBulletListLtrRegular,
  LinkRegular,
  CodeRegular,
  ArrowSwapRegular,
  DismissRegular,
  CheckmarkCircleRegular,
} from '@fluentui/react-icons';
import { Spinner } from '@fluentui/react-components';

interface IconProps {
  size?: number;
  className?: string;
}

export function ActivityIcon({ size = 20, className }: IconProps) {
  return <AlertRegular fontSize={size} className={className} />;
}

export function ChatIcon({ size = 20, className }: IconProps) {
  return <ChatRegular fontSize={size} className={className} />;
}

export function TeamsIcon({ size = 20, className }: IconProps) {
  return <PeopleTeamRegular fontSize={size} className={className} />;
}

export function CalendarIcon({ size = 20, className }: IconProps) {
  return <CalendarLtrRegular fontSize={size} className={className} />;
}

export function CallsIcon({ size = 20, className }: IconProps) {
  return <CallRegular fontSize={size} className={className} />;
}

export function FilesIcon({ size = 20, className }: IconProps) {
  return <FolderRegular fontSize={size} className={className} />;
}

export function SearchIcon({ size = 20, className }: IconProps) {
  return <SearchRegular fontSize={size} className={className} />;
}

export function SendIcon({ size = 20, className }: IconProps) {
  return <SendFilled fontSize={size} className={className} />;
}

export function EmojiIcon({ size = 20, className }: IconProps) {
  return <EmojiRegular fontSize={size} className={className} />;
}

export function AttachIcon({ size = 20, className }: IconProps) {
  return <AttachRegular fontSize={size} className={className} />;
}

export function VideoIcon({ size = 20, className }: IconProps) {
  return <VideoRegular fontSize={size} className={className} />;
}

export function AudioIcon({ size = 20, className }: IconProps) {
  return <CallRegular fontSize={size} className={className} />;
}

export function ScreenShareIcon({ size = 20, className }: IconProps) {
  return <ShareScreenStartRegular fontSize={size} className={className} />;
}

export function PeopleIcon({ size = 20, className }: IconProps) {
  return <PersonRegular fontSize={size} className={className} />;
}

export function MoreIcon({ size = 20, className }: IconProps) {
  return <MoreHorizontalRegular fontSize={size} className={className} />;
}

export function AppsIcon({ size = 20, className }: IconProps) {
  return <GridRegular fontSize={size} className={className} />;
}

export function HelpIcon({ size = 20, className }: IconProps) {
  return <QuestionCircleRegular fontSize={size} className={className} />;
}

export function ChevronIcon({ size = 20, className }: IconProps) {
  return <ChevronRightRegular fontSize={size} className={className} />;
}

export function HashIcon({ size = 20, className }: IconProps) {
  return <NumberSymbolRegular fontSize={size} className={className} />;
}

export function MentionIcon({ size = 20, className }: IconProps) {
  return <MentionRegular fontSize={size} className={className} />;
}

export function ReplyIcon({ size = 20, className }: IconProps) {
  return <ArrowReplyRegular fontSize={size} className={className} />;
}

export function ReactionIcon({ size = 20, className }: IconProps) {
  return <EmojiSmileSlightRegular fontSize={size} className={className} />;
}

export function PhoneInIcon({ size = 20, className }: IconProps) {
  return <CallInboundRegular fontSize={size} className={className} />;
}

export function PhoneOutIcon({ size = 20, className }: IconProps) {
  return <CallOutboundRegular fontSize={size} className={className} />;
}

export function PhoneMissedIcon({ size = 20, className }: IconProps) {
  return <CallMissedRegular fontSize={size} className={className} />;
}

export function DocIcon({ size = 20, className }: IconProps) {
  return <DocumentRegular fontSize={size} className={className} />;
}

export function NewChatIcon({ size = 20, className }: IconProps) {
  return <ChatAddRegular fontSize={size} className={className} />;
}

export function FilterIcon({ size = 20, className }: IconProps) {
  return <FilterRegular fontSize={size} className={className} />;
}

export function SettingsIcon({ size = 20, className }: IconProps) {
  return <SettingsRegular fontSize={size} className={className} />;
}

export function BoldIcon({ size = 20, className }: IconProps) {
  return <TextBoldRegular fontSize={size} className={className} />;
}

export function ItalicIcon({ size = 20, className }: IconProps) {
  return <TextItalicRegular fontSize={size} className={className} />;
}

export function UnderlineIcon({ size = 20, className }: IconProps) {
  return <TextUnderlineRegular fontSize={size} className={className} />;
}

export function ListIcon({ size = 20, className }: IconProps) {
  return <TextBulletListLtrRegular fontSize={size} className={className} />;
}

export function LinkIcon({ size = 20, className }: IconProps) {
  return <LinkRegular fontSize={size} className={className} />;
}

export function CodeIcon({ size = 20, className }: IconProps) {
  return <CodeRegular fontSize={size} className={className} />;
}

export function FxRollIcon({ size = 20, className }: IconProps) {
  return <ArrowSwapRegular fontSize={size} className={className} />;
}

export function CloseIcon({ size = 20, className }: IconProps) {
  return <DismissRegular fontSize={size} className={className} />;
}

export function CheckCircleIcon({ size = 20, className }: IconProps) {
  return <CheckmarkCircleRegular fontSize={size} className={className} />;
}

export function SpinnerIcon({ size = 20, className }: IconProps) {
  const spinnerSize = size <= 16 ? 'extra-tiny' : size <= 24 ? 'tiny' : 'small';
  return (
    <span className={className}>
      <Spinner size={spinnerSize} />
    </span>
  );
}
