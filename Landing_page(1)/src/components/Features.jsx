import { HiOutlinePencilSquare } from "react-icons/hi2";

const features = [
  {
    title: "Easy Quiz Creation",
    description:
      "Intuitive editor with drag-and-drop questions. Add images, videos, and format text easily.",
    iconBg: "bg-blue-100 text-blue-600",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Track performance with detailed reports and insights on quiz takers.",
    iconBg: "bg-green-100 text-green-600",
  },
  {
    title: "Custom Branding",
    description:
      "Add your own logo, colors, and styles for a fully branded quiz experience.",
    iconBg: "bg-purple-100 text-purple-600",
  },
  {
    title: "Share Anywhere",
    description:
      "Easily share quizzes via links, embeds, or social media with one click.",
    iconBg: "bg-pink-100 text-pink-600",
  },
  {
    title: "Secure & Reliable",
    description:
      "Built with modern security standards to ensure data privacy and reliability.",
    iconBg: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Responsive Design",
    description:
      "Quizzes look great on mobile, tablet, and desktop devices automatically.",
    iconBg: "bg-indigo-100 text-indigo-600",
  },
];

function FeatureCard({ title, description, iconBg }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 max-w-sm transition hover:shadow-lg">
      {/* Icon */}
      <div
        className={`w-12 h-12 flex items-center justify-center rounded-xl mb-4 ${iconBg}`}
      >
        <HiOutlinePencilSquare className="w-6 h-6" strokeWidth={2.5} />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section className="feature px-5 w-full lg:px-16 py-10 bg-blue-400/10">
      <div className="mt-[15vw] lg:mt-auto">
        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="font-extrabold font-[font4] text-3xl">
            Powerful Features
          </h2>
          <p className="text-gray-600">
            Lorem ipsum dolor sit, amet consectetur adipisicing.
          </p>
        </div>

        {/* Grid of Features */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
          {features.map((f, index) => (
            <FeatureCard
              key={index}
              title={f.title}
              description={f.description}
              iconBg={f.iconBg}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
