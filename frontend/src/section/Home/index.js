import { Features, HeroSeaction } from "./componets";
export default function Home() {
  return (
    <>
      <div className="relative min-h-screen overflow-hidden pt-25 md:pt-0">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="https://cdn.pixabay.com/video/2023/05/02/160966-823791019_large.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-linear-to-br from-gray-900/80 via-gray-800/85 to-gray-900/80 backdrop-blur-sm"></div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center space-y-8 max-w-4xl">
<HeroSeaction />        
       <Features />
        </div>
      </div>
      </div>
    </>
  );
}
