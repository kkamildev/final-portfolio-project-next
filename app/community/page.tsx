

// import types
import type { FC } from "react";
import {type Metadata } from "next";

// import modules
import CommunityPage from "@/client/pages/CommunityPage";
import generateMetadata from "@/client/utils/GenerateMetadata";

// import assets
import me from "@/client/assets/me.jpg"



// TS types
type Props = {

}

// main component
const Page : FC<Props> = ({}) => {
    return(
        <CommunityPage/>
    )
}

// export components
export default Page;

// Metadata
export const metadata: Metadata = generateMetadata({
    title:"Community - KKamildev Portfolio",
    description:"Hi my name is Kamil Kijak, I am student of computer science. Here is my part in IT community",
    url:"https://aboutme.pixlesofte.com/community",
    image:me

})