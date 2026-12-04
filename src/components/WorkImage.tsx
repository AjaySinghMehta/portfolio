import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
  fit?: "contain" | "cover";
}

const WorkImage = (props: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [video, setVideo] = useState("");
  const handleMouseEnter = async () => {
    if (props.video) {
      setIsVideo(true);
      const response = await fetch(`src/assets/${props.video}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      setVideo(blobUrl);
    }
  };

  const content = (
    <>
      {props.link && <div className="work-link"><MdArrowOutward /></div>}
      <img src={props.image} alt={props.alt ?? ""} width="1000" height="625" loading="lazy" decoding="async" style={{ objectFit: props.fit ?? "cover" }} />
      {isVideo && <video src={video} autoPlay muted playsInline loop />}
    </>
  );

  return (
    <figure className="work-image">
      {props.link ? (
        <a className="work-image-in" href={props.link} target="_blank" rel="noreferrer"
          onMouseEnter={handleMouseEnter} onMouseLeave={() => setIsVideo(false)}
          data-cursor="disable">{content}</a>
      ) : (
        <div className="work-image-in" onMouseEnter={handleMouseEnter}
          onMouseLeave={() => setIsVideo(false)}>{content}</div>
      )}
    </figure>
  );
};

export default WorkImage;
