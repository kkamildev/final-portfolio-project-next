

// import types
import type { FC } from "react";
import {type Metadata } from "next";

// import modules
import generateMetadata from "@/client/utils/GenerateMetadata";
import KnowledgePage from "@/client/pages/KnowledgePage";

// import assets
import me from "@/client/assets/me.jpg"



// TS types
type Props = {

}

// main component
const Page : FC<Props> = ({}) => {
    return (
        <KnowledgePage/>
    )
}

// export components
export default Page;

// Metadata

export const metadata: Metadata = generateMetadata({
    title:"Knowledge - KKamildev Portfolio",
    description:"Hi my name is Kamil Kijak, I am student of computer science. My knowledge, my skills, courses and certificates - find out",
    url:"https://aboutme.pixlesofte.com/knowledge",
    image:me

})