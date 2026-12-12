import React from "react";
import Image from "next/image";

const Skill: React.FC = ({src, alt, title}) => {
    return (
        <Image src={src} alt={alt} title={title} />
    )
}

export default Skill;