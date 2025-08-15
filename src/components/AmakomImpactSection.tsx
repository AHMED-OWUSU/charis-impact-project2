import React from 'react';
import { MapPin, Users, Calendar, Award } from 'lucide-react';

// Import all Amakom impact images
import amakom1 from '@/assets/amakom impact/WhatsApp Image 2025-08-05 at 1.40.52 PM.jpeg';
import amakom2 from '@/assets/amakom impact/WhatsApp Image 2025-08-05 at 1.39.46 PM (1).jpeg';
import amakom3 from '@/assets/amakom impact/WhatsApp Image 2025-08-05 at 1.39.46 PM.jpeg';
import amakom4 from '@/assets/amakom impact/WhatsApp Image 2025-08-10 at 3.00.56 PM (2).jpeg';
import amakom5 from '@/assets/amakom impact/WhatsApp Image 2025-08-10 at 3.00.56 PM (1).jpeg';
import amakom6 from '@/assets/amakom impact/WhatsApp Image 2025-08-10 at 3.00.56 PM.jpeg';
import amakom7 from '@/assets/amakom impact/WhatsApp Image 2025-08-10 at 3.00.35 PM.jpeg';

const AmakomImpactSection = () => {
  const amakomImages = [
    { src: amakom1, alt: "Amakom Methodist Basic School Impact 1" },
    { src: amakom2, alt: "Amakom Methodist Basic School Impact 2" },
    { src: amakom3, alt: "Amakom Methodist Basic School Impact 3" },
    { src: amakom4, alt: "Amakom Methodist Basic School Impact 4" },
    { src: amakom5, alt: "Amakom Methodist Basic School Impact 5" },
    { src: amakom6, alt: "Amakom Methodist Basic School Impact 6" },
    { src: amakom7, alt: "Amakom Methodist Basic School Impact 7" }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-muted/20 to-background">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
            Impact at Amakom Methodist Basic School
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            See the real difference we're making in the Bosomtwe District through our partnership with Amakom Methodist Basic School.
          </p>
          
          {/* Project Details */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto mb-8">
            <div className="flex flex-col items-center">
              <MapPin className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-medium">Bosomtwe District</span>
            </div>
            <div className="flex flex-col items-center">
              <Users className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-medium">200+ Students</span>
            </div>
            <div className="flex flex-col items-center">
              <Calendar className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-medium">Ongoing</span>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-medium">Transformative</span>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {amakomImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground max-w-2xl mx-auto">
            These images capture the real impact of our programs at Amakom Methodist Basic School. 
            From infrastructure improvements to educational support, we're committed to creating lasting change 
            in the Bosomtwe District community.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AmakomImpactSection; 