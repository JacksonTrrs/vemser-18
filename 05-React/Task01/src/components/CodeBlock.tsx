type CodeBlockProps = {
  code: string;
  filename?: string;
};

export default function CodeBlock({ code, filename }: CodeBlockProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      {filename && <div className="bg-slate-800 text-slate-400 px-4 py-2 text-xs">{filename}</div>}
      <pre className="bg-slate-900 p-4 text-sm text-slate-100 overflow-x-auto font-mono">
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}
