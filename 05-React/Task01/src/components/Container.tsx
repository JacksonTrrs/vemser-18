type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

// Largura máxima + centralização + respiro lateral, iguais em todo o site.
export default function Container({ children, className = "" }: ContainerProps) {
  return <div className={`mx-auto w-full max-w-5xl px-4 ${className}`}>{children}</div>;
}
