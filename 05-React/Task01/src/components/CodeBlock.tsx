type CodeBlockProps = {
  code: string;
  filename?: string;
};

export default function CodeBlock({ code, filename }: CodeBlockProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      {filename && (
        <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 text-xs text-slate-400">
          <span className="size-2.5 rounded-full bg-red-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2">{filename}</span>
        </div>
      )}
      <pre className="overflow-x-auto bg-slate-900 p-4 font-mono text-sm text-slate-100">
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}
