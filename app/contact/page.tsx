

// import types
import type { FC } from "react";
import { type Metadata } from "next";

// import modules
import ContactPage from "@/client/pages/ContactPage";
import generateMetadata from "@/client/utils/GenerateMetadata";

// import assets
import me from "@/client/assets/me.jpg"


// TS types
type Props = {

}

// main component
const Page : FC<Props> = ({}) => {
    return(
        <ContactPage/>
    )
}

// export components
export default Page;

// Metadata
export const metadata: Metadata = generateMetadata({
    title:"Contact - KKamildev Portfolio",
    description:"Hi my name is Kamil Kijak, I am student of computer science. You get to know me. So here is contact and socials",
    url:"https://aboutme.pixlesofte.com/contact",
    image:me

})