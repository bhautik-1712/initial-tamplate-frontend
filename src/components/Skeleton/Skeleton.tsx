import "./Skeleton.scss";

interface SkeletonProps {
  className?: string;
  width: string|number;
  height: string|number;
  count?:number;
}

const Skeleton = ({ className, width, height, count=1 }: SkeletonProps) => {
  return Array.from({ length: count }, (_, i) => i+1).map((a) => {
    return <span className={`skeleton-box ${className || ""}`} style={{ maxWidth: width, height }} key={a}></span>;
  });
};

export default Skeleton;
