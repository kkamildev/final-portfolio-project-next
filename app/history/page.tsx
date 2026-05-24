

// import types
import {type FC } from "react";
import {type Metadata } from "next";

// import modules
import generateMetadata from "@/client/utils/GenerateMetadata";

// import assets

import me from "@/client/assets/me.jpg"
import HistoryPage from "@/client/pages/HistoryPage";

// TS types
type Props = {

}

// main component
const Page : FC<Props> = ({}) => {;

    return(
        <HistoryPage/>
    )
}

// export components
export default Page;

// Metadata

export const metadata: Metadata = generateMetadata({
    title:"My work and learn history - KKamildev Portfolio",
    description:"Hi my name is Kamil Kijak, I am student of computer science. Let me tell my interesting learning and working path",
    url:"https://aboutme.pixlesofte.com/history",
    image:me

})