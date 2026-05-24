

// import types
import {type FC } from "react";
import {type Metadata } from "next";

// import modules
import AboutPage from "@/client/pages/AboutMe";
import generateMetadata from "@/client/utils/GenerateMetadata";

// import assets

import me from "@/client/assets/me.jpg"

// TS types
type Props = {

}

// main component
const Page : FC<Props> = ({}) => {

    return (
        <AboutPage/>
    )
}

// export components
export default Page;

// Metadata

export const metadata: Metadata = generateMetadata({
    title:"About Me - KKamildev Portfolio",
    description:"Hi my name is Kamil Kijak, I am student of computer science. So let me introduce myself",
    url:"https://aboutme.pixlesofte.com",
    image:me

})

