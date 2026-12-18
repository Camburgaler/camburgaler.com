import { markdownToJsx } from "../markdownToJsx";

type Props = {
    content: string;
};

export default function MarkdownRenderer({ content }: Props) {
    return <div className="markdown">{markdownToJsx(content)}</div>;
}
