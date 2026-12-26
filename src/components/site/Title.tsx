type Props = {
  as?: "h1" | "h2";
  lines: string[];
  className?: string;
};

// Large serif title with a faint copy of itself sliding behind it
export function Title({ as: Tag = "h2", lines, className = "" }: Props) {
  return (
    <Tag className={`title ${className}`}>
      <span aria-hidden className="title-ghost">
        {lines.map((line) => (
          <span key={line} className="block">{line}</span>
        ))}
      </span>
      {lines.map((line, index) => (
        <span key={line} className="relative block">
          {line}
          {index < lines.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
