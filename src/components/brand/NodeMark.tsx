type Props = { size?: number; bright?: boolean; className?: string };

export function NodeMark({ size = 80, bright = false, className }: Props) {
  return (
    <img
      src="/synapses-network.webp"
      alt=""
      width={size}
      height={size}
      className={className}
      style={{ width: size, height: "auto", opacity: bright ? 1 : 0.9 }}
    />
  );
}
