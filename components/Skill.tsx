import Image, { type ImageProps} from "next/image";

interface SkillProps {
    src: ImageProps["src"];
    alt: string;
    title?: string;
    width?: number;
    height?: number;
}

const Skill = ({src, alt, title, width, height}: SkillProps) => {
    return (
        <Image src={src} alt={alt} title={title} width={width} height={height} />
    )
}

export default Skill;