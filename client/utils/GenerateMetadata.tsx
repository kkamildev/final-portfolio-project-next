

// import types
import {type Metadata} from "next";
import {type StaticImageData } from "next/image";


// TS types

type Props = {
    title:string,
    description:string,
    url:string,
    image:StaticImageData
}

// main component

const generateMetadata = ({title, description, url, image} : Props) : Metadata => {

    const canonical = "https://aboutme.pixlesofte.com";

    return {
        title,
        description,
        twitter:{
            title,
            description,
            images:image.src,
            card:"summary_large_image"
        },
        openGraph:{
            images:image.src,
            title,
            description,
            url,
            type:"website"
        },
        alternates: {
            canonical
        },
    }
}

// export components
export default generateMetadata;