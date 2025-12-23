import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import remarkGfm from 'remark-gfm';

type Props = {
  content: string;
};

export default function ChatMessageRenderer({ content }: Props) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw, rehypeSanitize]}
      // avoid hydration mismatch
      components={{
        p: ({ children }) => <div>{children}</div>,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
