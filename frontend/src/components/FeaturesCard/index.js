export default function FeaturesCard({icone,title,description}) {
  return      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6">
              <div className="text-4xl mb-3">{icone}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
              <p className="text-gray-300 text-sm">{description}</p>
            </div>
}