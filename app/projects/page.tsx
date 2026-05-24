

// import types
import {type FC} from "react";
import {type Metadata } from "next";

// import modules
import ProjectsPage from "@/client/pages/ProjectsPage";
import generateMetadata from "@/client/utils/GenerateMetadata";


// import assets
import me from "@/client/assets/me.jpg"



// TS types
type Props = {

}

// main component
const page : FC<Props> = ({}) => {


    return(
        <>
            {/* <SEO
                title="Projects - KKamildev Portfolio"
                desc="Hi my name is Kamil Kijak, I am student of computer science. So find out about the most important - my projects"
                url="https://aboutme.pixlesofte.com/projects"
                img={me}
            /> */}
            <ProjectsPage/>
            
        </>
    )
}

// export components
export default page;

// Metadata
export const metadata: Metadata = generateMetadata({
    title:"Projects - KKamildev Portfolio",
    description:"Hi my name is Kamil Kijak, I am student of computer science. So find out about the most important - my projects",
    url:"https://aboutme.pixlesofte.com/projects",
    image:me

})