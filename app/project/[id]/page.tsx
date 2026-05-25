
// import types


// import modules
import ProjectPage from "@/client/pages/ProjectPage";
import genMetadata from "@/client/utils/GenerateMetadata";

// import assets
import me from "@/client/assets/me.jpg"


// main component
export default async function page({ params } : any) {
  const data = await params;

  return <ProjectPage id={data.id} />
}

export async function generateMetadata({ params }: any) {
  const data = await params;
  return genMetadata({
    title:`Project #${Number(data.id) + 1} - KKamildev Portfolio`,
    description:`Hi my name is Kamil Kijak, I am student of computer science. Project #${Number(data.id) + 1} summary`,
    url:`https://aboutme.pixlesofte.com/project/${data.id}`,
    image:me
  })
}