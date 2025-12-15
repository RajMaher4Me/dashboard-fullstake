import FeaturesCard from "@/components/FeaturesCard";
import {featuresData} from "./data";

export default function Features() {
  return    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
            {featuresData.map((feature, index) => (
              <FeaturesCard
                key={index}
                icone={feature.icone}
                title={feature.title}
                description={feature.description}
              />
            ))} 
          </div>
} 