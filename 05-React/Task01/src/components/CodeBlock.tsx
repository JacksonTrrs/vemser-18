type CodeBlockProps = {
  code: string;
  filename?: string;
};

export default function CodeBlock({ code, filename }: CodeBlockProps) {
  return (
    <div>
      {filename && <div>{filename}</div>}
      <pre>
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}
