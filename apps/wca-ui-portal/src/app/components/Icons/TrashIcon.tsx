interface TrashIconProps {
  className?: string;
  color?: string;
  width?: number | string;
  height?: number | string;
}

export const TrashIcon = ({
  className,
  color = "#FAFAFA",
  width = 8,
  height = 10,
}: TrashIconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 8 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M6.5 3C7.0523 3 7.5 3.44772 7.5 4V8.5C7.5 9.32845 6.82845 10 6 10H2C1.17158 10 0.5 9.32845 0.5 8.5V4C0.5 3.44772 0.947715 3 1.5 3H6.5ZM3 5C2.72386 5 2.5 5.22385 2.5 5.5V7.5C2.5 7.77615 2.72386 8 3 8C3.27615 8 3.5 7.77615 3.5 7.5V5.5C3.5 5.22385 3.27615 5 3 5ZM5 5C4.72385 5 4.5 5.22385 4.5 5.5V7.5C4.5 7.77615 4.72385 8 5 8C5.27615 8 5.5 7.77615 5.5 7.5V5.5C5.5 5.22385 5.27615 5 5 5ZM5 0C5.5523 0 6 0.447715 6 1H7.5C7.77615 1 8 1.22386 8 1.5C8 1.77614 7.77615 2 7.5 2H0.5C0.22386 2 0 1.77614 0 1.5C0 1.22386 0.22386 1 0.5 1H2C2 0.447715 2.44772 0 3 0H5Z"
        fill={color}
      />
    </svg>
  );
};
