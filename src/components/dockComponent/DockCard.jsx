import { forwardRef } from "react";

const DockCard = forwardRef(({ img, link, name }, ref) => {
  return (
    <a href={link} target="_blank">
      <div
        ref={ref}
        className="w-auto h-12 aspect-square transition-transform duration-100 will-change-transform"
      >
        <img src={img} alt={name} className="w-full h-full" />
      </div>
    </a>
  );
});

export default DockCard;
