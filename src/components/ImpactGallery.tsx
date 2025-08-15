import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const ImpactGallery = () => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const impacts = [
    {
      title: "Sunrise Elementary School",
      description: "Provided 200 backpacks filled with school supplies for the new academic year.",
      impact: "200 students equipped for success",
      image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&h=400&fit=crop"
    },
    {
      title: "Community Health Clinic",
      description: "Sponsored health checkups and vaccinations for 150 children in rural communities.",
      impact: "150 children received healthcare",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop"
    },
    {
      title: "Bright Futures Learning Center",
      description: "Established a computer lab with 20 workstations to enhance digital literacy.",
      impact: "300+ students gaining tech skills",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop"
    },
    {
      title: "Nutrition Program Launch",
      description: "Delivered daily nutritious meals to 500 children across 5 local schools.",
      impact: "500 children fed daily",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=400&fit=crop"
    },
    {
      title: "Youth Mentorship Initiative",
      description: "Paired 100 at-risk youth with professional mentors for guidance and support.",
      impact: "100 young lives transformed",
      image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&h=400&fit=crop"
    },
    {
      title: "Clean Water Project",
      description: "Installed water filtration systems providing clean drinking water to 3 communities.",
      impact: "1,200 people with clean water",
      image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=400&fit=crop"
    }
  ];

  return (
    <section id="impact" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Our Impact in Action
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how your donations and support are making a real difference 
            in communities around the world.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {impacts.map((item, index) => (
            <div
              key={index}
              className="impact-card group"
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover"
              />
              
              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
                hoveredItem === index ? 'opacity-100' : 'opacity-60'
              }`} />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <div className={`transform transition-all duration-300 ${
                  hoveredItem === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-90'
                }`}>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm opacity-90 mb-3 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-accent px-3 py-1 rounded-full text-accent-foreground font-medium">
                      {item.impact}
                    </span>
                    <ExternalLink size={16} className="opacity-80" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-hero">
            View Full Impact Report
          </button>
        </div>
      </div>
    </section>
  );
};

export default ImpactGallery;